//go:build windows
// +build windows

package network

import (
	"encoding/json"
	"time"

	"github.com/evilsocket/islazy/data"
)

type BLECharacteristic struct {
	UUID       string      `json:"uuid"`
	Name       string      `json:"name"`
	Handle     uint16      `json:"handle"`
	Properties []string    `json:"properties"`
	Data       interface{} `json:"data"`
}

type BLEService struct {
	UUID            string              `json:"uuid"`
	Name            string              `json:"name"`
	Handle          uint16              `json:"handle"`
	EndHandle       uint16              `json:"end_handle"`
	Characteristics []BLECharacteristic `json:"characteristics"`
}

type bleFlags struct{}

func (f bleFlags) String() string {
	return ""
}

type BLEAdvertisement struct {
	Connectable bool
	Flags       bleFlags
}

type BLEDevice struct {
	LastSeen      time.Time
	Alias         string
	DeviceName    string
	Vendor        string
	RSSI          int
	Advertisement *BLEAdvertisement
	Services      []BLEService
}

func NewBLEDevice() *BLEDevice {
	return &BLEDevice{
		LastSeen: time.Now(),
		Services: make([]BLEService, 0),
	}
}

func (d *BLEDevice) ID() string {
	return ""
}

func (d *BLEDevice) Name() string {
	return d.DeviceName
}

type BLEDevNewCallback func(dev *BLEDevice)
type BLEDevLostCallback func(dev *BLEDevice)

type BLE struct {
	aliases *data.UnsortedKV
	devices map[string]*BLEDevice
	newCb   BLEDevNewCallback
	lostCb  BLEDevLostCallback
}

type bleJSON struct {
	Devices []*BLEDevice `json:"devices"`
}

func NewBLE(aliases *data.UnsortedKV, newcb BLEDevNewCallback, lostcb BLEDevLostCallback) *BLE {
	return &BLE{
		aliases: aliases,
		devices: make(map[string]*BLEDevice),
		newCb:   newcb,
		lostCb:  lostcb,
	}
}

func (b *BLE) Get(id string) (dev *BLEDevice, found bool) {
	return
}

func (b *BLE) MarshalJSON() ([]byte, error) {
	doc := bleJSON{
		Devices: make([]*BLEDevice, 0),
	}
	return json.Marshal(doc)
}

func (b *BLE) EachDevice(cb func(mac string, d *BLEDevice)) {
	for mac, dev := range b.devices {
		cb(mac, dev)
	}
}
