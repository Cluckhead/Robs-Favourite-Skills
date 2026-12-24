"""Add or remove a self-contained review layer without rewriting the source."""
import argparse
import hashlib
from html.parser import HTMLParser
import json
from pathlib import Path
import re
import sys

ASSET = Path(__file__).resolve().parents[1] / "assets" / "review.js"
TOKEN = "__REVIEW_METADATA__"
START, END = b"<!--html-review:v1:", b"<!--/html-review:v1-->"


class Document(HTMLParser):
    """Locate real closing tags, ignoring lookalikes in comments and scripts."""
    CDATA_CONTENT_ELEMENTS = ("script", "style", "textarea", "title", "noscript",
                              "iframe", "xmp", "noembed", "noframes")

    def __init__(self, data):
        super().__init__()
        self.ends, self.csp = {}, False
        # One character per byte gives exact source offsets, including CRLF.
        self.lines = [0] + [m.end() for m in re.finditer(b"\n", data)]
        self.feed(data.decode("latin-1"))
        self.close()
        self.offset = self.ends.get("body", self.ends.get("html", len(data)))

    def handle_endtag(self, tag):
        if tag in ("body", "html"):
            line, col = self.getpos()
            self.ends[tag] = self.lines[line - 1] + col

    def handle_starttag(self, tag, attrs):
        if tag == "meta" and (dict(attrs).get("http-equiv") or "").lower() == "content-security-policy":
            self.csp = True


def add(source, data):
    if START in data or END in data:
        raise ValueError("review layer already present")
    if b"\0" in data[:256]:
        raise ValueError("expected ASCII-compatible HTML, e.g. UTF-8")
    doc = Document(data)
    if doc.csp:
        print(f"{source}: existing CSP may block inline review tools. Check in a browser.", file=sys.stderr)
    digest = hashlib.sha256(data).hexdigest()
    meta = json.dumps({"name": source.name, "version": digest[:16]}).replace("<", r"\u003c")
    js = ASSET.read_text(encoding="utf-8")
    if js.count(TOKEN) != 1 or "</script" in js.lower():
        raise ValueError("invalid review script template")
    # Keep the inserted bytes independent of the page's character encoding.
    js = re.sub(r"[^\x00-\x7f]", lambda m: json.dumps(m[0])[1:-1], js.replace(TOKEN, meta))
    layer = START + digest.encode() + b"--><script>\n" + js.encode("ascii") + b"\n</script>" + END
    return data[:doc.offset] + layer + data[doc.offset:]


def clean(data):
    if data.count(START) != 1 or data.count(END) != 1:
        raise ValueError("expected exactly one review layer")
    prefix, _, rest = data.partition(START)
    original = prefix + rest.partition(END)[2]
    if hashlib.sha256(original).hexdigest().encode() != rest[:64]:
        raise ValueError("source changed since review began. Use the matching original.")
    return original


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--clean", action="store_true", help="recover the original in a fresh file")
    parser.add_argument("files", nargs="+", type=Path)
    args = parser.parse_args()
    failed = False
    for source in args.files:
        try:
            if source.suffix.lower() not in (".htm", ".html"):
                raise ValueError("expected .htm or .html")
            data = source.read_bytes()
            if args.clean:
                name = re.sub(r"\.review$", "", source.stem) + ".clean.html"
                result = clean(data)
            else:
                name = source.stem + ".review.html"
                result = add(source, data)
            target = source.with_name(name)
            with target.open("xb") as stream:
                stream.write(result)
            print(target)
        except (OSError, ValueError) as exc:
            print(f"{source}: {exc}", file=sys.stderr)
            failed = True
    return int(failed)


if __name__ == "__main__":
    sys.exit(main())
