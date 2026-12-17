from . import DEFAULT_PROFILE
from demo import PACKAGE_NAME
from plone import api
from typing import Any

import pytest


class TestSetupInstall:
    @pytest.fixture(autouse=True)
    def _setup(self, portal: Any) -> None:
        self.portal = portal

    def test_demo_installed(self, installer: Any) -> None:
        """The demo project is installed."""
        assert installer.is_product_installed(PACKAGE_NAME) is True

    def test_addon_installed(self) -> None:
        """The default profile of the demo installs the add-on."""
        assert api.addon.get("collective.casestudy").flags == ["installed"]

    def test_browserlayer(self, browser_layers: list) -> None:
        """The browser layer of the demo is registered."""
        from demo.interfaces import IBrowserLayer

        assert IBrowserLayer in browser_layers

    def test_latest_version(self, profile_last_version: Any) -> None:
        """The default profile is at its latest version."""
        assert profile_last_version(DEFAULT_PROFILE) == "1000"
