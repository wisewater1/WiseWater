//go:build linux
// +build linux

package session

import (
	"bufio"
	"bytes"
	"context"
	"encoding/json"
	"fmt"
	"os"
	"os/exec"
	"path/filepath"
	"runtime"
	"strings"
	"sync"
	"time"

	"github.com/bettercap/bettercap/v2/network"
)

type bluetoothBridgeError struct {
	Code    string `json:"code"`
	Message string `json:"message"`
}

type bluetoothBridgeEnvelope struct {
	Status    string                 `json:"status"`
	Namespace string                 `json:"namespace"`
	Action    string                 `json:"action"`
	Event     string                 `json:"event,omitempty"`
	Payload   map[string]interface{} `json:"payload"`
	Warnings  []string               `json:"warnings,omitempty"`
	Error     *bluetoothBridgeError  `json:"error,omitempty"`
}

type supervisedBluetoothStream struct {
	id     string
	kind   string
	cmd    *exec.Cmd
	cancel context.CancelFunc
}

type EmbeddedBluingBackend struct {
	root    string
	session *Session

	mu      sync.Mutex
	status  network.BluetoothBackendStatus
	streams map[string]*supervisedBluetoothStream
}

func NewEmbeddedBluingBackend(session *Session, root string) BluetoothBackendManager {
	if root == "" {
		root = filepath.Join("third_party", "bluing")
	}

	return &EmbeddedBluingBackend{
		root:    root,
		session: session,
		streams: make(map[string]*supervisedBluetoothStream),
	}
}

func (b *EmbeddedBluingBackend) Status() network.BluetoothBackendStatus {
	b.mu.Lock()
	status := b.status
	b.mu.Unlock()
	if status.Name == "" {
		return b.Doctor()
	}
	return status
}

func (b *EmbeddedBluingBackend) Doctor() network.BluetoothBackendStatus {
	status := network.BluetoothBackendStatus{
		Name:      "bluing",
		Platform:  runtime.GOOS,
		LastChecked: time.Now(),
		Capabilities: []network.BluetoothCapability{
			{Name: "br"},
			{Name: "le"},
			{Name: "android"},
			{Name: "spoof"},
			{Name: "plugin"},
			{Name: "sniff"},
		},
	}

	root, python, bridge, err := b.bridgePrelude()
	status.Root = root
	status.Python = python
	if err != nil {
		status.Reason = err.Error()
		b.cacheStatus(status)
		return status
	}

	envelope, err := b.execEnvelope(python, bridge, "backend", "doctor", nil, false)
	if err != nil {
		status.Reason = err.Error()
		b.cacheStatus(status)
		return status
	}

	if payload, found := envelope.Payload["backend"]; found {
		if err := decodeBridgeValue(payload, &status); err != nil {
			status.Reason = fmt.Sprintf("invalid backend doctor payload: %v", err)
		}
	}

	status.LastChecked = time.Now()
	if status.Root == "" {
		status.Root = root
	}
	if status.Python == "" {
		status.Python = python
	}

	b.cacheStatus(status)
	return status
}

func (b *EmbeddedBluingBackend) Restart() error {
	status := b.Doctor()
	if !status.Available {
		return fmt.Errorf("%w: %s", ErrNotSupported, status.Reason)
	}

	b.stopStreams()
	b.cacheStatus(b.Doctor())
	return nil
}

func (b *EmbeddedBluingBackend) Command(namespace string, action string, args []string) (map[string]interface{}, error) {
	status := b.Doctor()
	if !status.Available {
		return nil, fmt.Errorf("%w: %s", ErrNotSupported, status.Reason)
	}

	root, _, bridge, err := b.bridgePrelude()
	if err != nil {
		return nil, err
	}
	status.Root = root

	if isStreamAction(namespace, action) {
		return b.startStream(status, bridge, namespace, action, args)
	}

	envelope, err := b.execEnvelope(status.Python, bridge, namespace, action, args, false)
	if err != nil {
		return nil, err
	}

	b.applyEnvelope(envelope)
	if envelope.Payload == nil {
		return map[string]interface{}{}, nil
	}
	return envelope.Payload, nil
}

