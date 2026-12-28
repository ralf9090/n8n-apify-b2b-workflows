"""Offline tests. No Apify token or network required."""
import contextlib
import io
import sys
import unittest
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
            with self.assertRaisesRegex(ValueError, str(status)):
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

    @patch.object(ads, "api")
    def test_poll_and_fetch(self, api):
        api.side_effect = [{"data": {"id": "sample", "status": "RUNNING"}},
                           {"data": {"status": "SUCCEEDED", "defaultDatasetId": "abc"}}, ads.DEMO]
        self.assertEqual(self.cli("--domain", "example.com", "--run")["unique_pairs"], 2)
        self.assertIn("maxTotalChargeUsd=0.03", api.call_args_list[0].args[0])
        self.assertEqual(api.call_args_list[-1].args[0], "datasets/abc/items?format=json&limit=5")
        self.assertEqual(sum(len(c.args) == 2 for c in api.call_args_list), 1)

    @patch.object(ads, "api")
    def test_failure_stops(self, api):
        api.return_value = {"data": {"id": "sample", "status": "FAILED"}}
        with self.assertRaises(ValueError):
            ads.fetch({})
        self.assertEqual(api.call_count, 1)


if __name__ == "__main__":
    unittest.main()
