#!/usr/bin/env python3

from __future__ import annotations

import contextlib
import importlib.util
import io
import json
import os
import platform
import re
import shutil
import struct
import subprocess
import sys
import time
import traceback
import xml.etree.ElementTree as ET
from pathlib import Path
from typing import Any, Iterable


REQUIRED_PYTHON = (3, 10)
ANSI_ESCAPE_RE = re.compile(r"\x1b\[[0-9;]*[A-Za-z]")


def utc_now() -> str:
    return time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime())


def strip_ansi(value: str) -> str:
    return ANSI_ESCAPE_RE.sub("", value or "").strip()


def json_default(value: Any) -> Any:
    if isinstance(value, Path):
        return str(value)
    if hasattr(value, "isoformat"):
        return value.isoformat()
    raise TypeError(f"Object of type {type(value).__name__} is not JSON serializable")


def write_json(payload: dict[str, Any]) -> int:
    print(json.dumps(payload, default=json_default))
    return 0


def ok(namespace: str, action: str, payload: dict[str, Any] | None = None, warnings: list[str] | None = None, event: str | None = None) -> int:
    return write_json(
        {
            "status": "ok" if event is None else "event",
            "namespace": namespace,
            "action": action,
            "event": event,
            "payload": payload or {},
            "warnings": warnings or [],
        }
    )


def fail(namespace: str, action: str, message: str, code: str = "bridge_error", warnings: list[str] | None = None, exit_code: int = 1) -> int:
    write_json(
        {
            "status": "error",
            "namespace": namespace,
            "action": action,
            "payload": {},
            "warnings": warnings or [],
            "error": {
                "code": code,
                "message": message,
            },
        }
    )
    return exit_code


def emit_event(namespace: str, action: str, event: str, payload: dict[str, Any] | None = None, warnings: list[str] | None = None) -> None:
    print(
        json.dumps(
            {
                "status": "event",
                "namespace": namespace,
                "action": action,
                "event": event,
                "payload": payload or {},
                "warnings": warnings or [],
            },
            default=json_default,
        ),
        flush=True,
    )


def add_src_to_path(root: Path) -> None:
    src = root / "src"
    if str(src) not in sys.path:
        sys.path.insert(0, str(src))


def bridge_env(root: Path) -> dict[str, str]:
    env = os.environ.copy()
    src = str(root / "src")
    existing = env.get("PYTHONPATH", "")
    env["PYTHONPATH"] = src if not existing else src + os.pathsep + existing
    return env


def import_available(name: str) -> bool:
    try:
        return importlib.util.find_spec(name) is not None
    except Exception:
        return False


def capability(name: str, available: bool, reason: str = "") -> dict[str, Any]:
    payload = {"name": name, "available": bool(available)}
    if reason:
        payload["reason"] = reason
    return payload


def ensure_linux(namespace: str, action: str) -> None:
    if platform.system().lower() != "linux":
        raise RuntimeError("embedded bluing backend is only supported on linux")


