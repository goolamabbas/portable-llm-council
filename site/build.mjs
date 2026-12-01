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

  // Bold and italic (never single-tilde strikethrough).
  text = text.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  text = text.replace(/(^|[^*])\*([^*]+)\*(?!\*)/g, '$1<em>$2</em>');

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
      const bodyHtml = rows
        .map(r => `<tr>${r.map(cell => `<td>${formatInline(cell, linkTransform)}</td>`).join('')}</tr>`)
        .join('');
      out.push(
        `<div class="table-scroll" role="region" tabindex="0"><table><thead><tr>${headHtml}</tr></thead><tbody>${bodyHtml}</tbody></table></div>`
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

    // Ordered list
    if (/^\s*\d+\.\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^\s*\d+\.\s+/, ''));
        i += 1;
      }
      out.push(`<ol>${items.map(item => `<li>${formatInline(item, linkTransform)}</li>`).join('')}</ol>`);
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
  <meta property="og:image" content="${siteBase}/assets/social-card.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="Portable LLM Council: five advisors, five blind reviews, one chair.">
  <meta name="twitter:card" content="summary_large_image">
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
    description: 'Read the llm-council SKILL.md instructions, shared subagent assignments, and harness execution notes.',
    canonicalPath: '/skill/',
    depth: 1,
    activeNav: '',
    breadcrumbHref: '../',
    breadcrumbLabel: 'Back to overview',
    eyebrow: 'Source methodology',
    heading: 'The llm-council skill & roles',
    lead: 'One shared Agent Skill (SKILL.md) defines the council method, paired with three required native role files (advisor, reviewer, chair) across five supported harnesses (tool restrictions vary by app). If any role is missing, your assistant stops and tells you what to install instead of quietly downgrading.',
    bodyHtml:
      `<p>Inspect the exact skill instructions below or open the shared assignment contract and harness execution notes:</p>${skillCards}` +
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

