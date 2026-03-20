package wifi_audit

import (
	"encoding/csv"
	"encoding/json"
	"os"
	"strconv"
	"strings"
	"time"

	"github.com/bettercap/bettercap/v2/network"
	"github.com/bettercap/bettercap/v2/session"
)

type Module struct {
	session.SessionModule

	quit chan bool
	done chan bool
}

func NewModule(s *session.Session) *Module {
	mod := &Module{
		SessionModule: session.NewSessionModule("wifi.audit", s),
	}

	mod.Requires("wifi.recon")

	mod.AddParam(session.NewBoolParameter("wifi.audit.gps",
		"true",
		"Attach current GPS coordinates to WiFi findings when available."))
	mod.AddParam(session.NewStringParameter("wifi.audit.min_severity",
		"low",
		"",
		"Minimum severity to show or export."))
	mod.AddParam(session.NewStringParameter("wifi.audit.export.file",
		"./wifi-audit-findings.json",
		"",
		"Path for exported WiFi findings."))
	mod.AddParam(session.NewBoolParameter("wifi.audit.detect.rogue",
		"true",
		"Detect suspicious ESSID reuse across vendors or channels."))
	mod.AddParam(session.NewBoolParameter("wifi.audit.detect.deauth_burst",
		"true",
		"Emit deauth burst anomaly findings when captured state suggests aggressive churn."))

	mod.AddHandler(session.NewModuleHandler("wifi.audit on", "",
		"Start WiFi audit analysis.",
		func(args []string) error { return mod.Start() }))
	mod.AddHandler(session.NewModuleHandler("wifi.audit off", "",
		"Stop WiFi audit analysis.",
		func(args []string) error { return mod.Stop() }))
	mod.AddHandler(session.NewModuleHandler("wifi.audit show", "",
		"Show current WiFi audit findings.",
		func(args []string) error { return mod.showFindings() }))
	mod.AddHandler(session.NewModuleHandler("wifi.audit clear", "",
		"Clear current WiFi audit findings.",
		func(args []string) error {
			mod.Session.Findings.ClearSource("wifi")
			return nil
		}))
	mod.AddHandler(session.NewModuleHandler("wifi.audit export", "",
		"Export current WiFi audit findings.",
		func(args []string) error { return mod.exportFindings() }))

	return mod
}

func (mod Module) Name() string        { return "wifi.audit" }
func (mod Module) Description() string { return "Defensive WiFi audit analysis." }
func (mod Module) Author() string      { return "OpenAI" }

func (mod *Module) Start() error {
	mod.quit = make(chan bool)
	mod.done = make(chan bool)

	return mod.SetRunning(true, func() {
		ticker := time.NewTicker(10 * time.Second)
		defer ticker.Stop()
		defer func() {
			mod.done <- true
		}()

		mod.scan()

		for {
			select {
			case <-ticker.C:
				mod.scan()
			case <-mod.quit:
				return
			}
		}
	})
}

func (mod *Module) Stop() error {
	return mod.SetRunning(false, func() {
		if mod.quit != nil {
			mod.quit <- true
			<-mod.done
		}
	})
}

func (mod *Module) scan() {
	mod.Session.Findings.ClearSource("wifi")

	essids := make(map[string][]*network.AccessPoint)
	mod.Session.WiFi.EachAccessPoint(func(mac string, ap *network.AccessPoint) {
		if ap == nil {
			return
		}
		if essid := strings.TrimSpace(ap.ESSID()); essid != "" {
			essids[essid] = append(essids[essid], ap)
		}
		mod.auditAP(ap)
	})

	if err, detectRogue := mod.BoolParam("wifi.audit.detect.rogue"); err == nil && detectRogue {
		for essid, aps := range essids {
			if len(aps) < 2 {
				continue
			}

			vendors := make(map[string]bool)
			channels := make(map[int]bool)
			for _, ap := range aps {
				vendors[ap.Vendor] = true
				channels[ap.Channel] = true
			}

			if len(vendors) > 1 || len(channels) > 1 {
				for _, ap := range aps {
					mod.addFinding(session.Finding{
						Source:   "wifi",
						Subject:  ap.BSSID(),
						Severity: "medium",
						Kind:     "rogue-essid",
						Summary:  "ESSID reused across multiple radios",
						Details:  "ESSID " + essid + " is observed with multiple vendors or channels",
						Location: mod.location(),
					}, "wifi.audit.finding")
				}
			}
		}
	}
}

