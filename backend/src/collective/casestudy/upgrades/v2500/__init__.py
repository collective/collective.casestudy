"""Upgrade to profile version 2500: the listing and verification querystring fields.

The ``plone.app.registry`` import step re-imports every registry file of the
profile, ``ICaseStudySettings.xml`` included, which resets the vocabulary
records to the package defaults. This step imports only the querystring fields.
"""

from collective import casestudy
from collective.casestudy import logger
from pathlib import Path
from plone.app.registry.exportimport.handler import RegistryImporter
from plone.registry.interfaces import IRegistry
from Products.GenericSetup.context import DirectoryImportContext
from Products.GenericSetup.tool import SetupTool
from zope.component import getUtility


#: The only registry file this step imports, relative to the profile.
QUERYSTRING_FILE = "registry/plone.app.querystring.interfaces.IQueryField.xml"


def import_querystring_fields(setup_tool: SetupTool) -> None:
    """Import the querystring field records, leaving the other records alone.

    :param setup_tool: The ``portal_setup`` tool.
    """
    profile_path = Path(casestudy.__file__).parent / "profiles" / "default"
    context = DirectoryImportContext(setup_tool, str(profile_path))
    body = context.readDataFile(QUERYSTRING_FILE)
    RegistryImporter(getUtility(IRegistry), context).importDocument(body)
    logger.info("Imported %s", QUERYSTRING_FILE)
