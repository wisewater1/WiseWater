package session

import "github.com/bettercap/bettercap/v2/network"

type BluetoothBackendManager interface {
	Status() network.BluetoothBackendStatus
	Doctor() network.BluetoothBackendStatus
	Restart() error
	Command(namespace string, action string, args []string) (map[string]interface{}, error)
}
