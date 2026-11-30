#!/usr/bin/env python3
"""Build deterministic release bundle ZIP and SHA256SUMS into dist/."""

from __future__ import annotations

import hashlib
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


def parse_frontmatter(skill_md: Path) -> tuple[str, str]:
    text = skill_md.read_text(encoding="utf-8")
    match = re.match(r"^---\s*\n(.*?)\n---\s*\n", text, re.S)
    if not match:
        raise ValueError(f"Missing YAML frontmatter in {skill_md}")
    fm = match.group(1)
    name_m = re.search(r"^name:\s*(.+?)\s*$", fm, re.M)
    ver_m = re.search(r"^\s+version:\s*(.+?)\s*$", fm, re.M)
    if not name_m:
        raise ValueError(f"Missing frontmatter name in {skill_md}")
    if not ver_m:
        raise ValueError(f"Missing metadata.version in {skill_md}")
    return (
        name_m.group(1).strip().strip('"').strip("'"),
        ver_m.group(1).strip().strip('"').strip("'"),
    )


def verify_role_versions(expected_version: str) -> None:
    role_files: list[Path] = []
    for harness_dir in HARNESS_DIRS:
        role_files.extend(iter_files(ROOT / harness_dir))
    if len(role_files) != 21:
        raise ValueError(f"Expected 21 role files, found {len(role_files)}")
    marker = f"portable-llm-council-version: {expected_version}"
    for rf in role_files:
        if marker not in rf.read_text(encoding="utf-8"):
            raise ValueError(f"Missing version marker {marker!r} in {rf}")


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


def build_bundle_zip() -> Path:
    skill_dir = ROOT / "llm-council"
    skill_name, skill_version = parse_frontmatter(skill_dir / "SKILL.md")
    if skill_name != skill_dir.name:
        raise ValueError(f"Frontmatter name {skill_name!r} != folder name {skill_dir.name!r}")
    verify_role_versions(skill_version)

    out_path = DIST / "portable-llm-council-bundle.zip"
    entries: list[tuple[Path, str]] = []
    for f in iter_files(skill_dir):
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
    # Remove legacy standalone skill ZIP if present so only the full bundle ships.
    legacy = DIST / "llm-council.zip"
    if legacy.exists():
        legacy.unlink()

    bundle_zip = build_bundle_zip()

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

    line = f"{sha256_file(bundle_zip)}  {bundle_zip.name}"
    sums_path = DIST / "SHA256SUMS"
    sums_path.write_text(line + "\n", encoding="utf-8")

    print(f"Built deterministic release package in {DIST}:")
    print(" ", line)
    return 0


if __name__ == "__main__":
    sys.exit(main())