def doctor(root: Path) -> dict[str, Any]:
    setup_cfg = root / "setup.cfg"
    bridge = root / "bettercap_bridge.py"
    py_version = sys.version_info[:3]
    is_linux = platform.system().lower() == "linux"
    py_ok = py_version >= REQUIRED_PYTHON
    deps = {
        "docopt": import_available("docopt"),
        "xpycommon": import_available("xpycommon"),
        "bthci": import_available("bthci"),
        "bluepy": import_available("bluepy"),
        "btsm": import_available("btsm"),
        "btgatt": import_available("btgatt"),
        "serial": import_available("serial"),
        "halo": import_available("halo"),
        "dbus": import_available("dbus"),
        "gi": import_available("gi"),
    }
    sdptool = shutil.which("sdptool")
    adb = shutil.which("adb")

    capabilities = [
        capability("br", is_linux and py_ok and deps["xpycommon"] and deps["bthci"] and bool(sdptool), "sdptool missing" if not sdptool else ("python >= 3.10 required" if not py_ok else "")),
        capability("le", is_linux and py_ok and deps["bluepy"] and deps["bthci"] and deps["btsm"] and deps["btgatt"], "missing BLE Python dependencies" if not (deps["bluepy"] and deps["bthci"] and deps["btsm"] and deps["btgatt"]) else ("python >= 3.10 required" if not py_ok else "")),
        capability("android", is_linux and py_ok and deps["xpycommon"] and bool(adb), "adb missing on PATH" if not adb else ("python >= 3.10 required" if not py_ok else "")),
        capability("spoof", is_linux and py_ok and deps["xpycommon"] and deps["bthci"] and deps["dbus"], "missing BlueZ Python dependencies" if not deps["dbus"] else ("python >= 3.10 required" if not py_ok else "")),
        capability("plugin", py_ok and deps["xpycommon"], "xpycommon missing" if not deps["xpycommon"] else ("python >= 3.10 required" if not py_ok else "")),
        capability("sniff", is_linux and py_ok and deps["serial"], "pyserial missing" if not deps["serial"] else ("python >= 3.10 required" if not py_ok else "")),
    ]

    available = (
        is_linux
        and py_ok
        and setup_cfg.exists()
        and bridge.exists()
        and any(item["available"] for item in capabilities)
    )

    reason = ""
    if not is_linux:
        reason = "embedded bluing backend is only supported on linux"
    elif not py_ok:
        reason = f"python {REQUIRED_PYTHON[0]}.{REQUIRED_PYTHON[1]} or newer is required"
    elif not setup_cfg.exists():
        reason = f"vendored bluing source missing at {setup_cfg}"
    elif not bridge.exists():
        reason = f"bridge script missing at {bridge}"

    return {
        "backend": {
            "name": "bluing",
            "available": available,
            "platform": platform.system().lower(),
            "reason": reason,
            "python": sys.executable,
            "root": str(root),
            "version": "embedded",
            "last_checked": utc_now(),
            "capabilities": capabilities,
        }
    }


def parse_iface(root: Path, raw_args: list[str]) -> tuple[str | None, list[str]]:
    iface = os.environ.get("BETTERCAP_BLUING_HCI")
    args = list(raw_args)
    if args and args[0].startswith("hci"):
        iface = args.pop(0)

    if iface:
        return iface, args

    add_src_to_path(root)
    from bthci import HCI

    return HCI.get_default_iface(), args


def parse_eir_name(raw: bytes) -> str:
    cursor = raw
    while cursor and cursor[0] != 0:
        length = cursor[0]
        data = cursor[1 : 1 + length]
        cursor = cursor[1 + length :]
        if not data:
            continue
        data_type = data[0]
        if data_type in (0x08, 0x09):
            with contextlib.suppress(Exception):
                return data[1:].decode(errors="ignore").strip("\x00")
    return ""


