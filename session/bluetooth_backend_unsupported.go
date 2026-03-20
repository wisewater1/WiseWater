//go:build !linux
// +build !linux

package session

import (
	"fmt"
	"runtime"
	"time"

	"github.com/bettercap/bettercap/v2/network"
)

type EmbeddedBluingBackend struct {
	root    string
	session *Session
}

func NewEmbeddedBluingBackend(session *Session, root string) BluetoothBackendManager {
	if root == "" {
		root = "third_party/bluing"
	}
	return &EmbeddedBluingBackend{root: root, session: session}
}

func (b *EmbeddedBluingBackend) Status() network.BluetoothBackendStatus {
	return b.Doctor()
}

func (b *EmbeddedBluingBackend) Doctor() network.BluetoothBackendStatus {
	return network.BluetoothBackendStatus{
		Name:        "bluing",
		Platform:    runtime.GOOS,
		Root:        b.root,
		LastChecked: time.Now(),
		Available:   false,
		Reason:      "embedded bluing backend is only supported on linux",
		Capabilities: []network.BluetoothCapability{
			{Name: "br"},
			{Name: "le"},
			{Name: "android"},
			{Name: "spoof"},
			{Name: "plugin"},
			{Name: "sniff"},
		},
	}
}

func (b *EmbeddedBluingBackend) Restart() error {
	return ErrNotSupported
}

func (b *EmbeddedBluingBackend) Command(namespace string, action string, args []string) (map[string]interface{}, error) {
	return nil, fmt.Errorf("%w: embedded bluing backend is only supported on linux", ErrNotSupported)
}
