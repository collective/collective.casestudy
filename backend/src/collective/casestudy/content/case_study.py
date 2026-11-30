"""The CaseStudy content type.

A published account of one deployment of Plone: who it was for, where
and since when, what it is used for, and which versions it runs. The
organizations involved are relations rather than fields, so one
organization can appear in any number of case studies.

``country`` and ``start`` share their names with existing catalog indexes
-- the ``country`` index of organizations and plone.app.event's ``start``
-- so both are indexed without an indexer of their own.
"""

from collective.casestudy import _
from plone.dexterity.content import Container
from plone.supermodel.model import Schema
from zope import schema
from zope.interface import implementer


class ICaseStudy(Schema):
    """A case study of Plone usage."""

    remoteUrl = schema.TextLine(
        title=_("label_url", default="URL"),
    )

    industry = schema.Choice(
        title=_("label_industry", default="Industry"),
        vocabulary="collective.casestudy.vocabulary.industries",
        required=True,
    )

    country = schema.Choice(
        title=_("label_country", default="Country"),
        description=_(
            "description_case_study_country",
            default="Country where the project is based",
        ),
        vocabulary="collective.casestudy.vocabulary.available_countries",
        required=False,
    )

    start = schema.Date(
        title=_("label_start", default="Since"),
        description=_(
            "description_start",
            default="Date the project started using Plone",
        ),
        required=False,
    )

    usages = schema.List(
        title=_("label_usages", default="Usages"),
        value_type=schema.Choice(
            vocabulary="collective.casestudy.vocabulary.usages",
        ),
        default=[],
        required=False,
    )

    versions = schema.List(
        title=_("label_versions", default="Versions"),
        value_type=schema.Choice(
            vocabulary="collective.casestudy.vocabulary.versions",
        ),
        default=[],
        required=False,
    )


@implementer(ICaseStudy)
class CaseStudy(Container):
    """A case study of Plone usage."""