def run_br_inquiry(root: Path, raw_args: list[str]) -> dict[str, Any]:
    ensure_linux("br", "inquiry")
    add_src_to_path(root)

    from bthci import HCI, ControllerErrorCodes, HciRuntimeError
    from bthci.events import HCI_Extended_Inquiry_Result, HCI_Inquiry_Result, HCI_Inquiry_Result_with_RSSI
    from xpycommon.bluetooth import ClassOfDevice

    from bluing.common import bdaddr_to_company_name

    iface, args = parse_iface(root, raw_args)
    inquiry_len = 0x08
    if args:
        with contextlib.suppress(Exception):
            inquiry_len = int(args[0], 0)

    devices: dict[str, dict[str, Any]] = {}
    hci = HCI(iface)

    def upsert(address: str, **fields: Any) -> None:
        entry = devices.setdefault(
            address,
            {
                "mac": address,
                "vendor": bdaddr_to_company_name(address),
                "last_seen": utc_now(),
            },
        )
        entry.update({k: v for k, v in fields.items() if v not in (None, "")})
        entry["last_seen"] = utc_now()

    def class_name(cod: int) -> str:
        with contextlib.suppress(Exception):
            return ClassOfDevice.from_int(cod).__class__.__name__
        return ""

    def handler(result: bytes) -> None:
        event_code = result[0]
        params = result[2:]

        if event_code == HCI_Inquiry_Result.evt_code:
            bd_addr, page_scan_repetition_mode, reserved, cod_bytes, clk_offset = struct.unpack("<6sBH3sH", params[1:])
            address = ":".join(f"{b:02X}" for b in bd_addr[::-1])
            cod = int.from_bytes(cod_bytes, byteorder="little")
            upsert(
                address,
                page_scan_repetition_mode=page_scan_repetition_mode,
                reserved=reserved,
                clock_offset=clk_offset,
                class_name=class_name(cod),
                **{"class": f"0x{cod:06X}"},
            )
        elif event_code == HCI_Inquiry_Result_with_RSSI.evt_code:
            bd_addr, page_scan_repetition_mode, reserved, cod_bytes, clk_offset, rssi = struct.unpack("<6sBB3sHb", params[1:])
            address = ":".join(f"{b:02X}" for b in bd_addr[::-1])
            cod = int.from_bytes(cod_bytes, byteorder="little")
            upsert(
                address,
                page_scan_repetition_mode=page_scan_repetition_mode,
                reserved=reserved,
                clock_offset=clk_offset,
                rssi=rssi,
                class_name=class_name(cod),
                **{"class": f"0x{cod:06X}"},
            )
        elif event_code == HCI_Extended_Inquiry_Result.evt_code:
            bd_addr, page_scan_repetition_mode, reserved, cod_bytes, clk_offset, rssi, ext = struct.unpack("<6sBB3sHb240s", params[1:])
            address = ":".join(f"{b:02X}" for b in bd_addr[::-1])
            cod = int.from_bytes(cod_bytes, byteorder="little")
            upsert(
                address,
                page_scan_repetition_mode=page_scan_repetition_mode,
                reserved=reserved,
                clock_offset=clk_offset,
                rssi=rssi,
                name=parse_eir_name(ext),
                class_name=class_name(cod),
                **{"class": f"0x{cod:06X}"},
            )

    try:
        hci.inquiry(inquiry_len=inquiry_len, inquiry_result_handler=handler)
        for address, device in devices.items():
            if device.get("name"):
                continue
            with contextlib.suppress(TimeoutError, HciRuntimeError):
                result = hci.remote_name_request(address)
                if result.status == ControllerErrorCodes.SUCCESS and result.remote_name:
                    device["name"] = result.remote_name
    finally:
        with contextlib.suppress(Exception):
            hci.close()

    return {"devices": sorted(devices.values(), key=lambda item: item["mac"])}


def run_sdptool_xml(addr: str) -> str:
    browse = subprocess.run(["sdptool", "browse", "--xml", addr], capture_output=True, text=True)
    output = browse.stdout or browse.stderr
    if output.strip() == f"Browsing {addr.upper()} ...":
        records = subprocess.run(["sdptool", "records", "--xml", addr], capture_output=True, text=True)
        output = records.stdout or records.stderr
        if records.returncode != 0:
            raise RuntimeError(strip_ansi(output))
    elif browse.returncode != 0:
        raise RuntimeError(strip_ansi(output))
    return output


def flatten_xml(node: ET.Element) -> Any:
    if len(node) == 0:
        return node.attrib.get("value", node.text or "")
    return {
        "tag": node.tag,
        "attributes": dict(node.attrib),
        "children": [flatten_xml(child) for child in node],
    }


def run_br_sdp(root: Path, raw_args: list[str]) -> dict[str, Any]:
    ensure_linux("br", "sdp")
    if not raw_args:
        raise ValueError("missing Bluetooth address")

    addr = raw_args[0].upper()
    output = run_sdptool_xml(addr)
    records: list[dict[str, Any]] = []

    chunks = output.split('<?xml version="1.0" encoding="UTF-8" ?>')
    for chunk in chunks:
        chunk = chunk.strip()
        if not chunk:
            continue
        xml = '<?xml version="1.0" encoding="UTF-8" ?>\n' + chunk
        record: dict[str, Any] = {"xml": xml}
        try:
            root_node = ET.fromstring(xml)
            classes: list[str] = []
            for attr in root_node.findall("./attribute"):
                if attr.attrib.get("id") == "0x0001":
                    for uuid in attr.findall(".//uuid"):
                        classes.append(uuid.attrib.get("value", ""))
            record["service_classes"] = classes
            record["attributes"] = [flatten_xml(attr) for attr in root_node.findall("./attribute")]
        except ET.ParseError:
            record["parse_error"] = True
        records.append(record)

    return {"address": addr, "records": records}


