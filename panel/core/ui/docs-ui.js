// Docs page: a topic list and a small Markdown renderer for the product's own docs.
// cfg: { el, list() -> { topics: [{ slug, title }] }, read(slug) -> markdown text }
(function () {
  const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // Text is escaped first, so only the tags added here reach the page.
  function inline(text) {
    return text.split(/(`[^`]*`)/).map((part) => {
      if (part.length > 1 && part.startsWith('`') && part.endsWith('`')) return `<code>${esc(part.slice(1, -1))}</code>`;
      return esc(part)
        .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
        .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (m, label, href) => {
          const topic = /^([a-z0-9-]+)\.md$/.exec(href);
          if (topic) return `<a href="#" data-doc="${topic[1]}">${label}</a>`;
          return /^https?:\/\//.test(href) ? `<a href="${href}" target="_blank" rel="noopener noreferrer">${label}</a>` : label;
        });
    }).join('');
  }

  const cells = (line) => line.trim().replace(/^\||\|$/g, '').split(/(?<!\\)\|/).map((c) => c.trim().replace(/\\\|/g, '|'));

  function render(markdown) {
    const lines = String(markdown).replace(/\r\n/g, '\n').split('\n');
    const out = [];
    let i = 0;
    const special = /^(#{1,3} |```|\||- |\d+\. )/;
    while (i < lines.length) {
      const line = lines[i];
      const heading = /^(#{1,3}) (.*)$/.exec(line);
      if (!line.trim()) { i++; } else if (heading) {
        out.push(`<h${heading[1].length}>${inline(heading[2])}</h${heading[1].length}>`);
        i++;
      } else if (line.startsWith('```')) {
        const code = [];
        for (i++; i < lines.length && !lines[i].startsWith('```'); i++) code.push(lines[i]);
        i++;
        out.push(`<pre><code>${esc(code.join('\n'))}</code></pre>`);
      } else if (line.startsWith('|')) {
        const rows = [];
        for (; i < lines.length && lines[i].startsWith('|'); i++) rows.push(lines[i]);
        const hasHead = rows.length > 1 && /^[\s|:-]+$/.test(rows[1]);
        const row = (r, tag) => `<tr>${cells(r).map((c) => `<${tag}>${inline(c)}</${tag}>`).join('')}</tr>`;
        const head = hasHead && cells(rows[0]).some(Boolean) ? `<thead>${row(rows[0], 'th')}</thead>` : '';
        out.push(`<div class="docs-table"><table>${head}<tbody>${rows.slice(hasHead ? 2 : 0).map((r) => row(r, 'td')).join('')}</tbody></table></div>`);
      } else if (/^(- |\d+\. )/.test(line)) {
        const ordered = /^\d/.test(line);
        const marker = ordered ? /^\d+\. / : /^- /;
        const items = [];
        for (; i < lines.length && marker.test(lines[i]); i++) items.push(`<li>${inline(lines[i].replace(marker, ''))}</li>`);
        out.push(ordered ? `<ol>${items.join('')}</ol>` : `<ul>${items.join('')}</ul>`);
      } else {
        const text = [line];
        for (i++; i < lines.length && lines[i].trim() && !special.test(lines[i]); i++) text.push(lines[i]);
        out.push(`<p>${inline(text.join(' '))}</p>`);
      }
    }
    return out.join('\n');
  }

  function mount(cfg) {
    let topics = null;
    let current = null;
    cfg.el.addEventListener('click', (e) => {
      const link = e.target.closest('[data-doc]');
      if (!link) return;
      e.preventDefault();
      open(link.dataset.doc);
    });
    async function open(slug) {
      current = slug;
      cfg.el.querySelectorAll('.docs-nav [data-doc]').forEach((a) => a.classList.toggle('active', a.dataset.doc === slug));
      const body = cfg.el.querySelector('.docs-body');
      try {
        const text = await cfg.read(slug);
        if (current === slug) body.innerHTML = render(text);
      } catch (_) { body.textContent = 'Could not load this page.'; }
    }
    async function load() {
      if (topics) return;
      try { topics = (await cfg.list()).topics; } catch (_) { cfg.el.textContent = 'Could not load the docs.'; return; }
      cfg.el.innerHTML = `<div class="docs-layout" data-no-i18n><nav class="docs-nav">${topics.map((x) => `<a href="#" data-doc="${esc(x.slug)}">${esc(x.title)}</a>`).join('')}</nav><article class="card docs-body"></article></div>`;
      if (topics.length) open(topics[0].slug);
    }
    return { load };
  }

  const api = { mount, render };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else window.MeowDocs = api;
})();
