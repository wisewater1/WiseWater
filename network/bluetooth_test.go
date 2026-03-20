package network

import "testing"

func TestBluetoothStore(t *testing.T) {
	store := NewBluetooth()

	store.SetBackendStatus(BluetoothBackendStatus{Name: "bluing", Available: true})
	if !store.BackendStatus().Available {
		t.Fatal("expected backend to be available")
	}

	store.UpsertBRDevice(&BRDevice{MAC: "aa:bb:cc:dd:ee:ff", Name: "test"})
	if len(store.BRDevices()) != 1 {
		t.Fatalf("expected 1 BR device, got %d", len(store.BRDevices()))
	}

	store.UpsertGATTProfile(&GATTProfile{Address: "11:22:33:44:55:66"})
	if _, ok := store.GATTProfile("11:22:33:44:55:66"); !ok {
		t.Fatal("expected GATT profile to be retrievable")
	}
}