def run_br_lmp(root: Path, raw_args: list[str]) -> dict[str, Any]:
    ensure_linux("br", "lmp")
    if not raw_args:
        raise ValueError("missing Bluetooth address")

    add_src_to_path(root)
    from bthci import HCI, ControllerErrorCodes
    from bthci.bluez_hci import HCI_CHANNEL_USER

    from bluing.br.lmp import company_identfiers, lmp_vers
    from bluing.le.ll import ll_vers

    iface, args = parse_iface(root, raw_args)
    addr = args[0].upper()
    hci = HCI(iface, HCI_CHANNEL_USER)

    try:
        conn = hci.create_connection(addr, page_scan_repetition_mode=0x02)
        if conn.status != ControllerErrorCodes.SUCCESS:
            raise RuntimeError(f"failed to connect to {addr}")

        version = hci.read_remote_version_information(conn.conn_handle)
        if version.status != ControllerErrorCodes.SUCCESS:
            raise RuntimeError(f"failed to read remote version for {addr}")

        supported = hci.read_remote_supported_features(conn.conn_handle)
        if supported.status != ControllerErrorCodes.SUCCESS:
            raise RuntimeError(f"failed to read LMP features for {addr}")

        ext_pages: list[str] = []
        ext0 = hci.read_remote_extended_features(conn.conn_handle, 0x00)
        if ext0.status == ControllerErrorCodes.SUCCESS:
            for page in range(1, ext0.max_page_num + 1):
                page_result = hci.read_remote_extended_features(conn.conn_handle, page)
                if page_result.status == ControllerErrorCodes.SUCCESS:
                    ext_pages.append(page_result.ext_lmp_features.hex())

        with contextlib.suppress(Exception):
            hci.disconnect(conn.conn_handle)
    finally:
        with contextlib.suppress(Exception):
            hci.close()

    return {
        "address": addr,
        "lmp": {
            "version": lmp_vers.get(version.version, str(version.version)),
            "ll_version": ll_vers.get(version.version, str(version.version)),
            "company_id": version.company_id,
            "company_name": company_identfiers.get(version.company_id, ""),
            "subversion": version.subversion,
            "features_hex": supported.lmp_features.hex(),
            "extended_features_hex": ext_pages,
        },
    }


def ad_flags(value: str) -> list[str]:
    with contextlib.suppress(Exception):
        byte = bytes.fromhex(value)[0]
        flags = []
        if byte & 0x01:
            flags.append("limited")
        if byte & 0x02:
            flags.append("general")
        if byte & 0x04:
            flags.append("br-edr-not-supported")
        if byte & 0x08:
            flags.append("simultaneous-controller")
        if byte & 0x10:
            flags.append("simultaneous-host")
        return flags
    return []


def run_le_scan(root: Path, raw_args: list[str]) -> dict[str, Any]:
    ensure_linux("le", "scan")
    add_src_to_path(root)

    from bluing.common import bdaddr_to_company_name
    from bluing.le.le_scan import LeScanner

    iface, _ = parse_iface(root, raw_args)
    result = LeScanner(iface).scan_devs(timeout=10, scan_type="active", sort="rssi")
    devices: list[dict[str, Any]] = []

    for info in result.devices_info:
        device = {
            "mac": info.addr.upper(),
            "address_type": info.addr_type,
            "connectable": info.connectable,
            "rssi": info.rssi,
            "vendor": bdaddr_to_company_name(info.addr.upper()) if info.addr_type == "public" else "",
            "last_seen": utc_now(),
            "extra": {"ad_structs": []},
        }

        names: list[str] = []
        flags: list[str] = []
        for ad in info.ad_structs:
            entry = {"type": ad.type, "value": ad.value}
            if ad.type in (0x08, 0x09):
                names.append(ad.value)
            elif ad.type == 0x01:
                flags.extend(ad_flags(ad.value))
            device["extra"]["ad_structs"].append(entry)

        if names:
            device["name"] = names[-1]
        if flags:
            device["flags"] = ",".join(flags)

        devices.append(device)

    devices.sort(key=lambda item: item["mac"])
    return {"devices": devices}


