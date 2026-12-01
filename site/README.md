# Website maintenance

The GitHub repository is the maintained source. `_site/` is generated, ignored output. GitHub Actions builds and deploys it when `main` changes; do not edit generated pages.

| Content | Maintained source |
| --- | --- |
| Home and Get started page layouts | `site/templates/` |
| Install and discovery prompts | Root `README.md` (parsed by `site/build.mjs`) |
| 5-app Solo Consultant Retainer comparison & verification | `examples/consultant-retainer/` (rendered to `/sample/retainer/` by `site/build.mjs`, raw files preserved byte-for-byte) |
| Rendered subpages (`when-to-use/`, `skill/`, `credits/`, `license/`) | `docs/when-to-use.md`, `llm-council/SKILL.md`, `llm-council/references/*.md`, `docs/attribution.md`, `LICENSE` |
| Styles and interactions | `site/assets/` |

Build and check locally (zero npm packages required):

```sh
python3 scripts/package-release.py
node site/build.mjs
python3 scripts/check-site.py
python3 -m http.server 8765 --bind 127.0.0.1 --directory _site
```

Pull requests automatically run `.github/workflows/ci.yml` (`package-release.py` + `site/build.mjs` + `scripts/check-site.py`), verifying matching version markers, `0` broken links or anchors, `0` unexpected `<del>` tags, `h1=1`, canonical homepage `og:url`, and `0` paired single tildes in Markdown. Before merging visual changes, also confirm clean desktop (1280px) and mobile (390px, `0` px horizontal overflow) rendering in a real browser.
