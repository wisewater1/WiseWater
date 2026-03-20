package network

import (
	"encoding/json"
	"sort"
	"sync"
	"time"
)

type BluetoothCapability struct {
	Name      string `json:"name"`
	Available bool   `json:"available"`
	Reason    string `json:"reason,omitempty"`
}

type BluetoothBackendStatus struct {
	Name         string                `json:"name"`
	Available    bool                  `json:"available"`
	Platform     string                `json:"platform"`
	Reason       string                `json:"reason,omitempty"`
	Python       string                `json:"python,omitempty"`
	Root         string                `json:"root,omitempty"`
	Version      string                `json:"version,omitempty"`
	LastChecked  time.Time             `json:"last_checked,omitempty"`
	Capabilities []BluetoothCapability `json:"capabilities,omitempty"`
}

type BluetoothController struct {
	ID           string    `json:"id"`
	Name         string    `json:"name"`
	Address      string    `json:"address"`
	Vendor       string    `json:"vendor,omitempty"`
	Transport    string    `json:"transport,omitempty"`
	Active       bool      `json:"active"`
	Capabilities []string  `json:"capabilities,omitempty"`
	LastSeen     time.Time `json:"last_seen"`
}

type BRDevice struct {
	MAC       string      `json:"mac"`
	Name      string      `json:"name"`
	Alias     string      `json:"alias,omitempty"`
	Vendor    string      `json:"vendor,omitempty"`
	RSSI      int         `json:"rssi,omitempty"`
	Class     string      `json:"class,omitempty"`
	LastSeen  time.Time   `json:"last_seen"`
	LMP       interface{} `json:"lmp,omitempty"`
	SDP       interface{} `json:"sdp,omitempty"`
	Extra     interface{} `json:"extra,omitempty"`
}

type BluetoothLEDevice struct {
	MAC         string       `json:"mac"`
	Name        string       `json:"name"`
	Alias       string       `json:"alias,omitempty"`
	Vendor      string       `json:"vendor,omitempty"`
	RSSI        int          `json:"rssi,omitempty"`
	AddressType string       `json:"address_type,omitempty"`
	Connectable bool         `json:"connectable"`
	Flags       string       `json:"flags,omitempty"`
	LastSeen    time.Time    `json:"last_seen"`
	Services    []BLEService `json:"services,omitempty"`
	Extra       interface{}  `json:"extra,omitempty"`
}

type GATTProfile struct {
	Address     string       `json:"address"`
	AddressType string       `json:"address_type,omitempty"`
	Source      string       `json:"source,omitempty"`
	UpdatedAt   time.Time    `json:"updated_at"`
	Services    []BLEService `json:"services"`
}

type AndroidCapture struct {
	ID          string    `json:"id"`
	Source      string    `json:"source,omitempty"`
	File        string    `json:"file,omitempty"`
	CollectedAt time.Time `json:"collected_at"`
}

type BluetoothSnifferSession struct {
	ID        string    `json:"id"`
	Type      string    `json:"type"`
	Status    string    `json:"status"`
	StartedAt time.Time `json:"started_at"`
	Extra     Meta      `json:"extra"`
}

type BluetoothPluginInfo struct {
	Name        string    `json:"name"`
	Version     string    `json:"version,omitempty"`
	Description string    `json:"description,omitempty"`
	LastSeen    time.Time `json:"last_seen"`
}

type bluetoothJSON struct {
	Backend         BluetoothBackendStatus    `json:"backend"`
	Controllers     []*BluetoothController    `json:"controllers"`
	BRDevices       []*BRDevice               `json:"br_devices"`
	LEDevices       []*BluetoothLEDevice      `json:"le_devices"`
	GATTProfiles    []*GATTProfile            `json:"gatt_profiles"`
	AndroidCaptures []AndroidCapture          `json:"android_captures"`
	Sniffers        []BluetoothSnifferSession `json:"sniffers"`
	Plugins         []BluetoothPluginInfo     `json:"plugins"`
}

type Bluetooth struct {
	sync.RWMutex

	backend         BluetoothBackendStatus
	controllers     map[string]*BluetoothController
	brDevices       map[string]*BRDevice
	leDevices       map[string]*BluetoothLEDevice
	gattProfiles    map[string]*GATTProfile
	androidCaptures []AndroidCapture
	sniffers        []BluetoothSnifferSession
	plugins         []BluetoothPluginInfo
}

