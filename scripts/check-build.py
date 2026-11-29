"""Validate actual static HTML output. No third-party Python packages."""
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit, urljoin, unquote
import sys

ROOT = Path("dist")
BASE = "/poortvliet/"
ORIGIN = "https://fathom-web.github.io"
ERRORS = []
PAGES = {}
EXPECTED = {"", "diensten/", "over-ons/", "historie/", "werken-bij/", "contact/", "offerte/", "pre-scan/", "faq/", "privacy/", "404.html", "vve-schoonmaak-amsterdam/", "kantoorschoonmaak-amsterdam/", "schoonmaakbedrijf-amsterdam-zuidoost/"}
SLUGS = "schoonmaak glasbewassing vloeronderhoud gevel-en-hogedrukreiniging opleveringsschoonmaak mutatieonderhoud-en-deelrenovatie huismeester-en-handyman schilderwerken ventilatiereiniging cleanrooms-en-datacenters wasservice plaagdierbeheersing algen-en-mosbestrijding disposables-en-dispensers kwaliteitsmetingen-en-projectadvies cleanrooms datacenters".split()
EXPECTED |= {"diensten/" + slug + "/" for slug in SLUGS}

class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids = set()
        self.links = []
        self.robots = ""
        self.title = ""
        self.in_title = False
        self.h1 = 0
        self.lang = ""
        self.description = ""
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if a.get("id"):
            if a["id"] in self.ids:
                ERRORS.append(f"Duplicate ID: {a['id']}")
            self.ids.add(a["id"])
        if tag == "html": self.lang = a.get("lang", "")
        if tag == "title": self.in_title = True
        if tag == "h1": self.h1 += 1
        if tag == "meta" and a.get("name") == "robots": self.robots = a.get("content", "")
        if tag == "meta" and a.get("name") == "description": self.description = a.get("content", "")
        if tag == "img" and "alt" not in a: ERRORS.append("Image without alt attribute")
        if tag in {"a", "link"} and a.get("href"): self.links.append(a["href"])
        if tag in {"img","script"} and a.get("src"): self.links.append(a["src"])
    def handle_endtag(self, tag):
        if tag == "title": self.in_title = False
    def handle_data(self, data):
        if self.in_title: self.title += data

for f in ROOT.rglob("*.html"):
    relative = f.relative_to(ROOT).as_posix()
    route = relative[:-len("index.html")] if relative.endswith("index.html") else relative
    p = Page()
    p.feed(f.read_text(encoding="utf-8"))
    PAGES[route] = p
    if not p.title.strip() or not p.description.strip(): ERRORS.append(f"{route}: missing title/description")
    if p.h1 != 1: ERRORS.append(f"{route}: expected one h1, got {p.h1}")
    if p.lang != "nl": ERRORS.append(f"{route}: missing Dutch language")
    if "noindex" not in p.robots.lower(): ERRORS.append(f"{route}: preview must be noindex")
    if "main" not in p.ids: ERRORS.append(f"{route}: missing main landmark target")

for route in sorted(EXPECTED - PAGES.keys()):
    ERRORS.append(f"Missing route: {route}")

for route, page in PAGES.items():
    for href in page.links:
        url = urlsplit(urljoin(ORIGIN + BASE + route, href))
        if url.scheme not in {"http", "https"} or url.netloc != urlsplit(ORIGIN).netloc: continue
        if not url.path.startswith(BASE):
            ERRORS.append(f"{route}: link outside project base: {href}")
            continue
        target = unquote(url.path[len(BASE):])
        candidates = [target, target.rstrip("/") + "/"] if target else [""]
        dest = next((PAGES[k] for k in candidates if k in PAGES), None)
        if dest is None and not (ROOT / target).is_file():
            ERRORS.append(f"{route}: broken internal URL: {href}")
        elif dest is not None and url.fragment and unquote(url.fragment) not in dest.ids:
            ERRORS.append(f"{route}: missing anchor: {href}")

titles = [p.title.strip() for p in PAGES.values()]
if len(set(titles)) != len(titles): ERRORS.append("Duplicate page titles")
if ERRORS:
    print("\n".join(ERRORS))
    sys.exit(1)
print(f"PASS: {len(PAGES)} HTML pages, {len(EXPECTED)} expected routes, metadata, language, headings, links and image alt attributes.")
