"""Offline tests. No Apify token or network required."""
import contextlib
import io
import sys
import unittest
import tempfile
import os
from pathlib import Path
from unittest.mock import patch

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "skills/kiosklabs-google-ads/scripts"))
import ads


class AdsTest(unittest.TestCase):
    def cli(self, *args):
        with patch.object(sys, "argv", ["ads.py", *args]):
            return ads.main()

    def test_mixed_accounts(self):
        result = ads.audit(ads.DEMO + [None, {}, dict(ads.DEMO[0], advertiserId="AR2")])
        self.assertEqual(result["counts"], {"AR1": 1, "AR2": 2})
        self.assertEqual((result["invalid"], result["duplicates"]), (2, 1))
        self.assertFalse(result["accounts"]["AR2"]["ads"]["CR2"]["preview"])

    @patch.dict(ads.os.environ, {"APIFY_TOKEN": "offline-test"})
    @patch.object(ads.http.client, "HTTPSConnection")
    def test_fixed_origin(self, connect):
        conn = connect.return_value
        for status in (301, 302, 303, 307, 308):
            connect.reset_mock()
            conn.getresponse.return_value.status = status
            with self.assertRaisesRegex(ads.AuditError, "Apify request failed"):
                ads.api("example", {})
            connect.assert_called_once_with("api.apify.com", timeout=75)
            conn.request.assert_called_once()
            conn.close.assert_called_once()
        conn.getresponse.return_value.status = 201
        conn.getresponse.return_value.read.return_value = b'{"data": {"ok": true}}'
        self.assertTrue(ads.api("example", {})["data"]["ok"])

    @patch.object(ads, "api")
    def test_offline(self, api):
        self.cli("--demo")
        plan = self.cli("--domain", "example.com", "--limit", "20", "--video")
        self.assertFalse(plan["live"])
        self.assertEqual(plan["estimated_base_usd"], 0.03)
        self.assertEqual(plan["input"]["adFormat"], "VIDEO")
        self.assertFalse(plan["input"]["analyzeLandingPage"])
        with contextlib.redirect_stderr(io.StringIO()):
            for args in [("--domain", "a.com,b.com"), ("--domain", "a.com", "--limit", "21")]:
                with self.assertRaises(SystemExit):
                    self.cli("--run", *args)
        api.assert_not_called()

    @patch.dict(os.environ, {"APIFY_TOKEN": "offline-test"})
    @patch.object(ads, "confirm", return_value=None)
    @patch.object(ads, "api")
    def test_poll_and_fetch(self, api, approve):
        api.side_effect = [{"data": {"id": "sample", "status": "RUNNING"}},
                           {"data": {"status": "SUCCEEDED", "defaultDatasetId": "abc"}}, ads.DEMO]
        self.assertEqual(self.cli("--domain", "example.com", "--run")["unique_pairs"], 2)
        approve.assert_called_once()
        self.assertIn("maxTotalChargeUsd=0.03", api.call_args_list[0].args[0])
        self.assertEqual(api.call_args_list[-1].args[0], "datasets/abc/items?format=json&limit=5")
        self.assertEqual(sum(len(c.args) == 2 for c in api.call_args_list), 1)

    @patch.dict(os.environ, {"APIFY_TOKEN": "offline-test"})
    @patch.object(ads, "confirm", return_value=None)
    @patch.object(ads, "api")
    def test_failure_stops(self, api, approve):
        api.return_value = {"data": {"id": "sample", "status": "FAILED"}}
        with self.assertRaises(ValueError):
            ads.fetch({})
        self.assertEqual(api.call_count, 1)


    @patch.object(ads.http.client, "HTTPSConnection")
    def test_rejects_bad_headers(self, connect):
        for value in ["", "hidden\nvalue", "hidden\r", "hidden☃", "hidden value", "x"*513]:
            with patch.dict(os.environ, {"APIFY_TOKEN": value}), self.assertRaises(ads.AuditError) as err:
                ads.api("example")
            self.assertNotIn("hidden", str(err.exception))
        connect.assert_not_called()

    def test_sanitizes_transport_errors(self):
        with patch.object(ads, "main", side_effect=ValueError("secret header")), self.assertRaises(SystemExit) as err:
            ads.entrypoint()
        self.assertNotIn("secret", str(err.exception))

    @patch.dict(os.environ, {"APIFY_TOKEN": "offline-test"})
    @patch.object(ads, "api")
    def test_no_noninteractive_charge(self, api):
        with patch.object(sys, "stdin", io.StringIO("123456\n")), self.assertRaises(ads.AuditError):
            self.cli("--domain", "example.com", "--run")
        api.assert_not_called()

    @patch.dict(os.environ, {"APIFY_TOKEN": "offline-test"})
    @patch.object(ads, "api")
    def test_approval_bound_to_one_run(self, api):
        class Terminal(io.StringIO):
            def isatty(self):
                return True
        stream = Terminal()
        args = ["--domain", "example.com", "--video", "--region", "TR", "--limit", "7", "--run"]
        api.side_effect = [{"data":{"id":"abc", "status":"SUCCEEDED","defaultDatasetId":"def"}}, []]
        with patch.object(sys, "stderr", stream), patch.object(sys, "stdin", Terminal("\n123456\n123456\n")), patch.object(ads.secrets, "randbelow", side_effect=[23456,23456,98765]):
            with self.assertRaises(ads.AuditError):
                self.cli(*args)
            api.assert_not_called()
            self.cli(*args)
            with self.assertRaises(ads.AuditError):
                self.cli("--domain", "different.com", "--run")
        self.assertEqual(api.call_count, 2)
        for text in ["example.com", "TR", "VIDEO", "7 ads", "0.03"]:
            self.assertIn(text, stream.getvalue())

    def test_bounded_json(self):
        with patch.object(ads, "MAX_BYTES", 8):
            self.assertEqual(ads.bounded_json(io.BytesIO(b"[]      ")), [])
            with self.assertRaises(ads.AuditError):
                ads.bounded_json(io.BytesIO(b"[]       "))
            with tempfile.TemporaryDirectory() as d:
                path = Path(d) / "ads.json"
                path.write_bytes(b"[]")
                self.assertEqual(ads.local_rows(path), [])
                path.write_bytes(b"[]       ")
                with self.assertRaises(ads.AuditError):
                    ads.local_rows(path)
                if os.name == "posix":
                    fifo = Path(d) / "pipe"
                    os.mkfifo(fifo)
                    link = Path(d) / "link"
                    link.symlink_to(path)
                    for invalid in [link, fifo, Path(d)]:
                        with self.assertRaises(ads.AuditError):
                            ads.local_rows(invalid)

    @patch.dict(os.environ, {"APIFY_TOKEN": "offline-test"})
    @patch.object(ads.http.client, "HTTPSConnection")
    def test_response_limit(self, connect):
        response = connect.return_value.getresponse.return_value
        response.status = 200
        response.read.return_value = b"[]   "
        with patch.object(ads, "MAX_BYTES", 4), self.assertRaises(ads.AuditError):
            ads.api("example")
        response.read.assert_called_once_with(5)
        connect.return_value.close.assert_called_once()


if __name__ == "__main__":
    unittest.main()
