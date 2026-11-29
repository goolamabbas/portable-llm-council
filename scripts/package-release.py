#!/usr/bin/env python3
"""Build deterministic release ZIP archives and SHA256SUMS into dist/."""

from __future__ import annotations

import hashlib
import os
import re
import sys
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DIST = ROOT / "dist"
FIXED_ZIP_TIME = (2026, 1, 1, 0, 0, 0)

HARNESS_DIRS = [
    "claude-llm-council",
    "codex-llm-council",
    "commandcode-llm-council",
    "cursor-llm-council",
    "droid-llm-council",
    "grok-llm-council",
    "opencode-llm-council",
]


def parse_frontmatter_name(skill_md: Path) -> str:
    text = skill_md.read_text(encoding="utf-8")
    match = re.match(r"^---\s*\n(.*?)\n---\s*\n", text, re.S)
    if not match:
        raise ValueError(f"Missing YAML frontmatter in {skill_md}")
    for line in match.group(1).splitlines():
        m = re.match(r"^name:\s*(.+?)\s*$", line)
        if m:
            return m.group(1).strip().strip('"').strip("'")
    raise ValueError(f"Missing frontmatter name in {skill_md}")


def iter_files(base: Path) -> list[Path]:
    files: list[Path] = []
    for path in sorted(base.rglob("*")):
        if path.is_symlink():
            raise ValueError(f"Refusing to package symlink: {path}")
        if path.is_file():
            if path.name == ".DS_Store" or "__pycache__" in path.parts:
                continue
            files.append(path)
    return files


def add_file(zf: zipfile.ZipFile, src: Path, arcname: str) -> None:
    if arcname.startswith("/") or ".." in Path(arcname).parts:
        raise ValueError(f"Unsafe archive path: {arcname}")
    info = zipfile.ZipInfo(filename=arcname, date_time=FIXED_ZIP_TIME)
    info.compress_type = zipfile.ZIP_DEFLATED
    info.create_system = 3  # Unix
    info.external_attr = 0o644 << 16
    zf.writestr(info, src.read_bytes(), compress_type=zipfile.ZIP_DEFLATED, compresslevel=9)


def build_skill_zip() -> Path:
    skill_dir = ROOT / "llm-council"
    skill_name = parse_frontmatter_name(skill_dir / "SKILL.md")
    if skill_name != skill_dir.name:
        raise ValueError(f"Frontmatter name {skill_name!r} != folder name {skill_dir.name!r}")

    out_path = DIST / "llm-council.zip"
    entries: list[tuple[Path, str]] = []
    for f in iter_files(skill_dir):
        rel = f.relative_to(ROOT).as_posix()
        entries.append((f, rel))
    entries.append((ROOT / "LICENSE", "llm-council/LICENSE"))
    entries.sort(key=lambda item: item[1])

    with zipfile.ZipFile(out_path, "w") as zf:
        for src, arcname in entries:
            add_file(zf, src, arcname)
    return out_path


def build_bundle_zip() -> Path:
    out_path = DIST / "portable-llm-council-bundle.zip"
    entries: list[tuple[Path, str]] = []
    for f in iter_files(ROOT / "llm-council"):
        entries.append((f, f"portable-llm-council/{f.relative_to(ROOT).as_posix()}"))
    for harness_dir in HARNESS_DIRS:
        for f in iter_files(ROOT / harness_dir):
            entries.append((f, f"portable-llm-council/{f.relative_to(ROOT).as_posix()}"))
    for root_file in ("LICENSE", "install.md", "README.md"):
        p = ROOT / root_file
        if p.is_file():
            entries.append((p, f"portable-llm-council/{root_file}"))
    entries.sort(key=lambda item: item[1])

    with zipfile.ZipFile(out_path, "w") as zf:
        for src, arcname in entries:
            add_file(zf, src, arcname)
    return out_path


def sha256_file(path: Path) -> str:
    h = hashlib.sha256()
    h.update(path.read_bytes())
    return h.hexdigest()


def verify_zip(path: Path, expected_top: str, required_members: list[str]) -> None:
    with zipfile.ZipFile(path, "r") as zf:
        names = zf.namelist()
        if not names:
            raise ValueError(f"Empty archive: {path}")
        for name in names:
            if name.startswith("/") or ".." in Path(name).parts:
                raise ValueError(f"Unsafe entry in {path}: {name}")
            if not name.startswith(expected_top + "/"):
                raise ValueError(f"Entry outside top-level {expected_top}/ in {path}: {name}")
        for req in required_members:
            if req not in names:
                raise ValueError(f"Missing required entry {req} in {path}")
        if zf.testzip() is not None:
            raise ValueError(f"Corrupt ZIP archive: {path}")


def main() -> int:
    DIST.mkdir(parents=True, exist_ok=True)
    skill_zip = build_skill_zip()
    bundle_zip = build_bundle_zip()

    verify_zip(
        skill_zip,
        "llm-council",
        ["llm-council/SKILL.md", "llm-council/LICENSE", "llm-council/references/subagents.md"],
    )
    verify_zip(
        bundle_zip,
        "portable-llm-council",
        [
            "portable-llm-council/llm-council/SKILL.md",
            "portable-llm-council/LICENSE",
            "portable-llm-council/install.md",
            "portable-llm-council/claude-llm-council/claude-subagents/council-advisor.md",
            "portable-llm-council/codex-llm-council/codex-subagents/council_advisor.toml",
            "portable-llm-council/droid-llm-council/droid-subagents/council-advisor.md",
            "portable-llm-council/opencode-llm-council/opencode-subagents/council-advisor.md",
            "portable-llm-council/cursor-llm-council/cursor-subagents/council-advisor.md",
            "portable-llm-council/commandcode-llm-council/commandcode-subagents/council-advisor.md",
            "portable-llm-council/grok-llm-council/grok-subagents/council-advisor.md",
        ],
    )

    lines = [
        f"{sha256_file(skill_zip)}  {skill_zip.name}",
        f"{sha256_file(bundle_zip)}  {bundle_zip.name}",
    ]
    sums_path = DIST / "SHA256SUMS"
    sums_path.write_text("\n".join(lines) + "\n", encoding="utf-8")

    print(f"Built deterministic release packages in {DIST}:")
    for line in lines:
        print(" ", line)
    return 0


if __name__ == "__main__":
    sys.exit(main())