def resolve_le_addr_type(root: Path, iface: str, addr: str) -> tuple[int, str]:
    add_src_to_path(root)
    from bthci import ADDR_TYPE_PUBLIC, ADDR_TYPE_RANDOM
    from bluing.le.le_scan import LeScanner

    addr_type = "public"
    with contextlib.suppress(Exception):
        addr_type = LeScanner.determine_addr_type(iface, addr)

    return (ADDR_TYPE_RANDOM if addr_type == "random" else ADDR_TYPE_PUBLIC, addr_type)


def run_le_ll(root: Path, raw_args: list[str]) -> dict[str, Any]:
    ensure_linux("le", "ll")
    if not raw_args:
        raise ValueError("missing Bluetooth address")

    add_src_to_path(root)
    from bthci import HCI, ControllerErrorCodes

    iface, args = parse_iface(root, raw_args)
    addr = args[0].upper()
    addr_type_value, addr_type_name = resolve_le_addr_type(root, iface, addr)
    hci = HCI(iface)

    try:
        conn = hci.le_create_connection(addr, addr_type_value, timeout=10)
        if conn.status != ControllerErrorCodes.SUCCESS:
            raise RuntimeError(f"failed to connect to {addr}")

        features = hci.le_read_remote_features(conn.conn_handle)
        if features.status != ControllerErrorCodes.SUCCESS:
            raise RuntimeError(f"failed to read LL features for {addr}")

        with contextlib.suppress(Exception):
            hci.disconnect(conn.conn_handle)
    finally:
        with contextlib.suppress(Exception):
            hci.close()

    return {
        "address": addr,
        "ll": {
            "address_type": addr_type_name,
            "features_hex": features.le_features.hex(),
        },
    }


def capture_stdout(fn, *args, **kwargs) -> str:
    buffer = io.StringIO()
    with contextlib.redirect_stdout(buffer):
        fn(*args, **kwargs)
    return strip_ansi(buffer.getvalue())


def run_le_pairing(root: Path, raw_args: list[str]) -> dict[str, Any]:
    ensure_linux("le", "pairing")
    if not raw_args:
        raise ValueError("missing Bluetooth address")

    add_src_to_path(root)
    from bluing.le.le_scan import LeScanner

    iface, args = parse_iface(root, raw_args)
    addr = args[0].upper()
    addr_type_value, addr_type_name = resolve_le_addr_type(root, iface, addr)
    text = capture_stdout(LeScanner(iface).req_pairing_feature, addr, addr_type_value, 10)

    return {
        "address": addr,
        "pairing": {
            "address_type": addr_type_name,
            "text": text,
        },
    }


def normalize_uuid(value: Any) -> str:
    text = str(value).upper()
    if text.startswith("0000") and text.endswith("-0000-1000-8000-00805F9B34FB"):
        return text[4:8]
    return text


def safe_value(value: Any) -> Any:
    if isinstance(value, bytes):
        return value.hex()
    if isinstance(value, (str, int, float, bool)) or value is None:
        return value
    return str(value)


def run_le_gatt(root: Path, raw_args: list[str]) -> dict[str, Any]:
    ensure_linux("le", "gatt")
    if not raw_args:
        raise ValueError("missing Bluetooth address")

    add_src_to_path(root)
    from bluing.le.gatt_scan import GattScanner

    iface, args = parse_iface(root, raw_args)
    addr = args[0].upper()
    addr_type_value, addr_type_name = resolve_le_addr_type(root, iface, addr)
    scanner = GattScanner(iface)
    result = scanner.scan(addr, addr_type_value)

    services: list[dict[str, Any]] = []
    for service in result.services:
        characteristics: list[dict[str, Any]] = []
        for char in service.get_characts():
            value = None
            if char.value_declar is not None:
                value = safe_value(char.value_declar.value)
            characteristics.append(
                {
                    "uuid": normalize_uuid(char.declar.value.uuid),
                    "name": getattr(char.declar.value.uuid, "name", ""),
                    "handle": char.declar.handle,
                    "properties": list(char.declar.get_property_names()),
                    "data": value,
                }
            )

        services.append(
            {
                "uuid": normalize_uuid(service.declar.value),
                "name": "",
                "handle": service.start_handle,
                "end_handle": service.end_handle,
                "characteristics": characteristics,
            }
        )

    return {
        "profile": {
            "address": addr,
            "address_type": addr_type_name,
            "source": "bluing",
            "updated_at": utc_now(),
            "services": services,
        }
    }