func NewBluetooth() *Bluetooth {
	return &Bluetooth{
		controllers:     make(map[string]*BluetoothController),
		brDevices:       make(map[string]*BRDevice),
		leDevices:       make(map[string]*BluetoothLEDevice),
		gattProfiles:    make(map[string]*GATTProfile),
		androidCaptures: make([]AndroidCapture, 0),
		sniffers:        make([]BluetoothSnifferSession, 0),
		plugins:         make([]BluetoothPluginInfo, 0),
	}
}

func (b *Bluetooth) MarshalJSON() ([]byte, error) {
	doc := bluetoothJSON{
		Backend:         b.BackendStatus(),
		Controllers:     b.Controllers(),
		BRDevices:       b.BRDevices(),
		LEDevices:       b.LEDevices(),
		GATTProfiles:    b.GATTProfiles(),
		AndroidCaptures: b.AndroidCaptures(),
		Sniffers:        b.Sniffers(),
		Plugins:         b.Plugins(),
	}
	return json.Marshal(doc)
}

func (b *Bluetooth) BackendStatus() BluetoothBackendStatus {
	b.RLock()
	defer b.RUnlock()
	return b.backend
}

func (b *Bluetooth) SetBackendStatus(status BluetoothBackendStatus) {
	b.Lock()
	defer b.Unlock()
	b.backend = status
}

func (b *Bluetooth) UpsertController(ctrl *BluetoothController) {
	if ctrl == nil {
		return
	}
	b.Lock()
	defer b.Unlock()
	b.controllers[ctrl.ID] = ctrl
}

func (b *Bluetooth) Controllers() []*BluetoothController {
	b.RLock()
	defer b.RUnlock()
	items := make([]*BluetoothController, 0, len(b.controllers))
	for _, item := range b.controllers {
		items = append(items, item)
	}
	sort.Slice(items, func(i, j int) bool { return items[i].ID < items[j].ID })
	return items
}

func (b *Bluetooth) UpsertBRDevice(dev *BRDevice) {
	if dev == nil {
		return
	}
	b.Lock()
	defer b.Unlock()
	dev.MAC = NormalizeMac(dev.MAC)
	b.brDevices[dev.MAC] = dev
}

func (b *Bluetooth) BRDevices() []*BRDevice {
	b.RLock()
	defer b.RUnlock()
	items := make([]*BRDevice, 0, len(b.brDevices))
	for _, item := range b.brDevices {
		items = append(items, item)
	}
	sort.Slice(items, func(i, j int) bool { return items[i].MAC < items[j].MAC })
	return items
}

func (b *Bluetooth) BRDevice(address string) (*BRDevice, bool) {
	b.RLock()
	defer b.RUnlock()
	item, ok := b.brDevices[NormalizeMac(address)]
	return item, ok
}

func LEDeviceFromNative(dev *BLEDevice) *BluetoothLEDevice {
	if dev == nil {
		return nil
	}

	device := &BluetoothLEDevice{
		MAC:      NormalizeMac(dev.ID()),
		Name:     dev.Name(),
		Alias:    dev.Alias,
		Vendor:   dev.Vendor,
		RSSI:     dev.RSSI,
		LastSeen: dev.LastSeen,
		Services: dev.Services,
	}

	if dev.Advertisement != nil {
		device.Connectable = dev.Advertisement.Connectable
		device.Flags = dev.Advertisement.Flags.String()
	}

	return device
}

func (b *Bluetooth) UpsertLEDevice(id string, dev *BluetoothLEDevice) {
	if dev == nil {
		return
	}
	b.Lock()
	defer b.Unlock()
	dev.MAC = NormalizeMac(id)
	b.leDevices[dev.MAC] = dev
}

func (b *Bluetooth) UpsertLEDeviceFromNative(id string, dev *BLEDevice) {
	b.UpsertLEDevice(id, LEDeviceFromNative(dev))
}

func (b *Bluetooth) RemoveLEDevice(id string) {
	b.Lock()
	defer b.Unlock()
	delete(b.leDevices, NormalizeMac(id))
}

