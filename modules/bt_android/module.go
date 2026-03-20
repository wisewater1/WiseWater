package bt_android

import (
	"github.com/bettercap/bettercap/v2/modules/bt_common"
	"github.com/bettercap/bettercap/v2/session"
)

type Module struct {
	session.SessionModule
}

func NewModule(s *session.Session) *Module {
	mod := &Module{
		SessionModule: session.NewSessionModule("bt.android", s),
	}

	mod.Requires("bt.backend")

	mod.AddHandler(session.NewModuleHandler("bt.android on", "",
		"Enable Android Bluetooth backend operations.",
		func(args []string) error { return mod.Start() }))
	mod.AddHandler(session.NewModuleHandler("bt.android off", "",
		"Disable Android Bluetooth backend operations.",
		func(args []string) error { return mod.Stop() }))
	mod.AddHandler(session.NewModuleHandler("bt.android show", "",
		"Show Android Bluetooth captures.",
		func(args []string) error { return bt_common.PrintJSON(&mod.SessionModule, mod.Session.Bluetooth.AndroidCaptures()) }))
	mod.AddHandler(session.NewModuleHandler("bt.android collect", "",
		"Collect Android Bluetooth logs through the backend.",
		func(args []string) error { return mod.run("android", "collect", args...) }))
	mod.AddHandler(session.NewModuleHandler("bt.android collect FILE TRANSPORT", `bt\.android collect (.+) ([0-9]+)`,
		"Collect Android Bluetooth logs to FILE using the specified adb transport id.",
		func(args []string) error { return mod.run("android", "collect", args...) }))
	mod.AddHandler(session.NewModuleHandler("bt.android collect FILE", `bt\.android collect (.+)`,
		"Collect Android Bluetooth logs to FILE through the backend.",
		func(args []string) error { return mod.run("android", "collect", args...) }))

	return mod
}

func (mod *Module) run(namespace string, action string, args ...string) error {
	payload, err := bt_common.RunBackendCommand(mod.Session, namespace, action, args...)
	if err != nil {
		return err
	}
	return bt_common.PrintJSON(&mod.SessionModule, payload)
}

func (mod Module) Name() string        { return "bt.android" }
func (mod Module) Description() string { return "Android Bluetooth capture surface." }
func (mod Module) Author() string      { return "OpenAI" }

func (mod *Module) Start() error {
	return mod.SetRunning(true, func() {
		mod.Info("Android Bluetooth backend enabled")
	})
}

func (mod *Module) Stop() error {
	return mod.SetRunning(false, func() {
		mod.Info("Android Bluetooth backend disabled")
	})
}
