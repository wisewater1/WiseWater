package bt_br

import (
	"github.com/bettercap/bettercap/v2/modules/bt_common"
	"github.com/bettercap/bettercap/v2/session"
)

type Module struct {
	session.SessionModule
}

func NewModule(s *session.Session) *Module {
	mod := &Module{
		SessionModule: session.NewSessionModule("bt.br", s),
	}

	mod.Requires("bt.backend")

	mod.AddHandler(session.NewModuleHandler("bt.br on", "",
		"Enable BR/EDR backend operations.",
		func(args []string) error { return mod.Start() }))
	mod.AddHandler(session.NewModuleHandler("bt.br off", "",
		"Disable BR/EDR backend operations.",
		func(args []string) error { return mod.Stop() }))
	mod.AddHandler(session.NewModuleHandler("bt.br show", "",
		"Show discovered BR/EDR devices.",
		func(args []string) error { return bt_common.PrintJSON(&mod.SessionModule, mod.Session.Bluetooth.BRDevices()) }))
	sdp := session.NewModuleHandler("bt.br sdp MAC", `bt\.br sdp (.+)`,
		"Query SDP details for a BR/EDR device.",
		func(args []string) error { return mod.run("br", "sdp", args...) })
	sdp.Complete("bt.br sdp", s.BluetoothBRCompleter)
	mod.AddHandler(sdp)

	lmp := session.NewModuleHandler("bt.br lmp MAC", `bt\.br lmp (.+)`,
		"Query LMP features for a BR/EDR device.",
		func(args []string) error { return mod.run("br", "lmp", args...) })
	lmp.Complete("bt.br lmp", s.BluetoothBRCompleter)
	mod.AddHandler(lmp)

	mod.AddHandler(session.NewModuleHandler("bt.br monitor", "",
		"Monitor incoming BR/EDR connections through the backend.",
		func(args []string) error { return mod.run("br", "monitor", args...) }))

	return mod
}

func (mod *Module) run(namespace string, action string, args ...string) error {
	payload, err := bt_common.RunBackendCommand(mod.Session, namespace, action, args...)
	if err != nil {
		return err
	}
	return bt_common.PrintJSON(&mod.SessionModule, payload)
}

func (mod Module) Name() string        { return "bt.br" }
func (mod Module) Description() string { return "Bluetooth BR/EDR control surface." }
func (mod Module) Author() string      { return "OpenAI" }

func (mod *Module) Start() error {
	if _, err := bt_common.RunBackendCommand(mod.Session, "br", "inquiry"); err != nil {
		return err
	}

	return mod.SetRunning(true, func() {
		mod.Info("BR/EDR backend enabled")
	})
}

func (mod *Module) Stop() error {
	if err := mod.Session.BTBackend.Restart(); err != nil {
		mod.Debug("backend restart while stopping bt.br: %v", err)
	}

	return mod.SetRunning(false, func() {
		mod.Info("BR/EDR backend disabled")
	})
}