func (b *EmbeddedBluingBackend) bridgePrelude() (root string, python string, bridge string, err error) {
	root, err = filepath.Abs(b.root)
	if err != nil {
		return "", "", "", err
	}

	setupCfg := filepath.Join(root, "setup.cfg")
	bridge = filepath.Join(root, "bettercap_bridge.py")

	if _, err = os.Stat(setupCfg); err != nil {
		return root, "", bridge, fmt.Errorf("vendored bluing source missing at %s", setupCfg)
	}
	if _, err = os.Stat(bridge); err != nil {
		return root, "", bridge, fmt.Errorf("bridge script missing at %s", bridge)
	}

	python, err = exec.LookPath("python3")
	if err != nil {
		python, err = exec.LookPath("python")
	}
	if err != nil {
		return root, "", bridge, fmt.Errorf("python3 not found on PATH")
	}

	return root, python, bridge, nil
}

func (b *EmbeddedBluingBackend) execEnvelope(python string, bridge string, namespace string, action string, args []string, stream bool) (*bluetoothBridgeEnvelope, error) {
	cmd := b.bridgeCommand(python, bridge, namespace, action, args, stream)
	var stdout bytes.Buffer
	var stderr bytes.Buffer
	cmd.Stdout = &stdout
	cmd.Stderr = &stderr

	if err := cmd.Run(); err != nil {
		if envelope := parseBridgeEnvelope(stdout.Bytes()); envelope != nil && envelope.Error != nil {
			return nil, fmt.Errorf("%s", envelope.Error.Message)
		}
		if stderr.Len() > 0 {
			return nil, fmt.Errorf("bluing backend failed: %s", strings.TrimSpace(stderr.String()))
		}
		return nil, err
	}

	envelope := parseBridgeEnvelope(stdout.Bytes())
	if envelope == nil {
		msg := strings.TrimSpace(stdout.String())
		if msg == "" {
			msg = strings.TrimSpace(stderr.String())
		}
		if msg == "" {
			msg = "empty backend response"
		}
		return nil, fmt.Errorf("invalid backend response: %s", msg)
	}

	if envelope.Status == "error" && envelope.Error != nil {
		return nil, fmt.Errorf("%s", envelope.Error.Message)
	}

	return envelope, nil
}

func parseBridgeEnvelope(raw []byte) *bluetoothBridgeEnvelope {
	raw = bytes.TrimSpace(raw)
	if len(raw) == 0 {
		return nil
	}

	var envelope bluetoothBridgeEnvelope
	if err := json.Unmarshal(raw, &envelope); err != nil {
		return nil
	}
	return &envelope
}

func decodeBridgeValue(value interface{}, target interface{}) error {
	raw, err := json.Marshal(value)
	if err != nil {
		return err
	}
	return json.Unmarshal(raw, target)
}

func (b *EmbeddedBluingBackend) bridgeCommand(python string, bridge string, namespace string, action string, args []string, stream bool) *exec.Cmd {
	cmdArgs := []string{bridge, namespace, action}
	if stream {
		cmdArgs = append(cmdArgs, "--stream")
	}
	cmdArgs = append(cmdArgs, args...)

	cmd := exec.Command(python, cmdArgs...)
	cmd.Dir = filepath.Dir(bridge)

	env := os.Environ()
	pythonPath := filepath.Join(filepath.Dir(bridge), "src")
	for i, entry := range env {
		if strings.HasPrefix(entry, "PYTHONPATH=") {
			env[i] = fmt.Sprintf("PYTHONPATH=%s%c%s", pythonPath, os.PathListSeparator, strings.TrimPrefix(entry, "PYTHONPATH="))
			cmd.Env = env
			return cmd
		}
	}
	env = append(env, "PYTHONPATH="+pythonPath)
	cmd.Env = env
	return cmd
}

func isStreamAction(namespace string, action string) bool {
	return (namespace == "br" && action == "monitor") || (namespace == "le" && action == "sniff")
}

func streamKind(namespace string, action string) string {
	return namespace + "." + action
}

