package ble_audit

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
		SessionModule: session.NewSessionModule("ble.audit", s),
	}

	mod.Requires("ble.recon")

	mod.AddParam(session.NewStringParameter("ble.audit.uuid_db",
		"./third_party/bluing/src/bluing/res/gatt-service-uuid.txt",
		"",
		"Path to a UUID metadata source used for BLE enrichment."))
	mod.AddParam(session.NewStringParameter("ble.audit.min_severity",
		"low",
		"",
		"Minimum severity to show or export."))
	mod.AddParam(session.NewStringParameter("ble.audit.export.file",
		"./ble-audit-findings.json",
		"",
		"Path for exported BLE findings."))
	mod.AddParam(session.NewBoolParameter("ble.audit.detect.reconnect_churn",
		"true",
		"Detect repeated churn or unusually volatile BLE devices."))

	mod.AddHandler(session.NewModuleHandler("ble.audit on", "",
		"Start BLE audit analysis.",
		func(args []string) error { return mod.Start() }))
	mod.AddHandler(session.NewModuleHandler("ble.audit off", "",
		"Stop BLE audit analysis.",
		func(args []string) error { return mod.Stop() }))
	mod.AddHandler(session.NewModuleHandler("ble.audit show", "",
		"Show current BLE audit findings.",
		func(args []string) error { return mod.showFindings() }))
	mod.AddHandler(session.NewModuleHandler("ble.audit clear", "",
		"Clear current BLE audit findings.",
		func(args []string) error {
			mod.Session.Findings.ClearSource("ble")
			return nil
		}))
	mod.AddHandler(session.NewModuleHandler("ble.audit export", "",
		"Export current BLE audit findings.",
		func(args []string) error { return mod.exportFindings() }))

	return mod
}

func (mod Module) Name() string        { return "ble.audit" }
func (mod Module) Description() string { return "Defensive BLE audit analysis." }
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
	mod.Session.Findings.ClearSource("ble")
	mod.Session.BLE.EachDevice(func(mac string, dev *network.BLEDevice) {
		if dev == nil {
			return
		}
		mod.auditDevice(mac, dev)
	})
}

func (mod *Module) auditDevice(mac string, dev *network.BLEDevice) {
	if len(dev.Services) > 0 {
		mod.Session.Events.Add("ble.device.profiled", dev)
	}

	if dev.Vendor == "" {
		mod.addFinding(session.Finding{
			Source:   "ble",
			Subject:  mac,
			Severity: "low",
			Kind:     "unknown-vendor",
			Summary:  "BLE device vendor is unknown",
			Details:  "Manufacturer lookup did not resolve this BLE device",
		}, "ble.audit.finding")
	}

	for _, svc := range dev.Services {
		for _, char := range svc.Characteristics {
			props := strings.ToLower(strings.Join(char.Properties, ","))
			if strings.Contains(props, "write") {
				mod.addFinding(session.Finding{
					Source:   "ble",
					Subject:  mac,
					Severity: "medium",
					Kind:     "writable-characteristic",
					Summary:  "Writable BLE characteristic exposed",
					Details:  "Characteristic " + char.UUID + " on service " + svc.UUID + " is writable",
				}, "ble.audit.finding")
			}
		}
	}

	if err, churn := mod.BoolParam("ble.audit.detect.reconnect_churn"); err == nil && churn {
		if !dev.LastSeen.IsZero() && time.Since(dev.LastSeen) < 5*time.Second && dev.RSSI > -45 {
			mod.addFinding(session.Finding{
				Source:   "ble",
				Subject:  mac,
				Severity: "low",
				Kind:     "reconnect-churn",
				Summary:  "BLE device is flapping or very close",
				Details:  "Observed recent BLE activity that may warrant closer inspection",
			}, "ble.pairing.anomaly")
		}
	}

	if profile := profileFromDevice(mac, dev); profile != nil {
		mod.Session.Bluetooth.UpsertGATTProfile(profile)
	}
}

func profileFromDevice(mac string, dev *network.BLEDevice) *network.GATTProfile {
	if len(dev.Services) == 0 {
		return nil
	}
	return &network.GATTProfile{
		Address:   mac,
		Source:    "ble.audit",
		UpdatedAt: time.Now(),
		Services:  dev.Services,
	}
}

func (mod *Module) addFinding(finding session.Finding, event string) {
	item := mod.Session.Findings.AddOrUpdate(finding)
	mod.Session.Events.Add(event, item)
}

func (mod *Module) sourceFindings() []session.Finding {
	all := mod.Session.Findings.List()
	minSeverity := "low"
	if err, value := mod.StringParam("ble.audit.min_severity"); err == nil && value != "" {
		minSeverity = strings.ToLower(value)
	}

	filtered := make([]session.Finding, 0)
	for _, item := range all {
		if item.Source == "ble" && severityAllowed(item.Severity, minSeverity) {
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
	if err, fileName := mod.StringParam("ble.audit.export.file"); err != nil {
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