func (mod *Module) auditAP(ap *network.AccessPoint) {
	if ap.IsOpen() {
		mod.addFinding(session.Finding{
			Source:   "wifi",
			Subject:  ap.BSSID(),
			Severity: "high",
			Kind:     "open-auth",
			Summary:  "Open WiFi network detected",
			Details:  "Access point advertises open authentication",
			Location: mod.location(),
		}, "wifi.audit.finding")
	}

	if strings.Contains(strings.ToUpper(ap.Encryption), "WEP") {
		mod.addFinding(session.Finding{
			Source:   "wifi",
			Subject:  ap.BSSID(),
			Severity: "high",
			Kind:     "legacy-wep",
			Summary:  "WEP encryption detected",
			Details:  "Access point still advertises WEP",
			Location: mod.location(),
		}, "wifi.audit.finding")
	}

	if ap.HasWPS() {
		mod.addFinding(session.Finding{
			Source:   "wifi",
			Subject:  ap.BSSID(),
			Severity: "medium",
			Kind:     "wps-exposed",
			Summary:  "WPS data exposed by access point",
			Details:  "WPS information was observed in beacon or probe responses",
			Location: mod.location(),
		}, "wifi.audit.finding")
	}

	auth := strings.ToUpper(ap.Authentication + " " + ap.Cipher + " " + ap.Encryption)
	if strings.Contains(auth, "TKIP") || (strings.Contains(auth, "WPA") && !strings.Contains(auth, "WPA2") && !strings.Contains(auth, "WPA3")) {
		mod.addFinding(session.Finding{
			Source:   "wifi",
			Subject:  ap.BSSID(),
			Severity: "medium",
			Kind:     "legacy-auth",
			Summary:  "Legacy WiFi auth or cipher observed",
			Details:  "Authentication or cipher information suggests older WiFi security",
			Location: mod.location(),
		}, "wifi.audit.finding")
	}

	if ap.HasHandshakes() {
		mod.Session.Events.Add("wifi.handshake.captured", ap)
		mod.addFinding(session.Finding{
			Source:   "wifi",
			Subject:  ap.BSSID(),
			Severity: "low",
			Kind:     "handshake-present",
			Summary:  "Handshake material captured",
			Details:  "At least one client handshake was observed for this AP",
			Location: mod.location(),
		}, "wifi.audit.finding")
	}

	if ap.HasPMKID() {
		mod.Session.Events.Add("wifi.pmkid.captured", ap)
		mod.addFinding(session.Finding{
			Source:   "wifi",
			Subject:  ap.BSSID(),
			Severity: "medium",
			Kind:     "pmkid-present",
			Summary:  "PMKID material captured",
			Details:  "At least one PMKID was observed for this AP",
			Location: mod.location(),
		}, "wifi.audit.finding")
	}

	if err, detectDeauth := mod.BoolParam("wifi.audit.detect.deauth_burst"); err == nil && detectDeauth {
		if ap.NumClients() > 8 && ap.Received == 0 && ap.Sent > 100 {
			mod.addFinding(session.Finding{
				Source:   "wifi",
				Subject:  ap.BSSID(),
				Severity: "medium",
				Kind:     "deauth-burst",
				Summary:  "Suspicious WiFi churn observed",
				Details:  "High client count with one-sided packet activity may indicate aggressive deauthentication or churn",
				Location: mod.location(),
			}, "wifi.deauth.burst")
		}
	}
}

func (mod *Module) addFinding(finding session.Finding, event string) {
	item := mod.Session.Findings.AddOrUpdate(finding)
	mod.Session.Events.Add(event, item)
}

func (mod *Module) location() *session.FindingLocation {
	if err, enabled := mod.BoolParam("wifi.audit.gps"); err != nil || !enabled {
		return nil
	}
	if mod.Session.GPS.Updated.IsZero() {
		return nil
	}
	return &session.FindingLocation{
		Latitude:  mod.Session.GPS.Latitude,
		Longitude: mod.Session.GPS.Longitude,
	}
}

func (mod *Module) sourceFindings() []session.Finding {
	all := mod.Session.Findings.List()
	minSeverity := "low"
	if err, value := mod.StringParam("wifi.audit.min_severity"); err == nil && value != "" {
		minSeverity = strings.ToLower(value)
	}

	filtered := make([]session.Finding, 0)
	for _, item := range all {
		if item.Source == "wifi" && severityAllowed(item.Severity, minSeverity) {
			filtered = append(filtered, item)
		}
	}
	return filtered
}

func severityAllowed(severity string, minSeverity string) bool {
	return severityRank(severity) >= severityRank(minSeverity)
}

func severityRank(severity string) int {
	switch strings.ToLower(severity) {
	case "high":
		return 3
	case "medium":
		return 2
	case "low":
		return 1
	default:
		return 0
	}
}

func (mod *Module) showFindings() error {
	raw, err := json.MarshalIndent(mod.sourceFindings(), "", "  ")
	if err != nil {
		return err
	}
	mod.Printf("%s\n", string(raw))
	return nil
}

func (mod *Module) exportFindings() error {
	if err, fileName := mod.StringParam("wifi.audit.export.file"); err != nil {
		return err
	} else if strings.HasSuffix(strings.ToLower(fileName), ".csv") {
		return exportCSV(fileName, mod.sourceFindings())
	} else {
		raw, err := json.MarshalIndent(mod.sourceFindings(), "", "  ")
		if err != nil {
			return err
		}
		return os.WriteFile(fileName, raw, 0644)
	}
}

func exportCSV(fileName string, items []session.Finding) error {
	fp, err := os.Create(fileName)
	if err != nil {
		return err
	}
	defer fp.Close()

	writer := csv.NewWriter(fp)
	defer writer.Flush()

	if err := writer.Write([]string{"id", "source", "subject", "severity", "kind", "summary", "details", "first_seen", "last_seen", "count"}); err != nil {
		return err
	}
	for _, item := range items {
		if err := writer.Write([]string{
			item.ID,
			item.Source,
			item.Subject,
			item.Severity,
			item.Kind,
			item.Summary,
			item.Details,
			item.FirstSeen.Format(time.RFC3339),
			item.LastSeen.Format(time.RFC3339),
			strconv.Itoa(item.Count),
		}); err != nil {
			return err
		}
	}
	return nil
}