func (b *EmbeddedBluingBackend) startStream(status network.BluetoothBackendStatus, bridge string, namespace string, action string, args []string) (map[string]interface{}, error) {
	ctx, cancel := context.WithCancel(context.Background())
	cmd := b.bridgeCommand(status.Python, bridge, namespace, action, args, true)
	cmd = exec.CommandContext(ctx, cmd.Path, cmd.Args[1:]...)
	cmd.Dir = filepath.Dir(bridge)
	cmd.Env = b.bridgeCommand(status.Python, bridge, namespace, action, args, true).Env

	stdout, err := cmd.StdoutPipe()
	if err != nil {
		cancel()
		return nil, err
	}
	stderr, err := cmd.StderrPipe()
	if err != nil {
		cancel()
		return nil, err
	}

	if err := cmd.Start(); err != nil {
		cancel()
		return nil, err
	}

	id := fmt.Sprintf("%s-%d", streamKind(namespace, action), time.Now().UnixNano())
	stream := &supervisedBluetoothStream{
		id:     id,
		kind:   streamKind(namespace, action),
		cmd:    cmd,
		cancel: cancel,
	}

	b.mu.Lock()
	b.streams[id] = stream
	b.mu.Unlock()

	if b.session != nil && b.session.Bluetooth != nil {
		b.session.Bluetooth.UpsertSniffer(network.BluetoothSnifferSession{
			ID:        id,
			Type:      stream.kind,
			Status:    "running",
			StartedAt: time.Now(),
		})
	}

	go b.consumeStream(stdout, namespace, action, id)
	go b.consumeStreamLogs(stderr, namespace, action, id)
	go b.waitStream(id, namespace, action, cmd)

	return map[string]interface{}{
		"id":         id,
		"kind":       stream.kind,
		"status":     "running",
		"started_at": time.Now(),
	}, nil
}

func (b *EmbeddedBluingBackend) consumeStream(reader interface{ Read([]byte) (int, error) }, namespace string, action string, id string) {
	scanner := bufio.NewScanner(reader)
	for scanner.Scan() {
		line := strings.TrimSpace(scanner.Text())
		if line == "" {
			continue
		}

		var envelope bluetoothBridgeEnvelope
		if err := json.Unmarshal([]byte(line), &envelope); err != nil {
			b.emitEvent("bluetooth.stream.log", map[string]interface{}{
				"id":        id,
				"kind":      streamKind(namespace, action),
				"message":   line,
				"namespace": namespace,
				"action":    action,
			})
			continue
		}

		b.applyStreamEnvelope(id, namespace, action, &envelope)
	}
}

func (b *EmbeddedBluingBackend) consumeStreamLogs(reader interface{ Read([]byte) (int, error) }, namespace string, action string, id string) {
	scanner := bufio.NewScanner(reader)
	for scanner.Scan() {
		line := strings.TrimSpace(scanner.Text())
		if line == "" {
			continue
		}
		b.emitEvent("bluetooth.stream.stderr", map[string]interface{}{
			"id":        id,
			"kind":      streamKind(namespace, action),
			"message":   line,
			"namespace": namespace,
			"action":    action,
		})
	}
}

func (b *EmbeddedBluingBackend) waitStream(id string, namespace string, action string, cmd *exec.Cmd) {
	err := cmd.Wait()

	b.mu.Lock()
	delete(b.streams, id)
	b.mu.Unlock()

	if b.session != nil && b.session.Bluetooth != nil {
		b.session.Bluetooth.RemoveSniffer(id)
	}

	payload := map[string]interface{}{
		"id":        id,
		"kind":      streamKind(namespace, action),
		"namespace": namespace,
		"action":    action,
	}
	if err != nil {
		payload["error"] = err.Error()
		b.emitEvent("bluetooth.stream.error", payload)
		return
	}

	b.emitEvent("bluetooth.stream.stopped", payload)
}

func (b *EmbeddedBluingBackend) stopStreams() {
	b.mu.Lock()
	streams := make([]*supervisedBluetoothStream, 0, len(b.streams))
	for _, stream := range b.streams {
		streams = append(streams, stream)
	}
	b.mu.Unlock()

	for _, stream := range streams {
		stream.cancel()
	}
}

