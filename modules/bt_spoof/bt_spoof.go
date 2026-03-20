package bt_spoof

import (
	"github.com/bettercap/bettercap/v2/modules/bt_common"
	"github.com/bettercap/bettercap/v2/session"
)

type Module struct {
	session.SessionModule
}

func NewModule(s *session.Session) *Module {
	mod := &Module{
		SessionModule: session.NewSessionModule("bt.spoof", s),
	}

	mod.Requires("bt.backend")

	mod.AddHandler(session.NewModuleHandler("bt.spoof on", "",
		"Enable Bluetooth spoof backend operations.",
		func(args []string) error { return mod.Start() }))
	mod.AddHandler(session.NewModuleHandler("bt.spoof off", "",
		"Disable Bluetooth spoof backend operations.",
		func(args []string) error { return mod.Stop() }))
	mod.AddHandler(session.NewModuleHandler("bt.spoof show", "",
		"Show spoof backend status.",
		func(args []string) error { return bt_common.PrintJSON(&mod.SessionModule, bt_common.RefreshBackendStatus(mod.Session)) }))
	mod.AddHandler(session.NewModuleHandler("bt.spoof bdaddr VALUE", `bt\.spoof bdaddr (.+)`,
		"Spoof the controller Bluetooth address.",
		func(args []string) error { return mod.run("bd-addr", args...) }))
	mod.AddHandler(session.NewModuleHandler("bt.spoof class VALUE", `bt\.spoof class (.+)`,
		"Spoof the controller class of device.",
		func(args []string) error { return mod.run("cls-of-dev", args...) }))
	mod.AddHandler(session.NewModuleHandler("bt.spoof alias VALUE", `bt\.spoof alias (.+)`,
		"Spoof the controller alias.",
		func(args []string) error { return mod.run("alias", args...) }))
	mod.AddHandler(session.NewModuleHandler("bt.spoof hostname VALUE", `bt\.spoof hostname (.+)`,
		"Spoof the local Bluetooth host name.",
		func(args []string) error { return mod.run("host-name", args...) }))

	return mod
}

func (mod *Module) run(action string, args ...string) error {
	payload, err := bt_common.RunBackendCommand(mod.Session, "spoof", action, args...)
	if err != nil {
		return err
	}
	return bt_common.PrintJSON(&mod.SessionModule, payload)
}

func (mod Module) Name() string        { return "bt.spoof" }
func (mod Module) Description() string { return "Bluetooth spoof backend surface." }
func (mod Module) Author() string      { return "OpenAI" }

func (mod *Module) Start() error {
	return mod.SetRunning(true, func() {
		mod.Info("Bluetooth spoof backend enabled")
	})
}

func (mod *Module) Stop() error {
	return mod.SetRunning(false, func() {
		mod.Info("Bluetooth spoof backend disabled")
	})
}
