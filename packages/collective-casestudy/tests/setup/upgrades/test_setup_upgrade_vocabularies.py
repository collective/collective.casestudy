"""Upgrades 2500 and 2600 leave the vocabulary records of the site alone.

The steps import only the querystring fields. The ``plone.app.registry`` import
step re-imports ``ICaseStudySettings.xml`` as well, which resets the vocabulary
records to the package defaults: a term the site customized goes back to its
English title.
"""

from collective.casestudy import PACKAGE_NAME
from copy import deepcopy
from plone import api
from plone.registry.interfaces import IRegistry
from Products.GenericSetup.tool import SetupTool
from zope.component import getUtility

import pytest


PROFILE_ID = f"{PACKAGE_NAME}:default"

#: Vocabulary record holding the industries, and the term customized here.
VOCABULARY = "casestudy.industries"
TERM = "edu"
CUSTOM_TITLE = "Universidade & Educação"

#: A querystring field that the 2500 step adds to an existing site.
NEW_FIELD = "plone.app.querystring.field.provider_verified"


@pytest.fixture
def upgrade_steps(setup_tool: SetupTool) -> list:
    """The steps taking the profile from 2400 to 2500 and from 2500 to 2600."""
    steps = setup_tool.listUpgrades(PROFILE_ID, show_old=True, simple=True)
    return [
        step
        for step in steps
        if (step.source, step.dest) in {(("2400",), ("2500",)), (("2500",), ("2600",))}
    ]


class TestVocabularyRecordsSurviveTheUpgrades:
    def test_both_steps_are_registered(self, upgrade_steps):
        assert len(upgrade_steps) == 2

    def test_a_customized_term_is_kept(self, upgrade_steps, setup_tool: SetupTool):
        """The upgrades leave a term the site customized as it is."""
        terms = deepcopy(api.portal.get_registry_record(VOCABULARY))
        for term in terms:
            if term["token"] == TERM:
                term["title"] = CUSTOM_TITLE
        api.portal.set_registry_record(VOCABULARY, terms)

        for step in upgrade_steps:
            step.doStep(setup_tool)

        terms = api.portal.get_registry_record(VOCABULARY)
        assert [term["title"] for term in terms if term["token"] == TERM] == [
            CUSTOM_TITLE
        ]

    def test_the_querystring_fields_are_present(
        self, upgrade_steps, setup_tool: SetupTool
    ):
        """The querystring fields of IQueryField.xml are imported."""
        registry = getUtility(IRegistry)
        for name in [name for name in registry.records if name.startswith(NEW_FIELD)]:
            del registry.records[name]
        assert f"{NEW_FIELD}.title" not in registry.records

        for step in upgrade_steps:
            step.doStep(setup_tool)

        assert f"{NEW_FIELD}.title" in registry.records
