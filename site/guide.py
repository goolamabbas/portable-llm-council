"""Render the Living Guide using the same screened reader files as the local preview."""
from html import escape, unescape
import json
from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parents[1]
TEMPLATES = ROOT / "site/templates"
sys.path.insert(0, str(ROOT / "examples/bakery"))
from preview import load, read, require


def prompt(text, label="Copy prompt"):
    return (f'<div class="prompt"><div class="copytext">{escape(text)}</div>'
            f'<button class="copy">{label}</button></div>')


def record(title, body):
    body = re.sub(r"^#{1,4} (.+)$", r"**\1**", body, flags=re.M)
    body = re.sub(r"\*\*(.+?)\*\*", r"<b>\1</b>", escape(body.strip()))
    return (f'<details><summary>{escape(title)}</summary>'
            f'<div class="raw" tabindex="0">{body}</div></details>')


def archive(transcript, turns):
    def section(start, end):
        return transcript.split(start, 1)[1].split(end, 1)[0]

    rows = [record("The first answer", turns[1]), record("The follow-up answer", turns[3]),
            record("The brief all five advisers received",
                   section("## Checked decision brief", "## Canonical mapping"))]
    for n in (1, 2):
        text = section(f"## Round {n}", f"## Round {n+1}")
        for title, body in re.findall(r"### ([^\n]+)\n(.*?)(?=\n### |\Z)", text, re.S):
            if not title.startswith("Reviewer presentation"):
                rows.append(record(title.split(" (")[0], body))
    verdict = section("### Where the Council Agrees", "## Coordinator verification")
    rows.append(record("Chair · full verdict", "### Where the Council Agrees" + verdict))
    rows.append(record("Run notes · deviations", transcript.split("## Deviations from method")[1]))
    require(len(rows) == 15, "Incomplete story archive")
    return "".join(rows)


def render():
    question, story, records = load()
    conversation = json.loads(read("conversation.json"))
    turns = conversation["turns"]
    turns[0] = turns[0].replace("{{QUESTION}}", question)
    request = conversation["councilRequest"].replace("{{QUESTION}}", question)
    require(len(turns) == 4 and question in turns[0] and question in request, "Check the conversation")
    councils = []
    for key in sorted(records, key=lambda k: k != story):
        meta, transcript, report, notes = records[key]
        item = {k: meta[k] for k in ("id", "app", "model", "featured", "note", "details")}
        councils.append(dict(item, tr=transcript, html=report, verification=notes.strip()))
    setup = (ROOT / "_site/get-started/index.html").read_text(encoding="utf-8")

    def pre(key):
        return unescape(re.search(f'<pre id="{key}">(.*?)</pre>', setup, re.S)[1])

    def inline(value):
        return json.dumps(value, ensure_ascii=True).replace("<", r"\u003c")

    js = (TEMPLATES / "guide.js").read_text(encoding="utf-8")
    js = js.replace("@@TURNS", inline(turns)).replace("@@RUNS", inline(councils))
    values = dict(
        STYLE=(TEMPLATES / "guide.css").read_text(encoding="utf-8"), JS=js,
        ASK=prompt(turns[2], "Copy the follow-up"),
        INPUTS=record("First message", turns[0]) + record("Follow-up", turns[2])
               + record("Council request", request),
        RECORDS=archive(records[story][1], turns),
        INSTALL=prompt(pre("install"), "Copy install prompt"),
        CHECK=prompt(pre("check"), "Copy check prompt"),
        TRIAL=prompt("Use the llm-council skill to evaluate this fictional decision.\n\n"
                     + question, "Copy practice request"),
        DECISION=prompt(pre("decision")),
    )
    template = (TEMPLATES / "index.html").read_text(encoding="utf-8")
    return re.sub(r"@@([A-Z]+)", lambda m: values[m[1]], template)


if __name__ == "__main__":
    sys.stdout.buffer.write(render().encode("utf-8"))
