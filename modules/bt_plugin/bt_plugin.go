package bt_plugin

import (
	"github.com/bettercap/bettercap/v2/modules/bt_common"
	"github.com/bettercap/bettercap/v2/session"
)

type Module struct {
	session.SessionModule
}

func NewModule(s *session.Session) *Module {
	mod := &Module{
		SessionModule: session.NewSessionModule("bt.plugin", s),
	}

	mod.Requires("bt.backend")

	mod.AddHandler(session.NewModuleHandler("bt.plugin list", "",
		"List Bluetooth backend plugins.",
		func(args []string) error { return mod.run("plugin", "list", args...) }))

	mod.AddHandler(session.NewModuleHandler("bt.plugin install SOURCE", `bt\.plugin install (.+)`,
		"Install a Bluetooth backend plugin from SOURCE.",
		func(args []string) error { return mod.run("plugin", "install", args...) }))

	run := session.NewModuleHandler("bt.plugin run NAME", `bt\.plugin run (.+)`,
		"Run a Bluetooth backend plugin.",
		func(args []string) error { return mod.run("plugin", "run", args...) })
	run.Complete("bt.plugin run", s.BluetoothPluginCompleter)
	mod.AddHandler(run)

	uninstall := session.NewModuleHandler("bt.plugin uninstall NAME", `bt\.plugin uninstall (.+)`,
		"Uninstall a Bluetooth backend plugin.",
		func(args []string) error { return mod.run("plugin", "uninstall", args...) })
	uninstall.Complete("bt.plugin uninstall", s.BluetoothPluginCompleter)
	mod.AddHandler(uninstall)

	return mod
}

func (mod *Module) run(namespace string, action string, args ...string) error {
	payload, err := bt_common.RunBackendCommand(mod.Session, namespace, action, args...)
	if err != nil {
		return err
	}
	return bt_common.PrintJSON(&mod.SessionModule, payload)
}

func (mod Module) Name() string        { return "bt.plugin" }
func (mod Module) Description() string { return "Bluetooth backend plugin surface." }
func (mod Module) Author() string      { return "OpenAI" }
func (mod *Module) Start() error       { return nil }
func (mod *Module) Stop() error        { return nil }
