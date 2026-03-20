import contextlib
import importlib.util
import io
import json
import unittest
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
MODULE_PATH = ROOT / "bettercap_bridge.py"
SPEC = importlib.util.spec_from_file_location("bettercap_bridge", MODULE_PATH)
BRIDGE = importlib.util.module_from_spec(SPEC)
assert SPEC.loader is not None
SPEC.loader.exec_module(BRIDGE)


class BettercapBridgeTests(unittest.TestCase):
    def capture(self, func, *args):
        buffer = io.StringIO()
        with contextlib.redirect_stdout(buffer):
            exit_code = func(*args)
        output = buffer.getvalue().strip()
        self.assertTrue(output)
        return exit_code, json.loads(output)

    def test_doctor_reports_backend_shape(self):
        payload = BRIDGE.doctor(ROOT)
        backend = payload["backend"]

        self.assertEqual(backend["name"], "bluing")
        self.assertIn("available", backend)
        self.assertIn("platform", backend)
        self.assertIn("capabilities", backend)
        self.assertGreaterEqual(len(backend["capabilities"]), 1)

    def test_main_usage_error_is_json(self):
        exit_code, payload = self.capture(BRIDGE.main, ["bettercap_bridge.py"])

        self.assertEqual(exit_code, 1)
        self.assertEqual(payload["status"], "error")
        self.assertEqual(payload["namespace"], "bridge")
        self.assertEqual(payload["action"], "bootstrap")
        self.assertEqual(payload["error"]["code"], "usage")

    def test_unsupported_action_is_normalized(self):
        exit_code, payload = self.capture(
            BRIDGE.dispatch,
            ROOT,
            "plugin",
            "missing",
            [],
            False,
        )

        self.assertEqual(exit_code, 1)
        self.assertEqual(payload["status"], "error")
        self.assertEqual(payload["namespace"], "plugin")
        self.assertEqual(payload["action"], "missing")
        self.assertEqual(payload["error"]["code"], "unsupported_action")

    def test_backend_doctor_emits_ok_envelope(self):
        exit_code, payload = self.capture(
            BRIDGE.dispatch,
            ROOT,
            "backend",
            "doctor",
            [],
            False,
        )

        self.assertEqual(exit_code, 0)
        self.assertEqual(payload["status"], "ok")
        self.assertEqual(payload["namespace"], "backend")
        self.assertEqual(payload["action"], "doctor")
        self.assertIn("backend", payload["payload"])


if __name__ == "__main__":
    unittest.main()