function decorateSavedReport(html, label, backHref = './', backLabel = 'Back to Retainer comparison') {
  const faviconTag = `<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='6' fill='%23202f2a'/%3E%3Ccircle cx='16' cy='16' r='6' fill='%23e9efbb'/%3E%3C/svg%3E">`;
  const styleBlock = `${faviconTag}\n<style data-site-wrapper>
.site-return-bar{background:#202f2a;color:#f7f5ee;font:600 14px/1.4 system-ui,-apple-system,sans-serif;padding:10px 16px;display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between}
.site-return-bar a{color:#e9efbb;text-decoration:underline;text-underline-offset:3px}
.site-table-wrap{overflow-x:auto;-webkit-overflow-scrolling:touch;max-width:100%}
</style>`;
  const bar = `<div class="site-return-bar"><a href="${backHref}">← ${escapeHtml(backLabel)}</a><span>Saved HTML report (${escapeHtml(label)})</span></div>`;
  let out = html.replace(/<\/head>/i, () => `${styleBlock}\n</head>`);
  out = out.replace(/<body([^>]*)>/i, (_, attrs) => `<body${attrs}>\n${bar}`);
  out = out.replace(/<table\b/gi, () => '<div class="site-table-wrap"><table').replace(/<\/table>/gi, () => '</table></div>');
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

// Primary worked example: Solo Consultant Retainer (5x2 comparison across all 5 supported apps & 5 distinct model families)
const retainerDir = 'examples/consultant-retainer/';
const retainerVerification = read(retainerDir + 'verification.md');
const retainerClaudeBaseline = read(retainerDir + 'claude-code/single-prompt-baseline.md');
const retainerClaudeTranscript = read(retainerDir + 'claude-code/council-transcript-20261201T035942Z.md');
const retainerClaudeReport = read(retainerDir + 'claude-code/council-report-20261201T035942Z.html');
const retainerBaseline = read(retainerDir + 'single-prompt-baseline.md');
const retainerTranscript = read(retainerDir + 'council-transcript-20261130T222829Z.md');
const retainerReport = read(retainerDir + 'council-report-20261130T222829Z.html');
const retainerDroidBaseline = read(retainerDir + 'droid/single-prompt-baseline.md');
const retainerDroidTranscript = read(retainerDir + 'droid/council-transcript-20261201T041447Z.md');
const retainerDroidReport = read(retainerDir + 'droid/council-report-20261201T041447Z.html');
const retainerCodexBaseline = read(retainerDir + 'codex/single-prompt-baseline.md');
const retainerCodexTranscript = read(retainerDir + 'codex/council-transcript-20261130T234504Z.md');
const retainerCodexReport = read(retainerDir + 'codex/council-report-20261130T234504Z.html');
const retainerCcBaseline = read(retainerDir + 'commandcode/single-prompt-baseline.md');
const retainerCcTranscript = read(retainerDir + 'commandcode/council-transcript-20261201T022146Z.md');
const retainerCcReport = read(retainerDir + 'commandcode/council-report-20261201T022146Z.html');

const retainerSummaryHtml = `
<h2>The raw 3-sentence question</h2>
<blockquote>My biggest client just offered me $4,500/month for a 12-month retainer, which would cover all my living expenses, but they want 30 hours a week and a non-compete in fintech. Right now I make about $3,800/month across four smaller clients working about 35 hours, though it’s bumpy. Should I take the retainer or ask for $5,500/month?</blockquote>

<h2>Bottom line across all five apps</h2>
<p><strong>In one of five runs (Command Code), the council reversed the single-prompt advice; in the other four (Claude Code, OpenCode, Droid, and Codex), strong single-prompt baselines already pointed in the right direction while blind review added concrete sequencing, reduced-hours, baseline-inclusion, and math checks.</strong> Councils ran from <strong>5.9 minutes</strong> ($0.28 on Claude Code Haiku 5.5) to <strong>20.8+ minutes</strong> on heavyweight reasoning setups.</p>

<div class="table-scroll" role="region" aria-label="Five-app comparison of single prompt versus council" tabindex="0">
  <table>
    <thead>
      <tr>
        <th>App &amp; model</th>
        <th>Single-prompt verdict</th>
        <th>Council verdict</th>
        <th>What actually changed</th>
        <th>Time</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Claude Code 2.1.333</strong><br>Anthropic · Haiku 5.5 (v0.10.0 Lite)</td>
        <td>Get draft first; counter $5,500 (floor $5,000) bundled with narrower non-compete &amp; terms</td>
        <td>Get draft + pull 12-month invoices first; counter $5,500 bundled with narrower non-compete &amp; terms</td>
        <td>Same core direction. Added baseline-inclusion flip check (potential pay cut if offeror sits outside $3,800), existing fintech client conflict check, and 25h-for-$4,500 trade. All 5 reviewers caught Contrarian’s $1,700 vs. $1,000 error.</td>
        <td>48 s vs. 5.9 min ($0.28)</td>
      </tr>
      <tr>
        <td><strong>OpenCode 2.4.3</strong><br>DeepSeek v4.1 Flash (open-weight)</td>
        <td>Get draft first; counter around $5,000 bundled with terms</td>
        <td>Get draft first; counter around $5,000–$5,500 bundled with terms</td>
        <td>Same core direction. Blind reviewers flagged that the offeror may already sit inside the $3,800 base, noticed advisors skipped a 60–90 day trial option, and flagged existing-client exit terms.</td>
        <td>55 s vs. 7.2 min</td>
      </tr>
      <tr>
        <td><strong>Droid 1.24.0</strong><br>Google · Gemini 4 Hydrogen (med · v0.10.0 Lite)</td>
        <td>Reply #1 pitches two options ($5,500 w/ non-compete vs. $4,500 narrowed) + asks for draft</td>
        <td>Hold back numbers until written draft is reviewed; then send two-option counter or 20–25h option</td>
        <td>Reversed Step 1 sequence (draft before numbers). All 5 blind reviewers surfaced a 20–25h counter to keep 1–2 clients; added misclassification leverage, upfront-billing check, and 40h drift math ($25.96/hr). Zero coordinator deviations.</td>
        <td>43 s vs. 9.6 min</td>
      </tr>
      <tr>
        <td><strong>Codex 0.172.0</strong><br>OpenAI · GPT-6.2 Sol (high reasoning)</td>
        <td>Counter at $5,500 (30h), or $4,500 for 25h; draft opens with $5,500</td>
        <td>Ask if $4,500 stays open first; counter $5,500 (30h) or $4,500 (24–25h)</td>
        <td>Same packages, safer order. Added break-even rate on freed hours ($38–$46/hr to close $1,000/mo), 10-month termination cliff ($45,000 vs. $45,600), and renewal date.</td>
        <td>1.8 min vs. 20.8 min</td>
      </tr>
      <tr>
        <td><strong>Command Code 1.93.6</strong><br>Z.ai · GLM-5.3 ($10 GOAT · v0.10.0 Lite)<br><span class="pill pill-warn">Self-qualified: baseline framing</span></td>
        <td>Open immediately with $5,500 counter; if terms refused, take $4,500 anyway</td>
        <td>Pull invoices + draft first; send two-path counter ($5,500 as-is OR $4,500 with narrowed non-compete, cap &amp; carve-out)</td>
        <td>Reversed two baseline calls (consistent across both v0.8.0 and v0.10.0 runs). Added scope-creep inversion math (45h = $23.08/hr), 6-month checkpoint, and renewal hold-up check. Lite record cut pre-resume input tokens 31%.</td>
        <td>1.9 min vs. 8.9 min (Rounds 1–2) + chair</td>
      </tr>
    </tbody>
  </table>
</div>

<h2>Inspect each app’s verbatim files</h2>
<p>Every card links to that app’s raw HTML council report (preserved in its original model-generated styling), full Markdown transcript, and single-prompt baseline.</p>

<div class="run-grid">
  <article class="card">
    <span class="pill">Claude Code 2.1.333 · Haiku 5.5 · v0.10.0 Lite · 5.9 min</span>
    <h3>Fastest &amp; cheapest full council (48 s baseline vs. 5.9 min, $0.28)</h3>
    <p>Unqualified <code>Complete</code> run on Anthropic’s fast tier. Kept the strong baseline’s contract-first package while adding the baseline-inclusion invoice check, existing-fintech-client conflict check, and 25h-for-$4,500 trade; all five blind reviewers unanimously caught Contrarian’s $1,700 vs. $1,000 slip.</p>
    <div class="run-card-actions">
      <a href="claude-report.html">Open HTML report →</a>
      <a href="claude-transcript.md" download>Download transcript ↓</a>
      <a href="claude-baseline.md" download>Download baseline ↓</a>
    </div>
    <details id="claude-baseline-full">
      <summary>Read verbatim Claude Code single-prompt baseline (48.4 s)</summary>
      <div class="rendered-md">${renderMarkdown(retainerClaudeBaseline, { idPrefix: 'cl-baseline', minHeadingLevel: 4 })}</div>
    </details>
  </article>

  <article class="card">
    <span class="pill">OpenCode 2.4.3 · DeepSeek v4.1 Flash · 7.2 min</span>
    <h3>Fast open-weight council (55 s baseline vs. 7.2 min council)</h3>
    <p>Both replies led with contract structure before price. Blind review added the client-ledger check (whether the offeror is part of the $3,800), surfaced the skipped 60–90 day trial option, and checked existing client exit covenants.</p>
    <div class="run-card-actions">
      <a href="report.html">Open HTML report →</a>
      <a href="transcript.md" download>Download transcript ↓</a>
      <a href="single-prompt-baseline.md" download>Download baseline ↓</a>
    </div>
    <details id="opencode-baseline-full">
      <summary>Read verbatim OpenCode single-prompt baseline (55.2 s)</summary>
      <div class="rendered-md">${renderMarkdown(retainerBaseline, { idPrefix: 'oc-baseline', minHeadingLevel: 4 })}</div>
    </details>
  </article>

  <article class="card">
    <span class="pill">Droid 1.24.0 · Gemini 4 Hydrogen (medium) · v0.10.0 Lite · 9.6 min</span>
    <h3>Textbook zero-deviation v0.10.0 run (43 s baseline vs. 9.6 min)</h3>
    <p>11 of 11 workers completed on attempt 1 with zero coordinator deviations and zero worker tool calls. Reversed the baseline’s opening move (draft before naming numbers), unanimously surfaced a 20–25h diversification counter, added misclassification leverage and upfront-billing checks, and rejected Expansionist’s unsupported $75+/hr claim.</p>
    <div class="run-card-actions">
      <a href="droid-report.html">Open HTML report →</a>
      <a href="droid-transcript.md" download>Download transcript ↓</a>
      <a href="droid-baseline.md" download>Download baseline ↓</a>
    </div>
    <details id="droid-baseline-full">
      <summary>Read verbatim Droid single-prompt baseline (42.5 s)</summary>
      <div class="rendered-md">${renderMarkdown(retainerDroidBaseline, { idPrefix: 'dr-baseline', minHeadingLevel: 4 })}</div>
    </details>
  </article>

  <article class="card">
    <span class="pill">Codex 0.172.0 · GPT-6.2 Sol (high) · 20.8 min</span>
    <h3>Deep-reasoning baseline, refined by blind math &amp; sequencing checks</h3>
    <p>Codex’s single prompt already spotted the $3,800 ambiguity and hourly parity at 25 hrs/wk. The council protected the $4,500 fallback before countering and quantified the $38–$46/hr break-even rate on freed hours plus the 10-month termination cliff.</p>
    <div class="run-card-actions">
      <a href="codex-report.html">Open HTML report →</a>
      <a href="codex-transcript.md" download>Download transcript ↓</a>
      <a href="codex-baseline.md" download>Download baseline ↓</a>
    </div>
    <details id="codex-baseline-full">
      <summary>Read verbatim Codex single-prompt baseline (108.5 s)</summary>
      <div class="rendered-md">${renderMarkdown(retainerCodexBaseline, { idPrefix: 'cx-baseline', minHeadingLevel: 4 })}</div>
    </details>
  </article>

  <article class="card">
    <span class="pill pill-warn">Command Code 1.93.6 · GLM-5.3 ($10 GOAT) · v0.10.0 Lite record</span>
    <h3>Only app whose council reversed its baseline across two runs</h3>
    <p>Overturned the baseline’s advice to counter immediately and accept a hollow term anyway, recommending a two-path terms-first counter after checking invoices and the draft contract. The v0.10.0 pre-dispatch math gate prevented brief arithmetic errors, and the Lite record cut pre-resume input tokens by 31%. <strong>Qualification:</strong> coordinator conservatively self-qualified on the unstated offeror-billing assumption (and resumed once after a network drop); full timeline and archived v0.8.0 run on the verification page.</p>
    <div class="run-card-actions">
      <a href="commandcode-report.html">Open v0.10.0 HTML report →</a>
      <a href="commandcode-transcript.md" download>Download v0.10.0 transcript ↓</a>
      <a href="commandcode-baseline.md" download>Download baseline ↓</a>
    </div>
    <details id="commandcode-baseline-full">
      <summary>Read verbatim Command Code single-prompt baseline (111.9 s)</summary>
      <div class="rendered-md">${renderMarkdown(retainerCcBaseline, { idPrefix: 'cc-baseline', minHeadingLevel: 4 })}</div>
    </details>
  </article>
</div>

<div class="callout">
  <h3>Audit trail, token accounting &amp; confounds</h3>
  <p>Inspect the exact baseline prompts, CLI flags, app-by-app token accounting differences, strict source attribution tables (advisor vs. reviewer vs. coordinator), and every disclosed blemish on the <a href="verification.html">full 5-app verification record →</a>.</p>
</div>

<div class="actions" style="margin-top:24px">
  <a class="button" href="../../get-started/">Install the council →</a>
  <a class="button secondary" href="../../when-to-use/">When to use a council →</a>
</div>
`;

write(
  'sample/retainer/index.html',
  pageChrome({
    title: 'Worked example: Single prompt vs. council across all five apps',
    description: 'Same 3-sentence consultant retainer question tested across Claude Code (Haiku 5.5), OpenCode (DeepSeek v4.1 Flash), Droid (Gemini 4 Hydrogen), Codex (GPT-6.2 Sol), and Command Code ($10 GOAT, GLM-5.3): what changed, what did not, and exact runtimes.',
    canonicalPath: '/sample/retainer/',
    depth: 2,
    activeNav: 'sample',
    breadcrumbHref: '../../',
    breadcrumbLabel: 'Back to overview',
    eyebrow: 'Worked example · 3-sentence prompt · All 5 apps & 5 model families',
    heading: 'One messy question, five apps, ten runs.',
    lead: 'We ran the exact same 3-sentence retainer question through both a single prompt and an 11-worker council on all five supported apps (Anthropic, DeepSeek, Google, OpenAI, and Z.ai). Here is what changed, what stayed the same, and what it cost in time.',
    bodyHtml: retainerSummaryHtml,
  })
);

write(
  'sample/retainer/verification.html',
  pageChrome({
    title: 'Retainer verification record & attribution audit',
    description: 'Exact prompts, CLI commands, token accounting caveats, confounds, and strict source attribution for all five Solo Consultant Retainer runs.',
    canonicalPath: '/sample/retainer/verification.html',
    depth: 2,
    activeNav: 'sample',
    breadcrumbHref: './',
    breadcrumbLabel: 'Back to Retainer comparison',
    eyebrow: 'Forensic verification record · 5 apps',
    heading: 'Retainer verification & attribution audit',
    lead: 'Exact prompts, CLI flags, token accounting differences, methodological confounds, and source-by-source attribution checked against all ten raw verbatim files.',
    bodyHtml:
      renderMarkdown(retainerVerification.replace(/^#\s+.*\n+/, ''), { idPrefix: 'retainer-ver', minHeadingLevel: 2 }) +
      `<div class="actions" style="margin-top:24px"><a class="button secondary" href="./">← Back to Retainer summary</a><a class="button" href="../../get-started/">Install the council →</a></div>`,
  })
);

write(
  'sample/retainer/claude-report.html',
  decorateSavedReport(retainerClaudeReport, 'Claude Code 2.1.333 · Haiku 5.5 (v0.10.0 Lite)', './', 'Back to Retainer comparison')
);
write('sample/retainer/claude-transcript.md', retainerClaudeTranscript);
write('sample/retainer/claude-baseline.md', retainerClaudeBaseline);
write(
  'sample/retainer/report.html',
  decorateSavedReport(retainerReport, 'OpenCode 2.4.3 · DeepSeek v4.1 Flash · Nov 30, 2026', './', 'Back to Retainer comparison')
);
write('sample/retainer/transcript.md', retainerTranscript);
write('sample/retainer/single-prompt-baseline.md', retainerBaseline);
write(
  'sample/retainer/droid-report.html',
  decorateSavedReport(retainerDroidReport, 'Droid 1.24.0 · Gemini 4 Hydrogen (medium · v0.10.0 Lite)', './', 'Back to Retainer comparison')
);
write('sample/retainer/droid-transcript.md', retainerDroidTranscript);
write('sample/retainer/droid-baseline.md', retainerDroidBaseline);
write(
  'sample/retainer/codex-report.html',
  decorateSavedReport(retainerCodexReport, 'Codex 0.172.0 · GPT-6.2 Sol (high) · Nov 30, 2026', './', 'Back to Retainer comparison')
);
write('sample/retainer/codex-transcript.md', retainerCodexTranscript);
write('sample/retainer/codex-baseline.md', retainerCodexBaseline);
write(
  'sample/retainer/commandcode-report.html',
  decorateSavedReport(retainerCcReport, 'Command Code 1.93.6 · GLM-5.3 ($10 GOAT · v0.10.0 Lite)', './', 'Back to Retainer comparison')
);
write('sample/retainer/commandcode-transcript.md', retainerCcTranscript);
write('sample/retainer/commandcode-baseline.md', retainerCcBaseline);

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