def run_android_collect(root: Path, raw_args: list[str]) -> dict[str, Any]:
    ensure_linux("android", "collect")
    add_src_to_path(root)

    from xpycommon.android import get_adb_transport_ids
    from bluing.android.collect_btsnoop_log import collect_btsnoop_log

    output = raw_args[0] if raw_args else "./btsnoop_hci.log"
    transport = None
    if len(raw_args) > 1:
        transport = int(raw_args[1])
    else:
        transport_ids = get_adb_transport_ids()
        if len(transport_ids) == 1:
            transport = transport_ids[0]

    collect_btsnoop_log(transport, output)
    return {
        "capture": {
            "id": f"android-{int(time.time())}",
            "source": "adb",
            "file": output,
            "collected_at": utc_now(),
        }
    }


def plugin_listing(root: Path) -> list[dict[str, Any]]:
    add_src_to_path(root)
    from bluing.plugin import BluingPluginManager

    plugin_root = Path(BluingPluginManager.ROOT)
    if not plugin_root.exists():
        return []

    plugins = []
    for entry in sorted(plugin_root.iterdir(), key=lambda item: item.name.lower()):
        if entry.is_dir():
            plugins.append({"name": entry.name, "version": "", "description": "", "last_seen": utc_now()})
    return plugins


def run_plugin_list(root: Path, raw_args: list[str]) -> dict[str, Any]:
    del raw_args
    return {"plugins": plugin_listing(root)}


def run_plugin_install(root: Path, raw_args: list[str]) -> dict[str, Any]:
    if not raw_args:
        raise ValueError("missing plugin path")

    add_src_to_path(root)
    from bluing.plugin import BluingPluginManager

    BluingPluginManager.install(raw_args[0])
    return {"plugins": plugin_listing(root)}


def run_plugin_uninstall(root: Path, raw_args: list[str]) -> dict[str, Any]:
    if not raw_args:
        raise ValueError("missing plugin name")

    add_src_to_path(root)
    from bluing.plugin import BluingPluginManager

    BluingPluginManager.uninstall(raw_args[0])
    return {"plugins": plugin_listing(root)}


def run_plugin_run(root: Path, raw_args: list[str]) -> dict[str, Any]:
    if not raw_args:
        raise ValueError("missing plugin name")

    add_src_to_path(root)
    from bluing.plugin import BluingPluginManager

    output = capture_stdout(BluingPluginManager.run, raw_args[0])
    return {
        "plugin": {"name": raw_args[0], "output": output},
        "plugins": plugin_listing(root),
    }


def run_spoof(root: Path, action: str, raw_args: list[str]) -> dict[str, Any]:
    ensure_linux("spoof", action)
    if not raw_args:
        raise ValueError("missing spoof value")

    add_src_to_path(root)
    from xpycommon.bluetooth.bluez import spoof_bd_addr, spoof_cls_of_dev, spoof_controller_alias, spoof_host_name

    iface, args = parse_iface(root, raw_args)
    value = args[0]

    if action == "bd-addr":
        spoof_bd_addr(value, iface)
    elif action == "cls-of-dev":
        spoof_cls_of_dev(value, iface)
    elif action == "alias":
        spoof_controller_alias(value, iface)
    elif action == "host-name":
        spoof_host_name(value)
    else:
        raise ValueError(f"unsupported spoof action: {action}")

    return {"spoof": {"action": action, "value": value, "iface": iface}}


