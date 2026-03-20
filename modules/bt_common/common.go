package bt_common

import (
	"encoding/json"
	"fmt"
	"strings"

	"github.com/bettercap/bettercap/v2/network"
	"github.com/bettercap/bettercap/v2/session"
)

func RefreshBackendStatus(s *session.Session) network.BluetoothBackendStatus {
	if s == nil || s.BTBackend == nil || s.Bluetooth == nil {
		return network.BluetoothBackendStatus{}
	}

	status := s.BTBackend.Doctor()
	s.Bluetooth.SetBackendStatus(status)
	return status
}

func RunBackendCommand(s *session.Session, namespace string, action string, args ...string) (map[string]interface{}, error) {
	status := RefreshBackendStatus(s)
	if !status.Available {
		return nil, fmt.Errorf("%w: %s", session.ErrNotSupported, status.Reason)
	}
	return s.BTBackend.Command(namespace, action, args)
}

func PrintJSON(mod *session.SessionModule, payload interface{}) error {
	buf, err := json.MarshalIndent(payload, "", "  ")
	if err != nil {
		return err
	}
	mod.Printf("%s\n", string(buf))
	return nil
}

func PrintBackendStatus(mod *session.SessionModule, status network.BluetoothBackendStatus) {
	mod.Printf("backend: %s\n", status.Name)
	mod.Printf("platform: %s\n", status.Platform)
	mod.Printf("available: %v\n", status.Available)
	if status.Root != "" {
		mod.Printf("root: %s\n", status.Root)
	}
	if status.Python != "" {
		mod.Printf("python: %s\n", status.Python)
	}
	if status.Reason != "" {
		mod.Printf("reason: %s\n", status.Reason)
	}
	if len(status.Capabilities) > 0 {
		items := make([]string, 0, len(status.Capabilities))
		for _, item := range status.Capabilities {
			state := "off"
			if item.Available {
				state = "on"
			}
			if item.Reason != "" {
				items = append(items, fmt.Sprintf("%s=%s(%s)", item.Name, state, item.Reason))
			} else {
				items = append(items, fmt.Sprintf("%s=%s", item.Name, state))
			}
		}
		mod.Printf("capabilities: %s\n", strings.Join(items, ", "))
	}
}
