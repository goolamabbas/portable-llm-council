"""Build a local-only reading copy from explicitly indexed bakery runs."""
import hashlib
from html import escape
from html.parser import HTMLParser
import json
from pathlib import Path
import re
import tempfile

ROOT = Path(__file__).resolve().parent


def require(ok, message):
    if not ok:
        raise ValueError(message)


def read(path, digest=None):
    source = ROOT / path
    require(source.resolve() == source, f"Unexpected path or symlink: {path}")
    data = source.read_bytes()
    if digest is not None:
        require(hashlib.sha256(data).hexdigest() == digest, f"Changed file: {path}")
    text = data.decode()
    require(text.strip(), f"Empty file: {path}")
    require(not re.search(
        r"(?i)ses_|/Users/|/home/|/tmp/|/private/|[a-z]:\\users\\|"
        r"\b[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}\b|"
        r"[\w.+-]+@[\w.-]+\.\w+|https?:|file:/{2}|api[_ -]?key|bearer\s|quota",
        text), f"Review sensitive or external content in {path}")
    return text


class Report(HTMLParser):
    """Reject unexpected markup. The preview also isolates the report in a sandbox."""
    def handle_starttag(self, tag, attrs):
        require(tag in (
            "html head body title meta style main div header footer section aside nav "
            "h1 h2 h3 h4 p a span strong small em code blockquote details summary "
            "ul ol li table thead tbody tr th td br hr"
        ).split(), f"Review HTML element: {tag}")
        for key, value in attrs:
            if key == "href":
                require(tag == "a" and (value or "").startswith("#"), "Nonlocal link")
            else:
                require(key in "lang class id charset name content style aria-label".split(),
                        f"Review HTML attribute: {key}")


def load():
    index = json.loads(read("runs.json"))
    require(re.fullmatch(r"[0-9a-f]{64}", index.get("questionSha256") or ""), "Missing question digest")
    question = read("question.txt", index["questionSha256"])
    require(index["story"] == "opencode-6b", "Keep the original story pinned")
    records, apps, featured = {}, set(), set()
    for r in index["runs"]:
        key, app = r["id"], r["app"]
        require(re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", key)
                and key not in records and key != "index", "Invalid or duplicate run ID")
        require(re.fullmatch(r"v[1-9]\d*", r["preparation"]), "Invalid preparation")
        read(f"preparation-{r['preparation']}.md")
        apps.add(app)
        require(type(r["featured"]) is bool, "Expected a featured flag")
        if r["featured"]:
            require(app not in featured, f"Two featured runs for {app}")
            featured.add(app)
        for field in ("reportSha256", "transcriptSha256"):
            require(re.fullmatch(r"[0-9a-f]{64}", r.get(field) or ""), "Missing digest")
        folder = Path("runs") / key
        transcript = read(folder / "transcript.md", r["transcriptSha256"])
        require(question in transcript, f"Original question missing in {key}")
        report = read(folder / "report.html", r["reportSha256"])
        require(not re.search(r"(?i)@import|url\s*\(", report), "Review CSS resources")
        parser = Report()
        parser.feed(report)
        parser.close()
        records[key] = (r, transcript, report, read(folder / "verification.md"))
    require(apps == featured and index["story"] in records, "Missing feature or story")
    return question, index["story"], records


def build():
    question, story, records = load()
    out = Path(tempfile.mkdtemp(prefix="bakery-preview-", dir="/tmp"))
    links = "".join(f'<a href="{key}.html">{escape(r["app"])}</a>'
                    for key, (r, *_) in records.items() if r["featured"])
    archive = "".join(f'<li><a href="{key}.html">{key}</a> · {escape(r["model"])}</li>'
                      for key, (r, *_) in records.items())
    for key, (r, transcript, report, notes) in records.items():
        page = f"""<!doctype html><html lang="en"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; frame-src 'self' about:">
<title>Bakery · {escape(r['app'])} · {key}</title>
<style>
body{{max-width:68rem;margin:auto;padding:1rem;font:1rem/1.55 system-ui;color:#202e32;overflow-wrap:anywhere}}
nav{{display:flex;gap:.8rem;flex-wrap:wrap}} a,summary{{color:#07585e}} summary{{cursor:pointer;font-weight:bold}}
details{{padding:.8rem 0;border-top:1px solid #ccd}} article{{white-space:pre-wrap}}
iframe{{width:100%;height:78vh;border:0}} h1{{line-height:1.2}}
</style>
<main><small>LOCAL PREVIEW · FICTIONAL BAKERY</small>
<h1>Should the bakery take the hotel order?</h1>
<nav aria-label="Featured runs"><a href="{story}.html">Original story</a>{links}</nav>
<p>One model takes five advisor perspectives in each run. Compare the arguments. A single run cannot rank the apps.</p>
<details><summary>Original question</summary><article>{escape(question)}</article></details>
<h2>{escape(r['model'])}</h2>
<p>{key} · Skill {escape(r['skill'])} · Preparation {escape(r['preparation'])}</p>
<article>{escape(notes.strip())}</article>
<p>Reader copies replace private identifiers with local labels. The transcript includes this coordinator’s brief.</p>
<details id="transcript"><summary>Read the transcript</summary><article>{escape(transcript)}</article></details>
<details><summary>All saved runs</summary><ul>{archive}</ul></details>
<h2 id="report">Council report</h2>
<iframe sandbox title="Bakery report for {escape(r['app'])}" srcdoc="{escape(report)}"></iframe>
</main></html>"""
        (out / f"{key}.html").write_text(page, encoding="utf-8")
        if key == story:
            (out / "index.html").write_text(page, encoding="utf-8")
    print(out / "index.html")


if __name__ == "__main__":
    build()