def stream_cli(root: Path, namespace: str, action: str, cli_args: Iterable[str]) -> int:
    env = bridge_env(root)
    cmd = [sys.executable, "-m", "bluing", namespace, *cli_args]
    proc = subprocess.Popen(
        cmd,
        cwd=str(root),
        env=env,
        stdout=subprocess.PIPE,
        stderr=subprocess.STDOUT,
        text=True,
        bufsize=1,
    )

    emit_event(namespace, action, "started", {"started_at": utc_now()})
    assert proc.stdout is not None

    try:
        for line in proc.stdout:
            message = strip_ansi(line)
            if not message:
                continue
            emit_event(namespace, action, "log", {"message": message})
    finally:
        code = proc.wait()

    if code != 0:
        emit_event(namespace, action, "log", {"message": f"stream exited with status {code}"})
        return code

    emit_event(namespace, action, "stopped", {"stopped_at": utc_now()})
    return 0


def run_br_monitor_stream(root: Path, raw_args: list[str]) -> int:
    ensure_linux("br", "monitor")
    iface, _ = parse_iface(root, raw_args)
    cli_args = ["-i", iface, "--mon-incoming-conn"]
    return stream_cli(root, "br", "monitor", cli_args)


def run_le_sniff_stream(root: Path, raw_args: list[str]) -> int:
    ensure_linux("le", "sniff")
    channel = raw_args[0] if raw_args else "37,38,39"
    cli_args = ["--channel", channel, "--sniff-adv"]
    return stream_cli(root, "le", "sniff", cli_args)


def dispatch(root: Path, namespace: str, action: str, args: list[str], stream: bool) -> int:
    if namespace == "backend" and action == "doctor":
        return ok(namespace, action, doctor(root))

    if stream:
        if namespace == "br" and action == "monitor":
            return run_br_monitor_stream(root, args)
        if namespace == "le" and action == "sniff":
            return run_le_sniff_stream(root, args)
        return fail(namespace, action, f"{namespace}.{action} does not support streaming", code="unsupported_stream")

    if namespace == "br" and action == "inquiry":
        return ok(namespace, action, run_br_inquiry(root, args))
    if namespace == "br" and action == "sdp":
        return ok(namespace, action, run_br_sdp(root, args))
    if namespace == "br" and action == "lmp":
        return ok(namespace, action, run_br_lmp(root, args))
    if namespace == "le" and action == "scan":
        return ok(namespace, action, run_le_scan(root, args))
    if namespace == "le" and action == "ll":
        return ok(namespace, action, run_le_ll(root, args))
    if namespace == "le" and action == "pairing":
        return ok(namespace, action, run_le_pairing(root, args))
    if namespace == "le" and action == "gatt":
        return ok(namespace, action, run_le_gatt(root, args))
    if namespace == "android" and action == "collect":
        return ok(namespace, action, run_android_collect(root, args))
    if namespace == "plugin" and action == "list":
        return ok(namespace, action, run_plugin_list(root, args))
    if namespace == "plugin" and action == "install":
        return ok(namespace, action, run_plugin_install(root, args))
    if namespace == "plugin" and action == "run":
        return ok(namespace, action, run_plugin_run(root, args))
    if namespace == "plugin" and action == "uninstall":
        return ok(namespace, action, run_plugin_uninstall(root, args))
    if namespace == "spoof" and action in {"bd-addr", "cls-of-dev", "alias", "host-name"}:
        return ok(namespace, action, run_spoof(root, action, args))

    return fail(namespace, action, f"unsupported bridge action: {namespace}.{action}", code="unsupported_action")


def main(argv: list[str]) -> int:
    root = Path(__file__).resolve().parent
    if len(argv) < 3:
        return fail("bridge", "bootstrap", "expected namespace and action", code="usage")

    namespace = argv[1]
    action = argv[2]
    args = list(argv[3:])
    stream = False
    if "--stream" in args:
        args.remove("--stream")
        stream = True

    try:
        return dispatch(root, namespace, action, args, stream)
    except Exception as exc:
        message = strip_ansi(str(exc)) or exc.__class__.__name__
        if os.environ.get("BETTERCAP_BLUING_DEBUG") == "1":
            message = message + " :: " + strip_ansi(traceback.format_exc())
        return fail(namespace, action, message, code=exc.__class__.__name__.lower())


if __name__ == "__main__":
    raise SystemExit(main(sys.argv))
