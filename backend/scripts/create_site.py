"""Create the demo site: a Volto site with collective.casestudy installed.

Run with ``make create-site``. Set ``DELETE_EXISTING=1`` to recreate it, and
``EXAMPLE_CONTENT=0`` to leave out the example case studies, organizations
and providers.
"""

from AccessControl.SecurityManagement import newSecurityManager
from collective.casestudy.interfaces import ICaseStudyLayer
from demo.interfaces import IBrowserLayer
from Products.CMFPlone.factory import _DEFAULT_PROFILE
from Products.CMFPlone.factory import addPloneSite
from Testing.makerequest import makerequest
from zope.interface import directlyProvidedBy
from zope.interface import directlyProvides

import os
import transaction


TRUTHY = frozenset(("t", "true", "y", "yes", "on", "1"))


def asbool(value: object) -> bool:
    """Tell whether an environment value means true.

    :param value: The value, or ``None``.
    :returns: ``True`` for one of :data:`TRUTHY`, in any case.
    """
    return str(value).strip().lower() in TRUTHY if value is not None else False


DELETE_EXISTING = asbool(os.getenv("DELETE_EXISTING"))
EXAMPLE_CONTENT = asbool(os.getenv("EXAMPLE_CONTENT", "1"))

app = makerequest(globals()["app"])

request = app.REQUEST
directlyProvides(request, IBrowserLayer, ICaseStudyLayer, *directlyProvidedBy(request))

admin = app.acl_users.getUserById("admin")
admin = admin.__of__(app.acl_users)
newSecurityManager(None, admin)

site_id = "Plone"
payload = {
    "title": "Case Study",
    "profile_id": _DEFAULT_PROFILE,
    "distribution_name": "volto",
    "setup_content": False,
    "default_language": "en",
    "portal_timezone": "UTC",
}

if site_id in app.objectIds() and DELETE_EXISTING:
    app.manage_delObjects([site_id])
    transaction.commit()
    app._p_jar.sync()

if site_id not in app.objectIds():
    site = addPloneSite(app, site_id, **payload)
    transaction.commit()
    site.portal_setup.runAllImportStepsFromProfile("profile-demo:default")
    transaction.commit()
    if EXAMPLE_CONTENT:
        site.portal_setup.runAllImportStepsFromProfile(
            "profile-collective.casestudy:initial"
        )
        transaction.commit()
    app._p_jar.sync()