func (b *EmbeddedBluingBackend) cacheStatus(status network.BluetoothBackendStatus) {
	b.mu.Lock()
	b.status = status
	b.mu.Unlock()

	if b.session != nil && b.session.Bluetooth != nil {
		b.session.Bluetooth.SetBackendStatus(status)
	}
}

func (b *EmbeddedBluingBackend) applyEnvelope(envelope *bluetoothBridgeEnvelope) {
	if envelope == nil || b.session == nil || envelope.Payload == nil {
		return
	}

	if backend, found := envelope.Payload["backend"]; found {
		var status network.BluetoothBackendStatus
		if err := decodeBridgeValue(backend, &status); err == nil {
			b.cacheStatus(status)
		}
	}

	switch {
	case envelope.Namespace == "br" && envelope.Action == "inquiry":
		var devices []network.BRDevice
		if err := decodeBridgeValue(envelope.Payload["devices"], &devices); err == nil {
			for _, device := range devices {
				item := device
				if item.LastSeen.IsZero() {
					item.LastSeen = time.Now()
				}
				b.session.Bluetooth.UpsertBRDevice(&item)
				b.emitEvent("bt.br.device", item)
			}
		}

	case envelope.Namespace == "br" && envelope.Action == "sdp":
		address, _ := envelope.Payload["address"].(string)
		if address != "" {
			b.session.Bluetooth.SetBRDeviceSDP(address, envelope.Payload["records"])
		}

	case envelope.Namespace == "br" && envelope.Action == "lmp":
		address, _ := envelope.Payload["address"].(string)
		if address != "" {
			b.session.Bluetooth.SetBRDeviceLMP(address, envelope.Payload["lmp"])
		}

	case envelope.Namespace == "le" && envelope.Action == "scan":
		var devices []network.BluetoothLEDevice
		if err := decodeBridgeValue(envelope.Payload["devices"], &devices); err == nil {
			for _, device := range devices {
				item := device
				if item.LastSeen.IsZero() {
					item.LastSeen = time.Now()
				}
				b.session.Bluetooth.UpsertLEDevice(item.MAC, &item)
			}
		}

	case envelope.Namespace == "le" && envelope.Action == "gatt":
		var profile network.GATTProfile
		if err := decodeBridgeValue(envelope.Payload["profile"], &profile); err == nil {
			if profile.UpdatedAt.IsZero() {
				profile.UpdatedAt = time.Now()
			}
			b.session.Bluetooth.UpsertGATTProfile(&profile)
		}

	case envelope.Namespace == "android" && envelope.Action == "collect":
		var capture network.AndroidCapture
		if err := decodeBridgeValue(envelope.Payload["capture"], &capture); err == nil {
			if capture.CollectedAt.IsZero() {
				capture.CollectedAt = time.Now()
			}
			b.session.Bluetooth.AppendAndroidCapture(capture)
		}

	case envelope.Namespace == "plugin":
		var plugins []network.BluetoothPluginInfo
		if err := decodeBridgeValue(envelope.Payload["plugins"], &plugins); err == nil {
			for i := range plugins {
				if plugins[i].LastSeen.IsZero() {
					plugins[i].LastSeen = time.Now()
				}
			}
			b.session.Bluetooth.SetPlugins(plugins)
		}
	}
}

func (b *EmbeddedBluingBackend) applyStreamEnvelope(id string, namespace string, action string, envelope *bluetoothBridgeEnvelope) {
	if envelope == nil {
		return
	}

	if envelope.Event == "" {
		b.applyEnvelope(envelope)
		return
	}

	switch envelope.Event {
	case "started":
		b.emitEvent("bluetooth.stream.started", map[string]interface{}{
			"id":        id,
			"kind":      streamKind(namespace, action),
			"namespace": namespace,
			"action":    action,
		})

	case "device":
		b.applyEnvelope(envelope)

	case "log":
		b.emitEvent("bluetooth.stream.log", map[string]interface{}{
			"id":        id,
			"kind":      streamKind(namespace, action),
			"namespace": namespace,
			"action":    action,
			"message":   envelope.Payload["message"],
		})
	}
}

func (b *EmbeddedBluingBackend) emitEvent(tag string, value interface{}) {
	if b.session != nil && b.session.Events != nil {
		b.session.Events.Add(tag, value)
	}
}
