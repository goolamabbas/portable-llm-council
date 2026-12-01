import { readFileSync, copyFileSync, mkdirSync, writeFileSync, readdirSync, rmSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const output = resolve(root, '_site');
const siteBase = 'https://goolamabbas.github.io/portable-llm-council';

const read = path => readFileSync(resolve(root, path), 'utf8');
const escapeHtml = text =>
  text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');

const write = (path, text) => {
  const target = resolve(output, path);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, text);
};

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[`*_[\]()]/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');
}

function extLink(href, label) {
  return `<a href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer">${label} <span aria-hidden="true">↗</span><span class="sr-only">(opens in a new tab)</span></a>`;
}

function formatInline(raw, linkTransform) {
  const tokens = [];
  const stash = html => {
    const idx = tokens.length;
    tokens.push(html);
    return `\u0000T${idx}\u0000`;
  };

  let text = escapeHtml(raw);

  // Inline code first so markdown syntax inside code stays literal.
  text = text.replace(/`([^`]+)`/g, (_, code) => stash(`<code>${code}</code>`));

  // Links [label](url)
  text = text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, href) => {
    const unescapedHref = href.replaceAll('&amp;', '&');
    const resolved = linkTransform ? linkTransform(unescapedHref) : unescapedHref;
    const inner = formatInline(label.replaceAll('&amp;', '&').replaceAll('&lt;', '<').replaceAll('&gt;', '>').replaceAll('&quot;', '"'), null);
    if (/^https?:\/\//.test(resolved)) {
      return stash(extLink(resolved, inner));
    }
    return stash(`<a href="${escapeHtml(resolved)}">${inner}</a>`);
  });

  // Bold (allowing nested single-asterisk italics inside bold) and italic (never single-tilde strikethrough).
  text = text.replace(/\*\*((?:(?!\*\*).)+?)\*\*/g, (_, inner) => {
    const formatted = inner.replace(/(^|[^*])\*([^\s*](?:[^*]*[^\s*])?)\*(?!\*)/g, '$1<em>$2</em>');
    return `<strong>${formatted}</strong>`;
  });
  text = text.replace(/(^|[^*])\*([^\s*](?:[^*]*[^\s*])?)\*(?!\*)/g, '$1<em>$2</em>');

  return text.replace(/\u0000T(\d+)\u0000/g, (_, i) => tokens[Number(i)]);
}

function renderMarkdown(markdown, { linkTransform = null, copyableTextBlocks = false, idPrefix = 'md', minHeadingLevel = 1 } = {}) {
  // Strip YAML frontmatter if present.
  const stripped = markdown.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n*/, '');
  const lines = stripped.replace(/\r\n/g, '\n').split('\n');
  const out = [];
  const usedIds = new Map();
  let codeCounter = 0;

  const uniqueId = text => {
    const base = slugify(text) || 'section';
    const count = usedIds.get(base) || 0;
    usedIds.set(base, count + 1);
    return count === 0 ? base : `${base}-${count}`;
  };

  let i = 0;
  while (i < lines.length) {
    const line = lines[i];

    if (/^\s*$/.test(line)) {
      i += 1;
      continue;
    }

    // Fenced code blocks (3 or 4 backticks)
    const fence = line.match(/^(`{3,4})(.*)$/);
    if (fence) {
      const marker = fence[1];
      const lang = fence[2].trim().toLowerCase();
      const body = [];
      i += 1;
      while (i < lines.length && !lines[i].startsWith(marker)) {
        body.push(lines[i]);
        i += 1;
      }
      if (i < lines.length) i += 1;
      const codeText = body.join('\n');
      if (copyableTextBlocks && (lang === 'text' || lang === 'bash' || lang === 'sh')) {
        codeCounter += 1;
        const cid = `${idPrefix}-code-${codeCounter}`;
        const btnLabel = lang === 'text' ? 'Copy prompt' : 'Copy command';
        out.push(
          `<div class="codebox"><div class="codebox-bar"><button type="button" class="copy" data-copy="${cid}">${btnLabel}</button><span class="copy-status" role="status" aria-live="polite"></span></div><pre id="${cid}">${escapeHtml(codeText)}</pre></div>`
        );
      } else {
        out.push(`<pre><code>${escapeHtml(codeText)}</code></pre>`);
      }
      continue;
    }

    // Headings
    const heading = line.match(/^(#{1,4})\s+(.+?)\s*$/);
    if (heading) {
      const level = Math.min(4, heading[1].length + (minHeadingLevel - 1));
      const text = heading[2];
      const id = uniqueId(text);
      out.push(`<h${level} id="${id}">${formatInline(text, linkTransform)}</h${level}>`);
      i += 1;
      continue;
    }

    // Horizontal rule
    if (/^---+$/.test(line.trim())) {
      out.push('<hr>');
      i += 1;
      continue;
    }

    // Markdown table
    if (line.includes('|') && i + 1 < lines.length && /^\s*\|?[\s:-]+\|[\s|:-]*$/.test(lines[i + 1])) {
      const splitRow = row =>
        row
          .trim()
          .replace(/^\|/, '')
          .replace(/\|$/, '')
          .split('|')
          .map(cell => cell.trim());
      const headers = splitRow(line);
      i += 2;
      const rows = [];
      while (i < lines.length && lines[i].includes('|') && !/^\s*$/.test(lines[i])) {
        rows.push(splitRow(lines[i]));
        i += 1;
      }
      const headHtml = headers.map(h => `<th>${formatInline(h, linkTransform)}</th>`).join('');
      const plainHeaders = headers.map(h => h.replace(/[`*_[\]()]/g, '').trim());
      const bodyHtml = rows
        .map(
          r =>
            `<tr>${r
              .map((cell, idx) => `<td data-label="${escapeHtml(plainHeaders[idx] || '')}">${formatInline(cell, linkTransform)}</td>`)
              .join('')}</tr>`
        )
        .join('');
      const stackClass = headers.length >= 3 ? ' stack-mobile' : '';
      out.push(
        `<div class="table-scroll${stackClass}" role="region" tabindex="0"><table><thead><tr>${headHtml}</tr></thead><tbody>${bodyHtml}</tbody></table></div>`
      );
      continue;
    }

    // Blockquote
    if (line.startsWith('>')) {
      const quoteLines = [];
      while (i < lines.length && lines[i].startsWith('>')) {
        quoteLines.push(lines[i].replace(/^>\s?/, ''));
        i += 1;
      }
      out.push(`<blockquote>${formatInline(quoteLines.join(' '), linkTransform)}</blockquote>`);
      continue;
    }

    // Unordered list
    if (/^\s*[-*]\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^\s*[-*]\s+/, ''));
        i += 1;
      }
      out.push(`<ul>${items.map(item => `<li>${formatInline(item, linkTransform)}</li>`).join('')}</ul>`);
      continue;
    }

    // Ordered list (preserving numbering across blank lines and nesting indented sub-bullets)
    if (/^\s*\d+\.\s+/.test(line)) {
      const startNum = Number(line.match(/^\s*(\d+)\./)[1]);
      const items = [];
      while (i < lines.length) {
        if (/^\s*\d+\.\s+/.test(lines[i])) {
          const text = lines[i].replace(/^\s*\d+\.\s+/, '');
          const subBullets = [];
          i += 1;
          while (i < lines.length) {
            if (/^\s{2,}[-*]\s+/.test(lines[i])) {
              subBullets.push(lines[i].replace(/^\s+[-*]\s+/, ''));
              i += 1;
              continue;
            }
            if (/^\s*$/.test(lines[i])) {
              let look = i + 1;
              while (look < lines.length && /^\s*$/.test(lines[look])) look += 1;
              if (look < lines.length && /^\s{2,}[-*]\s+/.test(lines[look])) {
                i = look;
                continue;
              }
              break;
            }
            break;
          }
          items.push({ text, subBullets });
          let look = i;
          while (look < lines.length && /^\s*$/.test(lines[look])) look += 1;
          if (look < lines.length && /^\s*\d+\.\s+/.test(lines[look])) {
            i = look;
            continue;
          }
          break;
        }
        break;
      }
      const olAttr = startNum !== 1 ? ` start="${startNum}"` : '';
      const liHtml = items
        .map(({ text, subBullets }) => {
          const nested = subBullets.length
            ? `<ul>${subBullets.map(sb => `<li>${formatInline(sb, linkTransform)}</li>`).join('')}</ul>`
            : '';
          return `<li>${formatInline(text, linkTransform)}${nested}</li>`;
        })
        .join('');
      out.push(`<ol${olAttr}>${liHtml}</ol>`);
      continue;
    }

    // Paragraph
    const para = [];
    while (
      i < lines.length &&
      !/^\s*$/.test(lines[i]) &&
      !/^(#{1,4})\s+/.test(lines[i]) &&
      !/^(`{3,4})/.test(lines[i]) &&
      !/^\s*[-*]\s+/.test(lines[i]) &&
      !/^\s*\d+\.\s+/.test(lines[i]) &&
      !lines[i].startsWith('>') &&
      !(lines[i].includes('|') && i + 1 < lines.length && /^\s*\|?[\s:-]+\|[\s|:-]*$/.test(lines[i + 1]))
    ) {
      para.push(lines[i].trim());
      i += 1;
    }
    out.push(`<p>${formatInline(para.join(' '), linkTransform)}</p>`);
  }

  return out.join('\n');
}

function pageChrome({ title, description, canonicalPath, depth = 1, activeNav = '', breadcrumbHref, breadcrumbLabel, eyebrow, heading, lead = '', bodyHtml }) {
  const prefix = depth === 0 ? './' : '../'.repeat(depth);
  const canonical = `${siteBase}${canonicalPath}`;
  const navItems = [
    { key: 'how', href: `${prefix}#how-it-works`, label: 'How it works' },
    { key: 'sample', href: `${prefix}sample/retainer/`, label: 'Example' },
    { key: 'when', href: `${prefix}when-to-use/`, label: 'When to use' },
    { key: 'start', href: `${prefix}get-started/`, label: 'Get started' },
  ];
  const navHtml = navItems
    .map(item => `<a${item.key === activeNav ? ' aria-current="page"' : ''} href="${item.href}">${item.label}</a>`)
    .join('');

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <meta name="description" content="${escapeHtml(description)}">
  <title>${escapeHtml(title)} · Portable LLM Council</title>
  <link rel="stylesheet" href="${prefix}assets/style.css">
  <script src="${prefix}assets/site.js" defer></script>
  <link rel="canonical" href="${canonical}">
  <link rel="icon" href="${prefix}assets/favicon.svg" type="image/svg+xml">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${escapeHtml(title)} · Portable LLM Council">
  <meta property="og:description" content="${escapeHtml(description)}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="${siteBase}/assets/social-card-v2.png">
  <meta property="og:image:type" content="image/png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="Portable LLM Council: ask five AI advisors instead of one, and make them check each other blind. One model, five lenses, blind peer review, one verdict. Tested across 5 AI apps.">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:image" content="${siteBase}/assets/social-card-v2.png">
</head>
<body>
  <a class="skip" href="#main">Skip to content</a>
  <header>
    <div class="wrap">
      <a class="brand" href="${prefix}"><span class="mark" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span>Portable LLM Council</a>
      <nav aria-label="Main navigation">${navHtml}</nav>
    </div>
  </header>
  <main id="main">
    <div class="wrap reading">
      <section class="subhero">
        <p class="breadcrumb"><a href="${breadcrumbHref}">← ${escapeHtml(breadcrumbLabel)}</a></p>
        <div class="eyebrow">${escapeHtml(eyebrow)}</div>
        <h1>${escapeHtml(heading)}</h1>
        ${lead ? `<p class="lead">${escapeHtml(lead)}</p>` : ''}
      </section>
      <section class="section rendered-md">
        ${bodyHtml}
      </section>
    </div>
  </main>
  <footer>
    <div class="wrap">
      <div>
        <p>Adapted from ${extLink('https://x.com/itsolelehmann/status/2038661433626333649', 'Ole Lehmann’s council workflow')}, which draws on ${extLink('https://github.com/karpathy/llm-council', 'Andrej Karpathy’s LLM Council')}.</p>
        <p>By Yusuf Goolamabbas · <a href="${prefix}license/">MIT License</a> for the author’s contributions.</p>
      </div>
      <div class="footerlinks">
        <a href="${prefix}skill/">Skill &amp; roles</a>
        <a href="${prefix}credits/">Credits</a>
        <a href="${prefix}license/">License</a>
        ${extLink('https://github.com/goolamabbas/portable-llm-council/releases', 'Releases')}
        ${extLink('https://github.com/goolamabbas/portable-llm-council', 'GitHub')}
      </div>
    </div>
  </footer>
</body>
</html>
`;
}

// Clean output dir
rmSync(output, { recursive: true, force: true });
mkdirSync(output, { recursive: true });

const readme = read('README.md');
const skillMd = read('llm-council/SKILL.md');

// Extract skill version from SKILL.md metadata.version
const versionMatch = skillMd.match(/^---\r?\n[\s\S]*?^\s+version:\s*["']?([^"'\r\n]+)["']?\s*$/m);
if (!versionMatch) throw new Error('Missing metadata.version in llm-council/SKILL.md');
const skillVersion = versionMatch[1].trim();

// Ensure deterministic bundle checksum is present and read it
const sumsPath = resolve(root, 'dist/SHA256SUMS');
if (!existsSync(sumsPath)) {
  execFileSync('python3', [resolve(root, 'scripts/package-release.py')], { stdio: 'inherit' });
}
const sumsText = readFileSync(sumsPath, 'utf8');
const bundleHashMatch = sumsText.match(/^([0-9a-f]{64})\s+portable-llm-council-bundle\.zip$/m);
if (!bundleHashMatch) throw new Error('Missing portable-llm-council-bundle.zip entry in dist/SHA256SUMS');
const bundleSha256 = bundleHashMatch[1];

function promptStarting(prefix) {
  const blocks = [...readme.matchAll(/```text\n([\s\S]*?)\n```/g)].map(match => match[1]);
  const found = blocks.filter(block => block.startsWith(prefix));
  if (found.length !== 1) throw new Error('Expected one README prompt: ' + prefix);
  return found[0];
}

const replacements = {
  SKILL_VERSION: escapeHtml(skillVersion),
  BUNDLE_SHA256: escapeHtml(bundleSha256),
  INSTALL_PROMPT: escapeHtml(promptStarting(`Read https://raw.githubusercontent.com/goolamabbas/portable-llm-council/v${skillVersion}/install.md`)),
  DISCOVERY_PROMPT: escapeHtml(promptStarting('Check whether you discover the llm-council skill')),
};

for (const path of ['index.html', 'get-started/index.html']) {
  const html = read('site/templates/' + path).replace(/\{\{([A-Z_0-9]+)\}\}/g, (_, token) => {
    if (!(token in replacements)) throw new Error('Unknown template token: ' + token);
    return replacements[token];
  });
  if (/\{\{[A-Z_0-9]+\}\}/.test(html)) throw new Error('Unresolved template in ' + path);
  write(path, html);
}

// Rendered subpages inside site chrome
write(
  'when-to-use/index.html',
  pageChrome({
    title: 'When to use the council',
    description: 'Decide when a decision warrants a five-advisor blind council, a single AI reply, or a small experiment, with copyable example prompts.',
    canonicalPath: '/when-to-use/',
    depth: 1,
    activeNav: 'when',
    breadcrumbHref: '../',
    breadcrumbLabel: 'Back to overview',
    eyebrow: 'Decision guide',
    heading: 'When to use the council',
    lead: 'How to pick between a full council, a quick single chat, and a small real-world test, plus copyable decision prompts.',
    bodyHtml: renderMarkdown(read('docs/when-to-use.md').replace(/^#\s+.*\n+/, ''), {
      copyableTextBlocks: true,
      idPrefix: 'when',
    }),
  })
);

const refLinkTransform = href => {
  const m = href.match(/^(?:references\/)?([a-z0-9-]+)\.md(#.*)?$/);
  if (m) return `${m[1]}.html${m[2] || ''}`;
  return href;
};

const adapterList = [
  ['subagents', 'Shared assignments & dispatch templates', 'references/subagents.md'],
  ['claude-code', 'Claude Code', 'references/claude-code.md'],
  ['factory-droid', 'Droid (Factory)', 'references/factory-droid.md'],
  ['opencode', 'OpenCode 2.x', 'references/opencode.md'],
  ['commandcode', 'Command Code', 'references/commandcode.md'],
  ['codex', 'Codex & ChatGPT Desktop', 'references/codex.md'],
];

const skillCards = `<div class="agent-links">${adapterList
  .map(([slug, label]) => `<a href="${slug}.html">${escapeHtml(label)} →</a>`)
  .join('')}</div>`;

write(
  'skill/index.html',
  pageChrome({
    title: 'Skill & roles',
    description: 'Read the llm-council SKILL.md instructions, shared subagent assignments, and per-app execution notes.',
    canonicalPath: '/skill/',
    depth: 1,
    activeNav: '',
    breadcrumbHref: '../',
    breadcrumbLabel: 'Back to overview',
    eyebrow: 'Source methodology',
    heading: 'The llm-council skill & roles',
    lead: 'One shared Agent Skill (SKILL.md) defines the council method, paired with three required native role files (advisor, reviewer, chair) across five supported apps (tool restrictions vary by app). If any role is missing, your assistant stops and tells you what to install instead of quietly downgrading.',
    bodyHtml:
      `<p>Inspect the exact skill instructions below or open the shared assignment contract and per-app execution notes:</p>${skillCards}` +
      renderMarkdown(read('llm-council/SKILL.md').replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n*/, '').replace(/^#\s+.*\n+/, ''), {
        linkTransform: refLinkTransform,
        idPrefix: 'skill',
      }) +
      `<div class="actions"><a class="button" href="../get-started/">Install the council →</a><a class="button secondary" href="../sample/retainer/">See the 5-app example →</a></div>`,
  })
);

for (const [slug, label, relPath] of adapterList) {
  const md = read('llm-council/' + relPath).replace(/^#\s+.*\n+/, '');
  write(
    `skill/${slug}.html`,
    pageChrome({
      title: label,
      description: `${label} — execution and isolation notes for Portable LLM Council.`,
      canonicalPath: `/skill/${slug}.html`,
      depth: 1,
      activeNav: '',
      breadcrumbHref: './',
      breadcrumbLabel: 'Back to Skill & roles',
      eyebrow: slug === 'subagents' ? 'Shared contract' : 'App execution notes',
      heading: label,
      bodyHtml: renderMarkdown(md, { linkTransform: refLinkTransform, idPrefix: slug }),
    })
  );
}

write(
  'credits/index.html',
  pageChrome({
    title: 'Credits & attribution',
    description: 'Origins, methodological lineage, and source terms for Portable LLM Council.',
    canonicalPath: '/credits/',
    depth: 1,
    activeNav: '',
    breadcrumbHref: '../',
    breadcrumbLabel: 'Back to overview',
    eyebrow: 'Attribution',
    heading: 'Credits & source terms',
    bodyHtml: renderMarkdown(read('docs/attribution.md').replace(/^#\s+.*\n+/, ''), { idPrefix: 'credits' }),
  })
);

write(
  'license/index.html',
  pageChrome({
    title: 'MIT License',
    description: 'MIT License for Yusuf Goolamabbas’s contributions to Portable LLM Council.',
    canonicalPath: '/license/',
    depth: 1,
    activeNav: '',
    breadcrumbHref: '../',
    breadcrumbLabel: 'Back to overview',
    eyebrow: 'Open-source license',
    heading: 'MIT License',
    lead: 'MIT License for Yusuf Goolamabbas’s contributions. See Credits & source terms for upstream attribution.',
    bodyHtml: `<pre class="license-text">${escapeHtml(read('LICENSE'))}</pre><p><a href="../credits/">Read credits &amp; source terms →</a></p>`,
  })
);

// Copy static assets and render sample artifacts (adding a non-invasive return bar + mobile table wrapper to built report copies while leaving examples/ untouched)
mkdirSync(resolve(output, 'assets'), { recursive: true });
for (const filename of readdirSync(resolve(root, 'site/assets'))) {
  copyFileSync(resolve(root, 'site/assets', filename), resolve(output, 'assets', filename));
}

function decorateSavedReport(html, label, backHref = './', backLabel = 'Back to Retainer comparison', transcriptHref = null) {
  const faviconTag = `<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='6' fill='%23202f2a'/%3E%3Ccircle cx='16' cy='16' r='6' fill='%23e9efbb'/%3E%3C/svg%3E">`;
  const styleBlock = `${faviconTag}\n<style data-site-wrapper>
.site-return-bar{background:#202f2a;color:#f7f5ee;font:600 14px/1.4 system-ui,-apple-system,sans-serif;padding:10px 16px;display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between}
.site-return-bar a{color:#e9efbb;text-decoration:underline;text-underline-offset:3px}
.site-table-wrap{overflow-x:auto;-webkit-overflow-scrolling:touch;max-width:100%}
.site-table-wrap table{width:100%}
.site-table-wrap th,.site-table-wrap td{word-break:normal;overflow-wrap:break-word}
.site-table-wrap th{white-space:nowrap}
</style>`;
  const bar = `<div class="site-return-bar"><a href="${backHref}">← ${escapeHtml(backLabel)}</a><span>Saved HTML report (${escapeHtml(label)})</span></div>`;
  let out = html.replace(/<\/head>/i, () => `${styleBlock}\n</head>`);
  out = out.replace(/<body([^>]*)>/i, (_, attrs) => `<body${attrs}>\n${bar}`);
  out = out.replace(/<table\b/gi, () => '<div class="site-table-wrap"><table').replace(/<\/table>/gi, () => '</table></div>');
  if (transcriptHref) {
    out = out.replace(/href=(["'])council-transcript-[^"']+\.md\1/gi, (_, q) => `href=${q}${transcriptHref}${q}`);
  }
  let h1Seen = false;
  out = out.replace(/<h1(\b[^>]*)>([\s\S]*?)<\/h1>/gi, (m, attrs, inner) => {
    if (!h1Seen) {
      h1Seen = true;
      return m;
    }
    return `<h2${attrs}>${inner}</h2>`;
  });
  return out;
}

// Primary worked example: Solo Consultant Retainer (5-app x 3-tier comparison, all on v0.10.0 Lite)
const retainerDir = 'examples/consultant-retainer/';
const retainerVerification = read(retainerDir + 'verification.md');
const retainerClaudeBaseline = read(retainerDir + 'claude-code/single-prompt-baseline.md');
const retainerClaudeTwoTurn = read(retainerDir + 'claude-code/two-turn-critique.md');
const retainerClaudeTranscript = read(retainerDir + 'claude-code/council-transcript-20261201T035942Z.md');
const retainerClaudeReport = read(retainerDir + 'claude-code/council-report-20261201T035942Z.html');
const retainerDroidBaseline = read(retainerDir + 'droid/single-prompt-baseline.md');
const retainerDroidTwoTurn = read(retainerDir + 'droid/two-turn-critique.md');
const retainerDroidTranscript = read(retainerDir + 'droid/council-transcript-20261201T041447Z.md');
const retainerDroidReport = read(retainerDir + 'droid/council-report-20261201T041447Z.html');
const retainerCcBaseline = read(retainerDir + 'commandcode/single-prompt-baseline.md');
const retainerCcTwoTurn = read(retainerDir + 'commandcode/two-turn-critique.md');
const retainerCcTranscript = read(retainerDir + 'commandcode/council-transcript-20261201T054918Z.md');
const retainerCcReport = read(retainerDir + 'commandcode/council-report-20261201T054918Z.html');
const retainerBaseline = read(retainerDir + 'opencode/single-prompt-baseline.md');
const retainerTwoTurn = read(retainerDir + 'opencode/two-turn-critique.md');
const retainerTranscript = read(retainerDir + 'opencode/council-transcript-20261201T052319Z.md');
const retainerReport = read(retainerDir + 'opencode/council-report-20261201T052319Z.html');
const retainerCodexBaseline = read(retainerDir + 'codex/single-prompt-baseline.md');
const retainerCodexTwoTurn = read(retainerDir + 'codex/two-turn-critique.md');
const retainerCodexTranscript = read(retainerDir + 'codex/council-transcript-20261201T050755Z.md');
const retainerCodexReport = read(retainerDir + 'codex/council-report-20261201T050755Z.html');

const retainerSummaryHtml = `
<h2>The raw 3-sentence question</h2>
<blockquote>My biggest client just offered me $4,500/month for a 12-month retainer, which would cover all my living expenses, but they want 30 hours a week and a non-compete in fintech. Right now I make about $3,800/month across four smaller clients working about 35 hours, though it’s bumpy. Should I take the retainer or ask for $5,500/month?</blockquote>

<h2>What a finished report looks like</h2>
<figure class="report-preview" style="margin:18px 0 28px">
  <a href="commandcode-report.html">
    <img src="../../assets/report-preview.png" alt="Screenshot of the Command Code HTML council report showing the retainer question, green verdict box, and verified hourly-rate decision math cards." width="960" height="758">
  </a>
  <figcaption>
    <p class="caption">Sample output from the Command Code run (using the Step 5 model). Each app generates its own self-contained HTML layout, so layouts vary slightly across apps. <a href="commandcode-report.html">Open this full interactive report →</a></p>
  </figcaption>
</figure>

<h2>What actually happened across all five apps</h2>
<p>We tested that exact 3-sentence prompt three ways on every supported app (one test per app, 15 saved runs in total, each council using one model wearing five advisor lenses) so you can see where extra effort pays off and where a quick follow-up is enough:</p>
<ul>
  <li><strong>1 prompt (43–81 s):</strong> Three of five apps pitched a $5,500 price counter in their very first reply, before seeing the contract.</li>
  <li><strong>2-turn pushback (1.4–3.2 min):</strong> Asking the same chat to push back on its own advice fixed that mistake on every model that made it and surfaced shorter trials, fewer hours, and IP traps ($0.008 on OpenCode and $0.022 on Claude Code).</li>
  <li><strong>Full blind council (6–16 min):</strong> Combining five lenses, checked brief math, and blind review caught advisor errors on Claude Code and OpenCode, surfaced app-specific additions (for example, Claude Code’s council caught whether the offering client was already inside $3,800/month when both Claude baselines missed it; Codex’s council added explicit 11- and 9-payment floor benchmarks), flipped Command Code’s default verdict to $4,500 once risk gates pass, and produced one clear action plan.</li>
</ul>
<p class="caption"><strong>Fair caveats:</strong> One CLI test per app on a single prompt, graded by the author, with no single “right” answer (different models reached different final calls). Two of the five runs (Claude Code and Codex) needed a mid-run retry. Full-run costs were measured on OpenCode/Isoquant ($0.11 pay-as-you-go) and Claude Code ($0.28); Command Code’s logged parent session came to about $0.80 in plan credits (worker tokens are not logged locally), while Droid and Codex were unpriced subscriptions. Because a council combines five lenses, checked math, blind review, and roughly 10–14× the spend of a 2-turn chat, one example cannot separate how much each piece contributed. Full technical details and exact prompts live on the <a href="verification.html">verification record →</a>.</p>

<div class="table-scroll stack-mobile" role="region" aria-label="Five-app three-tier comparison" tabindex="0">
  <table>
    <thead>
      <tr>
        <th>App &amp; model</th>
        <th>Time &amp; measured cost</th>
        <th>Verdict shift vs. 1-turn</th>
        <th>Notable council addition (beyond that app’s 2-turn)</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td data-label="App &amp; model"><strong>Command Code</strong><br>Step 5 model ($10/mo plan)</td>
        <td data-label="Time &amp; cost">75 s / 3.2 min / <strong>11.7 min</strong> (est. ~$0.80 logged parent credits)</td>
        <td data-label="Verdict shift"><strong>Reversed default &amp; opening move</strong> ($4,500 default if terms pass)</td>
        <td data-label="Notable addition">Derived 41% counter break-even (assuming rejection reverts to $3,800), flagged unverified offer-cancellation legal risk, and modeled 45h drift ($23.08/hr)</td>
      </tr>
      <tr>
        <td data-label="App &amp; model"><strong>OpenCode 2.x</strong><br>DeepSeek v4.1 Flash (Isoquant)</td>
        <td data-label="Time &amp; cost">76 s / 2.3 min / <strong>13.4 min</strong> (<strong>$0.11</strong> pay-as-you-go)</td>
        <td data-label="Verdict shift">Same direction; added workload check before replying</td>
        <td data-label="Notable addition">Separated billed vs. 22–25h delivery time, caught three advisor errors (dominance, marginal tax, and a 40h rate cut), and checked break-even under brief assumptions</td>
      </tr>
      <tr>
        <td data-label="App &amp; model"><strong>Claude Code</strong><br>Haiku 5.5</td>
        <td data-label="Time &amp; cost">48 s / 1.4 min / <strong>5.9 min</strong> (<strong>$0.28</strong>)</td>
        <td data-label="Verdict shift">Same package; added invoice check before replying</td>
        <td data-label="Notable addition">Caught whether the offering client is already inside $3,800/mo (missed by Claude’s 1-turn &amp; 2-turn), added 25h option, and caught a $1,700 math slip</td>
      </tr>
      <tr>
        <td data-label="App &amp; model"><strong>Droid</strong><br>Gemini 4 Hydrogen (medium)</td>
        <td data-label="Time &amp; cost">43 s / 1.6 min / <strong>9.6 min</strong> (subscription, unpriced)</td>
        <td data-label="Verdict shift">Reversed opening move (get draft contract before price)</td>
        <td data-label="Notable addition">Flagged unverified worker-misclassification leverage, upfront billing protection, and 40h/week scope drift ($25.96/hr)</td>
      </tr>
      <tr>
        <td data-label="App &amp; model"><strong>Codex</strong><br>GPT-6.2 Sol (medium)</td>
        <td data-label="Time &amp; cost">81 s / 2.8 min / <strong>16.3 min</strong> (subscription, unpriced)</td>
        <td data-label="Verdict shift">Reversed opening move (get draft terms &amp; deadline first)</td>
        <td data-label="Notable addition">Added explicit paid-month floor benchmarks (11 of 12 at $4,500; 9 at $5,500) plus a $46/hr outside-work break-even</td>
      </tr>
    </tbody>
  </table>
</div>

<div class="callout" style="margin-top:20px">
  <h3>Why 2-turn pushback is often enough</h3>
  <p>Asking the same chat <em>“push back on your own advice”</em> fixed the biggest sequencing mistake on every model that made it and surfaced shorter trials, fewer hours, and IP traps in 1.4 to 3.2 minutes (costing $0.008 on OpenCode and $0.022 on Claude Code). Save the full council for hard-to-reverse choices — or grab the tested <a href="../../when-to-use/#try-a-2-minute-pushback-first">2-minute pushback prompt →</a>.</p>
</div>

<h2>Inspect each app’s verbatim files</h2>
<p>Start with Command Code’s report for the cleanest visual layout, or open any app’s interactive HTML report, full transcript, and expanded 1-turn and 2-turn answers below.</p>

<div class="run-grid">
  <article class="card">
    <span class="pill">Command Code · Step 5 model · 11.7 min · est. ~$0.80 logged parent credits</span>
    <h3>Recommended preview: flipped the default call to $4,500 once terms pass</h3>
    <p>Cleanest visual report layout (verdict box, verified math cards, agreements, clashes, and blind spots). Overturned both its own 1-turn and 2-turn recommendations to diligence-first with $4,500 as default once risk gates pass, adding a 41% counter break-even (assuming rejection reverts to $3,800) and flagging an unverified, jurisdiction-dependent offer-cancellation legal risk.</p>
    <div class="run-card-actions">
      <a href="commandcode-report.html">HTML report →</a>
      <a href="commandcode-transcript.md" download>Transcript ↓</a>
      <a href="commandcode-baseline.md" download>1-turn ↓</a>
      <a href="commandcode-two-turn.md" download>2-turn ↓</a>
    </div>
    <details id="commandcode-controls">
      <summary>Read 1-turn baseline (75 s) &amp; 2-turn critique (3.2 min)</summary>
      <h4>1-turn baseline (75.2 s)</h4>
      <div class="rendered-md">${renderMarkdown(retainerCcBaseline, { idPrefix: 'cc-baseline', minHeadingLevel: 5 })}</div>
      <h4>2-turn self-critique (+118.1 s)</h4>
      <div class="rendered-md">${renderMarkdown(retainerCcTwoTurn, { idPrefix: 'cc-twoturn', minHeadingLevel: 5 })}</div>
    </details>
  </article>

  <article class="card">
    <span class="pill">OpenCode 2.x · DeepSeek v4.1 Flash (Isoquant) · 13.4 min · $0.11</span>
    <h3>Lowest measured cost ($0.11 pay-as-you-go) &amp; three advisor error catches</h3>
    <p>Billed pay-as-you-go via Isoquant ($0.04/$0.005/$0.37 per 1M tokens, separate from OpenCode Go). Separated billed capacity from actual 22–25h delivery time, tested walk-away break-even and expense gaps under the brief’s explicit conditional assumptions, and caught three advisor errors (dominance, marginal tax, and a 40h rate cut).</p>
    <div class="run-card-actions">
      <a href="report.html">HTML report →</a>
      <a href="transcript.md" download>Transcript ↓</a>
      <a href="single-prompt-baseline.md" download>1-turn ↓</a>
      <a href="opencode-two-turn.md" download>2-turn ↓</a>
    </div>
    <details id="opencode-controls">
      <summary>Read 1-turn baseline (76 s) &amp; 2-turn critique (2.3 min · $0.008)</summary>
      <h4>1-turn baseline (75.9 s)</h4>
      <div class="rendered-md">${renderMarkdown(retainerBaseline, { idPrefix: 'oc-baseline', minHeadingLevel: 5 })}</div>
      <h4>2-turn self-critique (+60.9 s · $0.008 total)</h4>
      <div class="rendered-md">${renderMarkdown(retainerTwoTurn, { idPrefix: 'oc-twoturn', minHeadingLevel: 5 })}</div>
    </details>
  </article>

  <article class="card">
    <span class="pill">Claude Code · Haiku 5.5 · 5.9 min · $0.28</span>
    <h3>Fastest full council (under 6 minutes)</h3>
    <p>Caught whether the offering client is already counted in the $3,800 baseline (missed by both Claude Code baselines), added a 25-hour trade-off option, and unanimously caught an advisor’s $1,700 math slip. (Note: raw report layout is more transcript-style than the Command Code card layout above.)</p>
    <div class="run-card-actions">
      <a href="claude-report.html">HTML report →</a>
      <a href="claude-transcript.md" download>Transcript ↓</a>
      <a href="claude-baseline.md" download>1-turn ↓</a>
      <a href="claude-two-turn.md" download>2-turn ↓</a>
    </div>
    <details id="claude-controls">
      <summary>Read 1-turn baseline (48 s) &amp; 2-turn critique (1.4 min · $0.022)</summary>
      <h4>1-turn baseline (48.4 s · $0.011)</h4>
      <div class="rendered-md">${renderMarkdown(retainerClaudeBaseline, { idPrefix: 'cl-baseline', minHeadingLevel: 5 })}</div>
      <h4>2-turn self-critique (+38.2 s · $0.022 total)</h4>
      <div class="rendered-md">${renderMarkdown(retainerClaudeTwoTurn, { idPrefix: 'cl-twoturn', minHeadingLevel: 5 })}</div>
    </details>
  </article>

  <article class="card">
    <span class="pill">Droid · Gemini 4 Hydrogen (medium) · 9.6 min · subscription</span>
    <h3>Reversed opening move &amp; surfaced upfront billing protection</h3>
    <p>Held back price numbers until the written contract is reviewed, flagged upfront vs. Net-30/60 billing timing and an unverified, jurisdiction-dependent contractor-misclassification leverage point, and rejected an advisor’s unsupported $75+/hr rate claim.</p>
    <div class="run-card-actions">
      <a href="droid-report.html">HTML report →</a>
      <a href="droid-transcript.md" download>Transcript ↓</a>
      <a href="droid-baseline.md" download>1-turn ↓</a>
      <a href="droid-two-turn.md" download>2-turn ↓</a>
    </div>
    <details id="droid-controls">
      <summary>Read 1-turn baseline (43 s) &amp; 2-turn critique (1.6 min)</summary>
      <h4>1-turn baseline (42.5 s)</h4>
      <div class="rendered-md">${renderMarkdown(retainerDroidBaseline, { idPrefix: 'dr-baseline', minHeadingLevel: 5 })}</div>
      <h4>2-turn self-critique (+51.4 s)</h4>
      <div class="rendered-md">${renderMarkdown(retainerDroidTwoTurn, { idPrefix: 'dr-twoturn', minHeadingLevel: 5 })}</div>
    </details>
  </article>

  <article class="card">
    <span class="pill">Codex · GPT-6.2 Sol (medium) · 16.3 min · subscription</span>
    <h3>Clear early-cancellation floor benchmarks &amp; outside-work break-even</h3>
    <p>Reversed its opening move to ask for the draft terms and decision deadline before naming a price, building on its strong 2-turn critique with explicit minimum paid-month benchmarks (11 of 12 at $4,500; 9 at $5,500) and a $46/hr outside-work break-even rate.</p>
    <div class="run-card-actions">
      <a href="codex-report.html">HTML report →</a>
      <a href="codex-transcript.md" download>Transcript ↓</a>
      <a href="codex-baseline.md" download>1-turn ↓</a>
      <a href="codex-two-turn.md" download>2-turn ↓</a>
    </div>
    <details id="codex-controls">
      <summary>Read 1-turn baseline (81 s) &amp; 2-turn critique (2.8 min)</summary>
      <h4>1-turn baseline (81.0 s)</h4>
      <div class="rendered-md">${renderMarkdown(retainerCodexBaseline, { idPrefix: 'cx-baseline', minHeadingLevel: 5 })}</div>
      <h4>2-turn self-critique (+85.8 s)</h4>
      <div class="rendered-md">${renderMarkdown(retainerCodexTwoTurn, { idPrefix: 'cx-twoturn', minHeadingLevel: 5 })}</div>
    </details>
  </article>
</div>

<div class="callout">
  <h3>Want the technical audit trail, token telemetry &amp; confounds?</h3>
  <p>Inspect exact prompts (1-turn, 2-turn, council), CLI flags, deviation and self-repair logs, native token and Isoquant/Haiku/Step-5 cost accounting, confounds, and source-by-source attribution tables on the <a href="verification.html">full 5-app verification record →</a>.</p>
</div>

<div class="actions" style="margin-top:24px">
  <a class="button" href="../../get-started/">Install the council →</a>
  <a class="button secondary" href="../../when-to-use/">When to use a council →</a>
</div>
`;

write(
  'sample/retainer/index.html',
  pageChrome({
    title: 'Worked example: 1-turn vs. 2-turn vs. council across all five apps',
    description: 'Same 3-sentence retainer question tested across 1-turn, 2-turn pushback, and a full blind council on Claude Code, Droid, Command Code, OpenCode, and Codex.',
    canonicalPath: '/sample/retainer/',
    depth: 2,
    activeNav: 'sample',
    breadcrumbHref: '../../',
    breadcrumbLabel: 'Back to overview',
    eyebrow: 'Worked example · 5 apps · 5 model families',
    heading: 'One messy question, five apps, three tiers.',
    lead: 'We tested the exact same 3-sentence retainer question three ways — a single prompt, a 2-turn pushback, and a full blind council — across all five supported apps.',
    bodyHtml: retainerSummaryHtml,
  })
);

write(
  'sample/retainer/verification.html',
  pageChrome({
    title: 'Retainer verification record & 3-tier attribution audit',
    description: 'Exact 1-turn, 2-turn, and council prompts, CLI commands, token telemetry, confounds, and strict attribution for all 15 Solo Consultant Retainer runs.',
    canonicalPath: '/sample/retainer/verification.html',
    depth: 2,
    activeNav: 'sample',
    breadcrumbHref: './',
    breadcrumbLabel: 'Back to Retainer comparison',
    eyebrow: 'Forensic verification record · 5 apps · 15 runs · v0.10.0',
    heading: 'Retainer verification & 3-tier attribution audit',
    lead: 'Exact prompts, CLI flags, native token telemetry, methodological confounds, and strict attribution across all 15 verbatim runs.',
    bodyHtml:
      renderMarkdown(retainerVerification.replace(/^#\s+.*\n+/, ''), { idPrefix: 'retainer-ver', minHeadingLevel: 2 }) +
      `<div class="actions" style="margin-top:24px"><a class="button secondary" href="./">← Back to Retainer summary</a><a class="button" href="../../get-started/">Install the council →</a></div>`,
  })
);

write(
  'sample/retainer/claude-report.html',
  decorateSavedReport(retainerClaudeReport, 'Claude Code 2.1.333 · Haiku 5.5 (v0.10.0 Lite)', './', 'Back to Retainer comparison', 'claude-transcript.md')
);
write('sample/retainer/claude-transcript.md', retainerClaudeTranscript);
write('sample/retainer/claude-baseline.md', retainerClaudeBaseline);
write('sample/retainer/claude-two-turn.md', retainerClaudeTwoTurn);
write(
  'sample/retainer/droid-report.html',
  decorateSavedReport(retainerDroidReport, 'Droid 1.24.0 · Gemini 4 Hydrogen (medium · v0.10.0 Lite)', './', 'Back to Retainer comparison', 'droid-transcript.md')
);
write('sample/retainer/droid-transcript.md', retainerDroidTranscript);
write('sample/retainer/droid-baseline.md', retainerDroidBaseline);
write('sample/retainer/droid-two-turn.md', retainerDroidTwoTurn);
write(
  'sample/retainer/commandcode-report.html',
  decorateSavedReport(retainerCcReport, 'Command Code 1.93.6 · Step 5 ($10 GOAT · v0.10.0 Lite)', './', 'Back to Retainer comparison', 'commandcode-transcript.md')
);
write('sample/retainer/commandcode-transcript.md', retainerCcTranscript);
write('sample/retainer/commandcode-baseline.md', retainerCcBaseline);
write('sample/retainer/commandcode-two-turn.md', retainerCcTwoTurn);
write(
  'sample/retainer/report.html',
  decorateSavedReport(retainerReport, 'OpenCode 2.4.3 · DeepSeek v4.1 Flash (v0.10.0 Lite)', './', 'Back to Retainer comparison', 'transcript.md')
);
write('sample/retainer/transcript.md', retainerTranscript);
write('sample/retainer/single-prompt-baseline.md', retainerBaseline);
write('sample/retainer/opencode-two-turn.md', retainerTwoTurn);
write(
  'sample/retainer/codex-report.html',
  decorateSavedReport(retainerCodexReport, 'Codex 0.172.0 · GPT-6.2 Sol (medium · v0.10.0 Lite)', './', 'Back to Retainer comparison', 'codex-transcript.md')
);
write('sample/retainer/codex-transcript.md', retainerCodexTranscript);
write('sample/retainer/codex-baseline.md', retainerCodexBaseline);
write('sample/retainer/codex-two-turn.md', retainerCodexTwoTurn);

// robots.txt & sitemap.xml (canonical site pages only; raw saved reports omitted)
const canonicalPages = [
  '/',
  '/get-started/',
  '/sample/retainer/',
  '/sample/retainer/verification.html',
  '/when-to-use/',
  '/skill/',
  ...adapterList.map(([slug]) => `/skill/${slug}.html`),
  '/credits/',
  '/license/',
];
write('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${siteBase}/sitemap.xml\n`);
write(
  'sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${canonicalPages
    .map(p => `  <url><loc>${siteBase}${p}</loc></url>`)
    .join('\n')}\n</urlset>\n`
);
write('.nojekyll', '');

console.log('Built Portable LLM Council site into _site/.');
