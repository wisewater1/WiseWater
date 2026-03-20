package bt_backend

import (
	"fmt"

	"github.com/bettercap/bettercap/v2/modules/bt_common"
	"github.com/bettercap/bettercap/v2/session"
)

type Backend struct {
	session.SessionModule
}

func NewBackend(s *session.Session) *Backend {
	mod := &Backend{
		SessionModule: session.NewSessionModule("bt.backend", s),
	}

	mod.AddHandler(session.NewModuleHandler("bt.backend on", "",
		"Initialize the embedded Bluetooth backend.",
		func(args []string) error { return mod.Start() }))
	mod.AddHandler(session.NewModuleHandler("bt.backend off", "",
		"Stop supervised Bluetooth backend streams.",
		func(args []string) error { return mod.Stop() }))

	mod.AddHandler(session.NewModuleHandler("bt.backend show", "",
		"Show embedded Bluetooth backend status.",
		func(args []string) error {
			bt_common.PrintBackendStatus(&mod.SessionModule, bt_common.RefreshBackendStatus(mod.Session))
			return nil
		}))

	mod.AddHandler(session.NewModuleHandler("bt.backend doctor", "",
		"Probe embedded Bluetooth backend capabilities.",
		func(args []string) error {
			bt_common.PrintBackendStatus(&mod.SessionModule, bt_common.RefreshBackendStatus(mod.Session))
			return nil
		}))

	mod.AddHandler(session.NewModuleHandler("bt.backend restart", "",
		"Restart the embedded Bluetooth backend supervisor.",
		func(args []string) error {
			if err := mod.Session.BTBackend.Restart(); err != nil {
				return err
			}
			bt_common.PrintBackendStatus(&mod.SessionModule, bt_common.RefreshBackendStatus(mod.Session))
			return nil
		}))

	return mod
}

func (mod Backend) Name() string        { return "bt.backend" }
func (mod Backend) Description() string { return "Embedded Bluetooth backend control." }
func (mod Backend) Author() string      { return "OpenAI" }

func (mod *Backend) Start() error {
	status := bt_common.RefreshBackendStatus(mod.Session)
	if !status.Available {
		return fmt.Errorf("%w: %s", session.ErrNotSupported, status.Reason)
	}

	return mod.SetRunning(true, func() {
		mod.Info("embedded Bluetooth backend ready")
	})
}

func (mod *Backend) Stop() error {
	return mod.SetRunning(false, func() {
		if err := mod.Session.BTBackend.Restart(); err != nil {
			mod.Debug("backend restart while stopping bt.backend: %v", err)
		}
		mod.Info("embedded Bluetooth backend stopped")
	})
}
