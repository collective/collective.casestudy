# /// script
# requires-python = ">=3.12"
# dependencies = [
#     "pillow",
#     "playwright",
# ]
# ///
"""Capture the screenshots of the documentation, in Volto and Plone Aurora.

Start the backend and both frontends first (``make backend-create-site
EXAMPLE_CONTENT=0``, ``make backend-start``, ``make volto-start``, ``make
aurora-start``), then run ``make docs-screenshots`` from the repository root.
``BACKEND_URL``, ``VOLTO_URL``, ``AURORA_URL``, ``PLONE_USERNAME`` and
``PLONE_PASSWORD`` point it at another site, such as the acceptance server,
and ``FRONTENDS`` (``volto,aurora``) picks the frontends to photograph.

The script prepares its content through the REST API: an organization, the
Plone Foundation, and a case study of it, the new Plone.org, with the images
that Storybook uses, both published. The browser only opens screens and
photographs them: Volto as the site owner, Aurora as a visitor. The
window is 1180 pixels wide, and each image is scaled down to 740 pixels, as
the Plone documentation style guide asks.
"""

from base64 import b64encode
from io import BytesIO
from pathlib import Path
from PIL import Image
from playwright.sync_api import Page
from playwright.sync_api import sync_playwright

import json
import os
import urllib.error
import urllib.request


BACKEND = os.environ.get("BACKEND_URL", "http://localhost:8080/Plone")
VOLTO = os.environ.get("VOLTO_URL", "http://localhost:3000")
AURORA = os.environ.get("AURORA_URL", "http://localhost:3100")
FRONTENDS = os.environ.get("FRONTENDS", "volto,aurora").split(",")
USERNAME = os.environ.get("PLONE_USERNAME", "admin")
PASSWORD = os.environ.get("PLONE_PASSWORD", "admin")

VIEWPORT = {"width": 1180, "height": 820}
WIDTH = 740
TIMEOUT = 60_000
REPOSITORY = Path(__file__).parents[2]
FIXTURES = REPOSITORY / "volto" / ".storybook" / "fixtures"
OUTPUT = Path(__file__).parents[1] / "docs" / "_static" / "screenshots"

#: Turns off transitions, animations and the blinking caret, so two runs give
#: the same images.
STABILIZE = """
*, *::before, *::after {
    animation-duration: 0s !important;
    animation-delay: 0s !important;
    transition-duration: 0s !important;
    transition-delay: 0s !important;
    caret-color: transparent !important;
}
"""


def api(method: str, path: str, token: str, body: dict | None = None) -> dict:
    """Call the REST API of the site.

    :param method: The HTTP method.
    :param path: The path, relative to the site.
    :param token: The JSON Web Token of the user.
    :param body: The JSON body of the request, if any.
    :returns: The JSON response, or an empty dictionary.
    """
    request = urllib.request.Request(  # noqa: S310
        f"{BACKEND}{path}",
        data=json.dumps(body).encode() if body is not None else None,
        method=method,
        headers={
            "Accept": "application/json",
            "Content-Type": "application/json",
            "Authorization": f"Bearer {token}",
        },
    )
    with urllib.request.urlopen(request) as response:  # noqa: S310
        data = response.read()
    return json.loads(data) if data else {}


def get_token() -> str:
    """Log in to the Plone site through the REST API.

    :returns: The JSON Web Token of the user.
    """
    request = urllib.request.Request(  # noqa: S310
        f"{BACKEND}/@login",
        data=json.dumps({"login": USERNAME, "password": PASSWORD}).encode(),
        headers={"Accept": "application/json", "Content-Type": "application/json"},
    )
    with urllib.request.urlopen(request) as response:  # noqa: S310
        return json.load(response)["token"]


def image_field(name: str) -> dict:
    """An image field for the REST API, from the Storybook fixtures.

    :param name: The file name, in ``volto/.storybook/fixtures``.
    :returns: The field value.
    """
    data = (FIXTURES / name).read_bytes()
    return {
        "data": b64encode(data).decode(),
        "encoding": "base64",
        "filename": name,
        "content-type": "image/png",
    }


def create(token: str, body: dict, parent: str = "") -> dict:
    """Create a content item, unless it exists.

    :param token: The JSON Web Token of the user.
    :param body: The content item, with its ``@type`` and ``id``.
    :param parent: The path of its container, empty for the site.
    :returns: The content item, as the REST API serializes it.
    """
    try:
        return api("GET", f"{parent}/{body['id']}", token)
    except urllib.error.HTTPError as error:
        if error.code != 404:
            raise
    return api("POST", f"{parent}/", token, body)


def add_preview_image(token: str, path: str, name: str, title: str) -> None:
    """Add an image inside a content item, and make it its preview image.

    The views show the image of the ``preview_image_link`` relation: the
    screenshot of a case study, and the logo of an organization.

    :param token: The JSON Web Token of the user.
    :param path: The path of the content item.
    :param name: The file name, in ``volto/.storybook/fixtures``.
    :param title: The title of the image, its alternative text.
    """
    image = create(
        token,
        {"@type": "Image", "id": name, "title": title, "image": image_field(name)},
        parent=path,
    )
    api("PATCH", path, token, {"preview_image_link": image["UID"]})


