from demo.testing import FUNCTIONAL_TESTING
from demo.testing import INTEGRATION_TESTING
from pytest_plone import fixtures_factory

import os


pytest_plugins = ["pytest_plone"]

# The catalogs of collective.casestudy ship as .po only, and zope.i18n
# registers a domain only from compiled files. It reads this when the ZCML
# loads, so set it before any layer is set up.
os.environ.setdefault("zope_i18n_compile_mo_files", "true")


# ACCEPTANCE_TESTING is left out on purpose: only the robot server loads it.
globals().update(
    fixtures_factory((
        (FUNCTIONAL_TESTING, "functional"),
        (INTEGRATION_TESTING, "integration"),
    ))
)
