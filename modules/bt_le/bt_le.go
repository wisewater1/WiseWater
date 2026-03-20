package bt_le

import (
	"github.com/bettercap/bettercap/v2/modules/bt_common"
	"github.com/bettercap/bettercap/v2/session"
)

type Module struct {
	session.SessionModule
}

func NewModule(s *session.Session) *Module {
	mod := &Module{
		SessionModule: session.NewSessionModule("bt.le", s),
	}

	mod.Requires("bt.backend")
	mod.Requires("ble.recon")

	mod.AddHandler(session.NewModuleHandler("bt.le on", "",
		"Enable LE backend operations.",
		func(args []string) error { return mod.Start() }))
	mod.AddHandler(session.NewModuleHandler("bt.le off", "",
		"Disable LE backend operations.",
		func(args []string) error { return mod.Stop() }))
	mod.AddHandler(session.NewModuleHandler("bt.le show", "",
		"Show discovered LE devices.",
		func(args []string) error { return bt_common.PrintJSON(&mod.SessionModule, mod.Session.Bluetooth.LEDevices()) }))
	ll := session.NewModuleHandler("bt.le ll MAC", `bt\.le ll (.+)`,
		"Read LE LL feature information through the backend.",
		func(args []string) error { return mod.run("le", "ll", args...) })
	ll.Complete("bt.le ll", s.BluetoothLECompleter)
	mod.AddHandler(ll)

	pairing := session.NewModuleHandler("bt.le pairing MAC", `bt\.le pairing (.+)`,
		"Read LE pairing features through the backend.",
		func(args []string) error { return mod.run("le", "pairing", args...) })
	pairing.Complete("bt.le pairing", s.BluetoothLECompleter)
	mod.AddHandler(pairing)

	gatt := session.NewModuleHandler("bt.le gatt MAC", `bt\.le gatt (.+)`,
		"Enumerate LE GATT profile through the backend.",
		func(args []string) error { return mod.run("le", "gatt", args...) })
	gatt.Complete("bt.le gatt", s.BluetoothLECompleter)
	mod.AddHandler(gatt)

	mod.AddHandler(session.NewModuleHandler("bt.le sniff", "",
		"Start LE advertising sniffing through the backend.",
		func(args []string) error { return mod.run("le", "sniff", args...) }))
	mod.AddHandler(session.NewModuleHandler("bt.le sniff CHANNELS", `bt\.le sniff (.+)`,
		"Start LE advertising sniffing on the requested channels.",
		func(args []string) error { return mod.run("le", "sniff", args...) }))

	return mod
}

func (mod *Module) run(namespace string, action string, args ...string) error {
	payload, err := bt_common.RunBackendCommand(mod.Session, namespace, action, args...)
	if err != nil {
		return err
	}
	return bt_common.PrintJSON(&mod.SessionModule, payload)
}

func (mod Module) Name() string        { return "bt.le" }
func (mod Module) Description() string { return "Bluetooth Low Energy backend control surface." }
func (mod Module) Author() string      { return "OpenAI" }

func (mod *Module) Start() error {
	if _, err := bt_common.RunBackendCommand(mod.Session, "le", "scan"); err != nil {
		return err
	}

	return mod.SetRunning(true, func() {
		mod.Info("LE backend enabled")
	})
}

func (mod *Module) Stop() error {
	if err := mod.Session.BTBackend.Restart(); err != nil {
		mod.Debug("backend restart while stopping bt.le: %v", err)
	}

	return mod.SetRunning(false, func() {
		mod.Info("LE backend disabled")
	})
}
