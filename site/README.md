# Website maintenance

The GitHub repository is the maintained source. `_site/` is generated, ignored output. GitHub Actions builds and deploys it when `main` changes; do not edit generated pages.

| Content | Maintained source |
| --- | --- |
| Home, Get started, and Sample page layouts | `site/templates/` |
| Install and discovery prompts | Root `README.md` (parsed by `site/build.mjs`) |
| Complete sample decision brief & embedded Claude answers | `examples/commercial-laundry/` (rendered to HTML by `site/build.mjs`) |
| Historical reports & verification notes | `examples/commercial-laundry/`, preserved byte-for-byte |
| Rendered subpages (`when-to-use/`, `skill/`, `credits/`, `license/`) | `docs/when-to-use.md`, `llm-council/SKILL.md`, `llm-council/references/*.md`, `docs/attribution.md`, `LICENSE` |
| Styles and interactions | `site/assets/` |

Build locally with Node.js (zero npm packages required):

```sh
node site/build.mjs
python3 -m http.server 8765 --bind 127.0.0.1 --directory _site
```

Before opening a pull request, verify:
1. `0` broken internal links or anchors across `_site/`.
2. `0` unexpected `<del>` tags in generated HTML.
3. Canonical homepage `og:url` ends with `/` (not `/index.html`).
4. Clean desktop (1280px) and mobile (390px, `0` px horizontal overflow) rendering in a real browser.
