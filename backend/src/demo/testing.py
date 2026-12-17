from OFS.Application import AppInitializer
from plone.app.contenttypes.testing import PLONE_APP_CONTENTTYPES_FIXTURE
from plone.app.robotframework.testing import REMOTE_LIBRARY_BUNDLE_FIXTURE
from plone.app.testing import applyProfile
from plone.app.testing import FunctionalTesting
from plone.app.testing import IntegrationTesting
from plone.app.testing import PloneSandboxLayer
from plone.testing.zope import WSGI_SERVER_FIXTURE
from typing import Any

import collective.multiworkflow
import demo


class Layer(PloneSandboxLayer):
    defaultBases = (PLONE_APP_CONTENTTYPES_FIXTURE,)

    def setUpZope(self, app: Any, configurationContext: Any) -> None:
        """Load the ZCML of the demo, and of the add-ons it installs.

        `collective.multiworkflow` defines the ``plone:additionalworkflows``
        directive that collective.casestudy uses, so its ``meta.zcml`` is
        loaded first: a sandbox layer loads only what it is told to.

        :param app: The Zope application root.
        :param configurationContext: The ZCML configuration context.
        """
        import plone.restapi

        self.loadZCML(package=plone.restapi)
        self.loadZCML(name="meta.zcml", package=collective.multiworkflow)
        self.loadZCML(package=demo)

    def setUpPloneSite(self, portal: Any) -> None:
        """Install the demo profile, and with it collective.casestudy.

        :param portal: The Plone site.
        """
        applyProfile(portal, "demo:default")


FIXTURE = Layer()

INTEGRATION_TESTING = IntegrationTesting(
    bases=(FIXTURE,),
    name="DemoLayer:IntegrationTesting",
)


FUNCTIONAL_TESTING = FunctionalTesting(
    bases=(FIXTURE, WSGI_SERVER_FIXTURE),
    name="DemoLayer:FunctionalTesting",
)


class AcceptanceLayer(PloneSandboxLayer):
    """Site used by the acceptance tests of the Volto app.

    It is a Volto site, with blocks, and collective.casestudy installed.
    The frontend runs in seamless mode, as in production, so the test Zope
    needs a virtual host monster.
    """

    defaultBases = (FIXTURE,)

    def setUpZope(self, app: Any, configurationContext: Any) -> None:
        """Add the virtual host monster that the frontend's proxy relies on.

        :param app: The Zope application root.
        :param configurationContext: The ZCML configuration context.
        """
        AppInitializer(app).install_virtual_hosting()

    def setUpPloneSite(self, portal: Any) -> None:
        """Apply Volto's profile, then the add-on's again on top of it.

        :param portal: The Plone site.
        """
        applyProfile(portal, "plone.volto:default")
        applyProfile(portal, "collective.casestudy:default")


ACCEPTANCE_FIXTURE = AcceptanceLayer()

# The acceptance site without the servers, so pytest checks what the layer
# sets up (tests/acceptance).
ACCEPTANCE_INTEGRATION_TESTING = IntegrationTesting(
    bases=(ACCEPTANCE_FIXTURE,),
    name="DemoLayer:AcceptanceIntegrationTesting",
)

# Not listed in the pytest fixtures (tests/conftest.py): only the robot server
# loads it, and the settings its tests change must not reach the other tests.
ACCEPTANCE_TESTING = FunctionalTesting(
    bases=(
        ACCEPTANCE_FIXTURE,
        REMOTE_LIBRARY_BUNDLE_FIXTURE,
        WSGI_SERVER_FIXTURE,
    ),
    name="DemoLayer:AcceptanceTesting",
)