def publish(token: str, path: str) -> None:
    """Make a content item public, unless it is public already.

    The workflow of case studies has no ``publish`` transition: ``list``
    makes them public.

    :param token: The JSON Web Token of the user.
    :param path: The path of the content item.
    """
    for transition in ("publish", "list"):
        try:
            api("POST", f"{path}/@workflow/{transition}", token)
        except urllib.error.HTTPError as error:
            if error.code not in (400, 404):
                raise
        else:
            return


def prepare(token: str) -> None:
    """Create the content of the screenshots.

    :param token: The JSON Web Token of the user.
    """
    foundation = create(
        token,
        {
            "@type": "Organization",
            "id": "plone-foundation",
            "title": "Plone Foundation",
            "description": "The non-profit that protects and promotes Plone.",
            "industry": "ngo",
            "organization_size": "small",
            "country": "US",
        },
    )
    add_preview_image(
        token, "/plone-foundation", "logo-plone-foundation.png", "Plone Foundation"
    )
    blocks = {
        "b1": {"@type": "title"},
        "b2": {"@type": "description"},
        "b3": {"@type": "case_study_metadata"},
    }
    create(
        token,
        {
            "@type": "CaseStudy",
            "id": "plone-org",
            "title": "The new Plone.org",
            "description": (
                "The website of the Plone community, rebuilt with Plone 6 and Volto."
            ),
            "remoteUrl": "https://plone.org",
            "industry": "ngo",
            "country": "US",
            "start": "2023-10-01",
            "usages": ["portal"],
            "versions": ["6.0"],
            "subjects": ["Community", "Open source"],
            "organizations": [foundation["UID"]],
            "blocks": blocks,
            "blocks_layout": {"items": list(blocks)},
        },
    )
    add_preview_image(
        token, "/plone-org", "screenshot-plone-org.png", "The home page of Plone.org"
    )
    publish(token, "/plone-foundation")
    publish(token, "/plone-org")


#: Waits until every image of the page has loaded, or failed to.
IMAGES_LOADED = """
() => Promise.all(
    [...document.images].map((image) => image.complete
        ? null
        : new Promise((done) => { image.onload = image.onerror = done; }))
)
"""


def save(page: Page, name: str, full_page: bool = False) -> None:
    """Photograph the page and scale the image down to :data:`WIDTH`.

    The page is scrolled to its end first, so lazy images load.

    :param page: The page.
    :param name: The file name, without extension.
    :param full_page: Photograph the whole page, not only the window.
    """
    page.add_style_tag(content=STABILIZE)
    page.evaluate("window.scrollTo(0, document.body.scrollHeight)")
    page.wait_for_load_state("networkidle")
    page.evaluate(IMAGES_LOADED)
    page.evaluate("window.scrollTo(0, 0)")
    image = Image.open(BytesIO(page.screenshot(full_page=full_page)))
    height = round(image.height * WIDTH / image.width)
    image = image.resize((WIDTH, height), Image.Resampling.LANCZOS)
    OUTPUT.mkdir(parents=True, exist_ok=True)
    image.save(OUTPUT / f"{name}.png", optimize=True)
    print(f"Saved {name}.png")


def main() -> None:
    """Prepare the content, then capture every screenshot."""
    token = get_token()
    prepare(token)
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch()
        context = browser.new_context(viewport=VIEWPORT)
        context.add_cookies([{"name": "auth_token", "value": token, "url": VOLTO}])
        page = context.new_page()
        page.set_default_timeout(TIMEOUT)

        if "volto" in FRONTENDS:
            capture_volto(page)
        if "aurora" in FRONTENDS:
            visitor = browser.new_context(viewport=VIEWPORT).new_page()
            visitor.set_default_timeout(TIMEOUT)
            capture_aurora(visitor)

        browser.close()


def capture_volto(page: Page) -> None:
    """Photograph the views and forms of Volto, as the site owner.

    :param page: A page whose context has the session of the site owner.
    """
    page.goto(f"{VOLTO}/plone-org")
    page.locator(".casestudy-metadata-block").wait_for()
    save(page, "volto-case-study", full_page=True)

    page.goto(f"{VOLTO}/plone-foundation")
    page.get_by_role("heading", name="Case studies").wait_for()
    save(page, "volto-organization", full_page=True)

    page.goto(f"{VOLTO}/add?type=CaseStudy")
    page.locator(".block-editor-case_study_metadata").wait_for()
    save(page, "volto-add-case-study")

    page.goto(f"{VOLTO}/controlpanel/case_study")
    page.get_by_role("button", name="Add Term").first.wait_for()
    page.locator(".tabular.menu").get_by_text("Organization", exact=True).click()
    page.get_by_text("Industries").first.wait_for()
    save(page, "volto-controlpanel")


def capture_aurora(visitor: Page) -> None:
    """Photograph the views of Plone Aurora, as a visitor.

    :param visitor: A page without a session.
    """
    visitor.goto(f"{AURORA}/plone-org")
    visitor.locator(".casestudy-metadata-block").wait_for()
    save(visitor, "aurora-case-study", full_page=True)

    visitor.goto(f"{AURORA}/plone-foundation")
    visitor.get_by_role("heading", name="Case studies").wait_for()
    save(visitor, "aurora-organization", full_page=True)


if __name__ == "__main__":
    main()