func (b *Bluetooth) LEDevices() []*BluetoothLEDevice {
	b.RLock()
	defer b.RUnlock()
	items := make([]*BluetoothLEDevice, 0, len(b.leDevices))
	for _, item := range b.leDevices {
		items = append(items, item)
	}
	sort.Slice(items, func(i, j int) bool { return items[i].MAC < items[j].MAC })
	return items
}

func (b *Bluetooth) SetBRDeviceSDP(address string, sdp interface{}) {
	address = NormalizeMac(address)
	b.Lock()
	defer b.Unlock()
	item, ok := b.brDevices[address]
	if !ok {
		item = &BRDevice{MAC: address}
		b.brDevices[address] = item
	}
	item.SDP = sdp
	item.LastSeen = time.Now()
}

func (b *Bluetooth) SetBRDeviceLMP(address string, lmp interface{}) {
	address = NormalizeMac(address)
	b.Lock()
	defer b.Unlock()
	item, ok := b.brDevices[address]
	if !ok {
		item = &BRDevice{MAC: address}
		b.brDevices[address] = item
	}
	item.LMP = lmp
	item.LastSeen = time.Now()
}

func (b *Bluetooth) UpsertGATTProfile(profile *GATTProfile) {
	if profile == nil {
		return
	}
	b.Lock()
	defer b.Unlock()
	profile.Address = NormalizeMac(profile.Address)
	b.gattProfiles[profile.Address] = profile
}

func (b *Bluetooth) GATTProfiles() []*GATTProfile {
	b.RLock()
	defer b.RUnlock()
	items := make([]*GATTProfile, 0, len(b.gattProfiles))
	for _, item := range b.gattProfiles {
		items = append(items, item)
	}
	sort.Slice(items, func(i, j int) bool { return items[i].Address < items[j].Address })
	return items
}

func (b *Bluetooth) GATTProfile(address string) (*GATTProfile, bool) {
	b.RLock()
	defer b.RUnlock()
	profile, ok := b.gattProfiles[NormalizeMac(address)]
	return profile, ok
}

func (b *Bluetooth) SetAndroidCaptures(items []AndroidCapture) {
	b.Lock()
	defer b.Unlock()
	b.androidCaptures = items
}

func (b *Bluetooth) AppendAndroidCapture(item AndroidCapture) {
	b.Lock()
	defer b.Unlock()
	b.androidCaptures = append(b.androidCaptures, item)
}

func (b *Bluetooth) AndroidCaptures() []AndroidCapture {
	b.RLock()
	defer b.RUnlock()
	items := make([]AndroidCapture, len(b.androidCaptures))
	copy(items, b.androidCaptures)
	return items
}

func (b *Bluetooth) SetSniffers(items []BluetoothSnifferSession) {
	b.Lock()
	defer b.Unlock()
	b.sniffers = items
}

func (b *Bluetooth) UpsertSniffer(item BluetoothSnifferSession) {
	b.Lock()
	defer b.Unlock()
	for i := range b.sniffers {
		if b.sniffers[i].ID == item.ID {
			b.sniffers[i] = item
			return
		}
	}
	b.sniffers = append(b.sniffers, item)
}

func (b *Bluetooth) RemoveSniffer(id string) {
	b.Lock()
	defer b.Unlock()
	items := make([]BluetoothSnifferSession, 0, len(b.sniffers))
	for _, item := range b.sniffers {
		if item.ID != id {
			items = append(items, item)
		}
	}
	b.sniffers = items
}

func (b *Bluetooth) Sniffers() []BluetoothSnifferSession {
	b.RLock()
	defer b.RUnlock()
	items := make([]BluetoothSnifferSession, len(b.sniffers))
	copy(items, b.sniffers)
	return items
}

func (b *Bluetooth) SetPlugins(items []BluetoothPluginInfo) {
	b.Lock()
	defer b.Unlock()
	b.plugins = items
}

func (b *Bluetooth) Plugins() []BluetoothPluginInfo {
	b.RLock()
	defer b.RUnlock()
	items := make([]BluetoothPluginInfo, len(b.plugins))
	copy(items, b.plugins)
	return items
}
