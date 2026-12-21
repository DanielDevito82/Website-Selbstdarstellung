/*
  Baut die Seiten aus den Dateien im Ordner content/ zusammen.
  Normalerweise musst du hier nichts ändern: Inhalte pflegst du in der Admin-Konsole.
*/
{
  const UI = {
    de: {
      about: 'Über mich', news: 'Aktuelles', research: 'Forschung', publications: 'Publikationen',
      talks: 'Vorträge', profiles: 'Profile', contact: 'Kontakt', email: 'E-Mail', office: 'Büro',
      showEmail: 'E-Mail-Adresse anzeigen', impressum: 'Impressum', privacy: 'Datenschutz',
      back: '← Zur Startseite', other: 'English', otherLang: 'en', photo: 'Porträt von ',
      fullList: 'Vollständige Liste', error: 'Inhalte konnten nicht geladen werden.'
    },
    en: {
      about: 'About', news: 'News', research: 'Research', publications: 'Publications',
      talks: 'Talks', profiles: 'Profiles', contact: 'Contact', email: 'Email', office: 'Office',
      showEmail: 'Show email address', impressum: 'Legal notice', privacy: 'Privacy',
      back: '← Back to home', other: 'Deutsch', otherLang: 'de', photo: 'Portrait of ',
      fullList: 'Full list', error: 'Content could not be loaded.'
    }
  };

  const PROFILES = [
    ['orcid', 'ORCID'], ['scholar', 'Google Scholar'], ['researchgate', 'ResearchGate'],
    ['institute', null], ['github', 'GitHub'], ['linkedin', 'LinkedIn']
  ];

  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const okUrl = u => /^(https?:\/\/|\/|images\/|[\w.-]+\.(html?|pdf)$)/i.test(u || '');
  const link = (url, text) => okUrl(url) ? `<a href="${esc(url)}">${esc(text)}</a>` : esc(text);
  const on = x => x && x.show !== false;
  const paras = t => (t || '').split(/\n\s*\n/).filter(p => p.trim()).map(p => {
    p = p.trim();
    let h = '';
    if (p.startsWith('## ')) {
      const i = p.indexOf('\n');
      h = `<h3>${esc((i < 0 ? p : p.slice(0, i)).slice(3))}</h3>`;
      p = i < 0 ? '' : p.slice(i + 1).trim();
    }
    return h + (p ? `<p>${autolink(esc(p)).replace(/\n/g, '<br>')}</p>` : '');
  }).join('');
  // Macht aus nackten Adressen im Text klickbare Links (Text ist bereits escaped)
  const autolink = t => t.replace(/\b(https?:\/\/[^\s<]+[^\s<.,;:!?)\]'"])|\b(www\.[^\s<]+[^\s<.,;:!?)\]'"])|\b([\w.+-]+@[\w-]+(\.[\w-]+)+)/g,
    (m, url, www, mail) => url ? `<a href="${url}">${url}</a>` : www ? `<a href="https://${www}">${www}</a>` : `<a href="mailto:${mail}">${mail}</a>`);

  // Formatierter Text aus dem Editor der Admin-Konsole: nur sichere Elemente bleiben erhalten
  const ALLOWED = new Set(['P', 'BR', 'STRONG', 'B', 'EM', 'I', 'U', 'S', 'DEL', 'A', 'UL', 'OL', 'LI', 'H1', 'H2', 'H3', 'H4', 'BLOCKQUOTE', 'SMALL', 'SUB', 'SUP', 'CODE', 'HR', 'TABLE', 'THEAD', 'TBODY', 'TR', 'TH', 'TD']);
  function clean(html) {
    const t = document.createElement('template');
    t.innerHTML = html;
    (function walk(node) {
      for (const el of [...node.childNodes]) {
        if (el.nodeType === 3) {
          if (!el.parentElement || el.parentElement.closest('a')) continue;
          const linked = autolink(esc(el.textContent));
          if (linked !== esc(el.textContent)) { const s = document.createElement('template'); s.innerHTML = linked; el.replaceWith(s.content); }
          continue;
        }
        if (el.nodeType !== 1) { el.remove(); continue; }
        if (!ALLOWED.has(el.tagName)) {
          if (['SCRIPT', 'STYLE', 'IFRAME', 'OBJECT', 'EMBED'].includes(el.tagName)) el.remove();
          else { walk(el); el.replaceWith(...el.childNodes); }
          continue;
        }
        const href = el.getAttribute('href');
        for (const a of [...el.attributes]) el.removeAttribute(a.name);
        if (el.tagName === 'A' && href && /^(https?:|mailto:|tel:|\/|#|[\w.-]+\.(html?|pdf)$|images\/)/i.test(href.trim())) el.setAttribute('href', href.trim());
        walk(el);
      }
    })(t.content);
    const d = document.createElement('div');
    d.appendChild(t.content);
    return d.innerHTML;
  }
  const rich = t => {
    t = (t || '').trim();
    if (!t) return '';
    return `<div class="rt">${/<\/?[a-z][^>]*>/i.test(t) ? clean(t) : paras(t)}</div>`;
  };

  // Links zu anderen Websites öffnen in einem neuen Tab
  function externalLinks() {
    for (const a of app.querySelectorAll('a[href]')) {
      let u; try { u = new URL(a.getAttribute('href'), location.href); } catch { continue; }
      if (/^https?:$/.test(u.protocol) && u.host !== location.host) { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
    }
  }

  const store = {
    get: k => { try { return localStorage.getItem(k); } catch { return null; } },
    set: (k, v) => { try { localStorage.setItem(k, v); } catch { } }
  };

  const page = document.body.dataset.page || 'index';
  const app = document.getElementById('app');
  let S, L = {}, lang = 'en';

  function setMeta(name, content) {
    let m = document.querySelector(`meta[name="${name}"]`);
    if (!m) { m = document.createElement('meta'); m.name = name; document.head.appendChild(m); }
    m.content = content || '';
  }

  // Abschnitte der Startseite, in dieser Reihenfolge
  const SECTIONS = [
    ['about', 'about', d => rich(d.about)],
    ['news', 'news', d => list(d.news, n =>
      `<li><span class="date">${esc(n.date)}</span>${rich(n.text)}${n.url ? ' ' + link(n.url, '→') : ''}</li>`)],
    ['research', 'research', d => list(d.projects, p =>
      `<li><strong>${esc(p.title)}</strong>${rich(p.text)}${p.note ? ` <span class="meta">${esc(p.note)}</span>` : ''}</li>`)],
    ['publications', 'publications', () => list(S.publications, p =>
      `<li>${esc(p.authors)}${p.year ? ` (${esc(p.year)})` : ''}. ${link(p.url, p.title)}.` +
      `${p.journal ? ` <em>${esc(p.journal)}</em>` : ''}${p.details ? `, ${esc(p.details)}` : ''}${p.journal || p.details ? '.' : ''}</li>`)
      + fullList()],
    ['talks', 'talks', () => list(S.talks, t =>
      `<li>${lang === 'en' ? '“' : '„'}${esc(t.title)}“${t.place ? ` – ${esc(t.place)}` : ''}${t.date ? ` <span class="meta">· ${esc(t.date)}</span>` : ''}</li>`)],
    ['profiles', 'profiles', () => {
      const p = S.profiles || {};
      const items = PROFILES.filter(([k]) => okUrl(p[k])).map(([k, label]) =>
        `<li>${link(p[k], label || p.institute_name || 'Institut')}</li>`);
      return items.length ? `<ul class="list">${items.join('')}</ul>` : '';
    }],
    ['contact', 'contact', d => {
      const c = S.contact || {};
      const rows = [];
      if (c.email) rows.push(`${UI[lang].email}: <span id="mail"><button class="link" id="show-mail" type="button">${UI[lang].showEmail}</button></span>`);
      const addr = d.address || c.address;
      if (addr) rows.push(`${UI[lang].office}: ${esc(addr).replace(/\n/g, '<br>')}`);
      return rows.length ? `<p>${rows.join('<br>')}</p>` : '';
    }]
  ];

  function list(items, fn) {
    items = (items || []).filter(on);
    return items.length ? `<ul class="list">${items.map(fn).join('')}</ul>` : '';
  }

  function fullList() {
    const p = S.profiles || {};
    if (!S.sections?.profiles) return '';
    const l = [['scholar', 'Google Scholar'], ['orcid', 'ORCID']].filter(([k]) => okUrl(p[k]));
    return l.length ? `<p class="meta">${UI[lang].fullList}: ${l.map(([k, t]) => link(p[k], t)).join(' · ')}</p>` : '';
  }

  function header() {
    const photo = okUrl(S.photo) || /^[\w./-]+\.(jpe?g|png|webp|gif)$/i.test(S.photo || '') ? S.photo : '';
    const img = photo
      ? `<img class="foto" src="${esc(photo)}" alt="${esc(UI[lang].photo + S.name)}">`
      : `<div class="foto platzhalter" role="img" aria-label="Foto"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="38" r="18"/><path d="M12 100c2-22 18-34 38-34s36 12 38 34z"/></svg></div>`;
    return `<header>${img}<div><h1>${esc(S.name)}</h1><p>${esc(L.position)}</p></div></header>`;
  }

  function footer() {
    const sec = S.sections || {};
    const parts = [`© ${new Date().getFullYear()} ${esc(S.name)}`];
    if (sec.impressum !== false) parts.push(`<a href="impressum.html">${UI[lang].impressum}</a>`);
    if (sec.privacy !== false) parts.push(`<a href="datenschutz.html">${UI[lang].privacy}</a>`);
    return `<footer>${parts.join(' · ')}</footer>`;
  }

  // Aus einer Überschrift eine Sprungmarke machen, z. B. "Lehre & Betreuung" -> "lehre-betreuung"
  const slug = t => String(t || '').toLowerCase()
    .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
    .normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

  function renderHome() {
    const sec = S.sections || {};
    // Fest eingebaute Bereiche: [id, Überschrift, HTML]
    const fixed = SECTIONS.filter(([k]) => sec[k] !== false)
      .map(([k, label, fn]) => [k, UI[lang][label], fn(L)]).filter(x => x[2]);
    // Eigene Bereiche aus der Admin-Konsole, an der gewählten Stelle einsortiert
    const used = new Set(SECTIONS.map(x => x[0]).concat(['app', 'mail', 'show-mail', 'lang', 'foto']));
    const custom = (L.custom || []).filter(c => on(c) && (c.title || '').trim()).map(c => {
      let id = slug(c.title) || 'bereich', n = 2;
      while (used.has(id)) id = `${slug(c.title) || 'bereich'}-${n++}`;
      used.add(id);
      return { id, title: c.title.trim(), html: rich(c.content), pos: c.position || 'talks' };
    });
    const order = SECTIONS.map(x => x[0]);
    const after = key => custom.filter(c => c.pos === key).map(c => [c.id, c.title, c.html]);
    const built = [...after('start')];
    for (const key of order) {
      built.push(...fixed.filter(f => f[0] === key));
      built.push(...after(key));
    }
    built.push(...custom.filter(c => c.pos !== 'start' && !order.includes(c.pos)).map(c => [c.id, c.title, c.html]));

    const nav = built.map(([id, title]) => `<a href="#${esc(id)}">${esc(title)}</a>`).join('');
    app.innerHTML = header() + (nav ? `<nav>${nav}</nav>` : '') +
      built.map(([id, title, html]) => `<section id="${esc(id)}"><h2>${esc(title)}</h2>${html}</section>`).join('') +
      footer();
    if (location.hash) document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView();
    const b = document.getElementById('show-mail');
    if (b) b.onclick = () => {
      const e = S.contact.email;
      document.getElementById('mail').innerHTML = `<a href="mailto:${esc(e)}">${esc(e)}</a>`;
    };
  }

  function renderLegal() {
    const key = page === 'impressum' ? 'impressum' : 'privacy';
    const text = page === 'impressum' ? L.impressum : L.privacy;
    app.innerHTML = `<p class="back"><a href="index.html">${UI[lang].back}</a></p>` +
      `<article class="legal"><h1>${UI[lang][key]}</h1>${rich(text)}</article>` + footer();
  }

  function render() {
    document.documentElement.lang = lang;
    const title = page === 'index' ? S.name : `${UI[lang][page === 'impressum' ? 'impressum' : 'privacy']} – ${S.name}`;
    document.title = title;
    setMeta('description', L.description);
    page === 'index' ? renderHome() : renderLegal();
    externalLinks();
  }

  // Design aus der Admin-Konsole (Bereich „Design“) als CSS-Variablen anwenden
  const FONTS = {
    'serif': 'Georgia, "Times New Roman", serif',
    'serif-modern': 'Charter, "Bitstream Charter", "Sitka Text", Cambria, Georgia, serif',
    'sans': 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
    'sans-classic': '"Helvetica Neue", Helvetica, Arial, sans-serif',
    'humanist': 'Seravek, "Gill Sans Nova", Ubuntu, Calibri, "DejaVu Sans", sans-serif',
    'mono': 'ui-monospace, "Cascadia Code", Menlo, Consolas, monospace'
  };
  const color = c => /^(#[0-9a-f]{3,8}|[a-z]{3,20}|(rgb|hsl)a?\([\d\s.,%\/]+\))$/i.test((c || '').trim()) ? c.trim() : '';
  const num = (v, min, max) => { v = parseFloat(v); return isFinite(v) && v >= min && v <= max ? v : null; };
  // Farbschemata: [Text, Nebentext, Hintergrund, Links, Linien] für hell und dunkel
  const THEMES = {
    classic:  { light: ['#1a1a1a', '#666666', '#fdfdfb', '#1f4e8c', '#e3e3e0'], dark: ['#e8e8e6', '#a0a09c', '#161616', '#8fb4ff', '#333333'] },
    white:    { light: ['#111111', '#555555', '#ffffff', '#0b57d0', '#e5e5e5'], dark: ['#f2f2f2', '#a3a3a3', '#0d0d0d', '#7cacf8', '#2e2e2e'] },
    sand:     { light: ['#2b2420', '#7a6a5e', '#f6f1e7', '#8a4b16', '#e3d8c6'], dark: ['#efe6da', '#b3a493', '#1c1814', '#e0a46c', '#3a322a'] },
    sage:     { light: ['#1f2a24', '#5e6e64', '#f3f6f2', '#2f6b4f', '#d8e2da'], dark: ['#e3ece6', '#9fb2a6', '#121915', '#7cc4a0', '#2a352e'] },
    navy:     { light: ['#102a43', '#52667a', '#f4f7fb', '#1d4ed8', '#d9e2ec'], dark: ['#e6edf5', '#9fb3c8', '#0b1727', '#7fb2ff', '#22344a'] },
    bordeaux: { light: ['#2a1a1d', '#6e5a5e', '#fbf8f7', '#8b1e3f', '#eadfe0'], dark: ['#f1e6e8', '#b8a2a7', '#1a1012', '#f08aa5', '#3a2a2d'] },
    graphite: { light: ['#1e2326', '#5f6b73', '#f5f6f7', '#0f766e', '#dde1e4'], dark: ['#e7ebee', '#9aa6ae', '#121618', '#5eead4', '#2b3236'] }
  };
  // Akzentfarben für Links: [hell, dunkel]
  const ACCENTS = {
    blue: ['#1f4e8c', '#8fb4ff'], navy: ['#1e3a8a', '#93b4ff'], petrol: ['#0f766e', '#5eead4'],
    green: ['#2f6b4f', '#7cc4a0'], bordeaux: ['#8b1e3f', '#f08aa5'], red: ['#b42318', '#ff8a80'],
    orange: ['#c2410c', '#fdba74'], violet: ['#6d28d9', '#c4b5fd'], brown: ['#7c4a1e', '#e0a46c'],
    graphite: ['#333333', '#d4d4d4']
  };
  const KEYS = ['text', 'muted', 'bg', 'link', 'line'];

  function applyDesign(D) {
    if (!D) return;
    const t = THEMES[D.theme] || THEMES.classic;
    const pal = (mode, i) => {
      const c = {};
      KEYS.forEach((k, n) => c[k] = t[mode][n]);
      if (ACCENTS[D.accent]) c.link = ACCENTS[D.accent][i];
      const own = D.custom_colors?.[mode] || {};
      KEYS.forEach(k => { if (color(own[k])) c[k] = color(own[k]); });
      return KEYS.map(k => `--${k}:${c[k]};`).join('');
    };
    const light = pal('light', 0), dark = D.dark_mode === false ? light : pal('dark', 1);
    const v = [];
    if (FONTS[D.font_body]) v.push(`--font-body:${FONTS[D.font_body]}`);
    if (FONTS[D.font_ui]) v.push(`--font-ui:${FONTS[D.font_ui]}`);
    const size = num(D.font_size, 12, 28); if (size) v.push(`--size:${size / 16}rem`);
    const width = num(D.width, 480, 1400); if (width) v.push(`--width:${width}px`);
    const photo = num(D.photo_size, 48, 320); if (photo) v.push(`--photo:${photo}px`);
    const shape = { round: '50%', rounded: '16px', square: '0' }[D.photo_shape]; if (shape) v.push(`--photo-radius:${shape}`);
    if (D.headings_uppercase === false) v.push('--h2-transform:none', '--h2-spacing:0');
    let css = `:root{${light}${v.join(';')}}` +
      `@media (prefers-color-scheme: dark){:root:not([data-theme=light]){${dark}}}` +
      `:root[data-theme=dark]{${dark}}` +
      (D.dark_mode === false ? ':root{color-scheme:light}' : '') +
      (typeof D.custom_css === 'string' ? '\n' + D.custom_css : '');
    let el = document.getElementById('design');
    if (!el) { el = document.createElement('style'); el.id = 'design'; document.head.appendChild(el); }
    el.textContent = css;
  }

  // Start: Einstellungen und Texte laden, dann Seite aufbauen
  const get = n => fetch(`content/${n}.json`, { cache: 'no-cache' }).then(r => { if (!r.ok) throw r; return r.json(); });
  Promise.all([get('settings'), get('en')]).then(([s, d]) => {
    S = s || {}; L = d || {};
    applyDesign(S.design);
    render();
  }).catch(() => { app.innerHTML = `<p>${UI.en.error}</p>`; });
}
