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
    return h + (p ? `<p>${esc(p).replace(/\n/g, '<br>')}</p>` : '');
  }).join('');
  const store = {
    get: k => { try { return localStorage.getItem(k); } catch { return null; } },
    set: (k, v) => { try { localStorage.setItem(k, v); } catch { } }
  };

  const page = document.body.dataset.page || 'index';
  const app = document.getElementById('app');
  let S, L = {}, lang = 'de';

  function pickLang() {
    if (!S.english) return 'de';
    const saved = store.get('lang');
    if (saved === 'de' || saved === 'en') return saved;
    return /^de\b/i.test(navigator.language || 'de') ? 'de' : 'en';
  }

  function setMeta(name, content) {
    let m = document.querySelector(`meta[name="${name}"]`);
    if (!m) { m = document.createElement('meta'); m.name = name; document.head.appendChild(m); }
    m.content = content || '';
  }

  // Abschnitte der Startseite, in dieser Reihenfolge
  const SECTIONS = [
    ['about', 'about', d => d.about ? paras(d.about) : ''],
    ['news', 'news', d => list(d.news, n =>
      `<li><span class="date">${esc(n.date)}</span>${esc(n.text)}${n.url ? ' ' + link(n.url, '→') : ''}</li>`)],
    ['research', 'research', d => list(d.projects, p =>
      `<li><strong>${esc(p.title)}</strong><br>${esc(p.text)}${p.note ? ` <span class="meta">${esc(p.note)}</span>` : ''}</li>`)],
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

  function topBar() {
    return S.english ? `<div class="top"><button class="lang" id="lang" type="button" lang="${UI[lang].otherLang}">${UI[lang].other}</button></div>` : '';
  }

  function footer() {
    const sec = S.sections || {};
    const parts = [`© ${new Date().getFullYear()} ${esc(S.name)}`];
    if (sec.impressum !== false) parts.push(`<a href="impressum.html">${UI[lang].impressum}</a>`);
    if (sec.privacy !== false) parts.push(`<a href="datenschutz.html">${UI[lang].privacy}</a>`);
    return `<footer>${parts.join(' · ')}</footer>`;
  }

  function renderHome() {
    const sec = S.sections || {};
    const built = SECTIONS.filter(([k]) => sec[k] !== false)
      .map(([k, label, fn]) => [k, label, fn(L)]).filter(x => x[2]);
    const nav = built.map(([k, label]) => `<a href="#${k}">${UI[lang][label]}</a>`).join('');
    app.innerHTML = topBar() + header() + (nav ? `<nav>${nav}</nav>` : '') +
      built.map(([k, label, html]) => `<section id="${k}"><h2>${UI[lang][label]}</h2>${html}</section>`).join('') +
      footer();
    const b = document.getElementById('show-mail');
    if (b) b.onclick = () => {
      const e = S.contact.email;
      document.getElementById('mail').innerHTML = `<a href="mailto:${esc(e)}">${esc(e)}</a>`;
    };
  }

  function renderLegal() {
    const key = page === 'impressum' ? 'impressum' : 'privacy';
    const text = page === 'impressum' ? L.impressum : L.privacy;
    app.innerHTML = topBar() + `<p class="back"><a href="index.html">${UI[lang].back}</a></p>` +
      `<article class="legal"><h1>${UI[lang][key]}</h1>${paras(text)}</article>` + footer();
  }

  function render() {
    document.documentElement.lang = lang;
    const title = page === 'index' ? S.name : `${UI[lang][page === 'impressum' ? 'impressum' : 'privacy']} – ${S.name}`;
    document.title = title;
    setMeta('description', L.description);
    page === 'index' ? renderHome() : renderLegal();
    const b = document.getElementById('lang');
    if (b) b.onclick = () => { lang = UI[lang].otherLang; store.set('lang', lang); load(); };
  }

  function load() {
    const get = n => fetch(`content/${n}.json`, { cache: 'no-cache' }).then(r => { if (!r.ok) throw r; return r.json(); });
    (S ? Promise.resolve(S) : get('settings')).then(s => {
      S = s;
      if (!S || !lang || (lang === 'en' && !S.english)) lang = 'de';
      return get(lang === 'en' ? 'en' : 'de');
    }).then(d => { L = d || {}; render(); })
      .catch(() => { app.innerHTML = `<p>${UI[lang].error}</p>`; });
  }

  // Start: erst Einstellungen laden, dann Sprache wählen
  fetch('content/settings.json', { cache: 'no-cache' }).then(r => r.json()).then(s => {
    S = s; lang = pickLang(); load();
  }).catch(() => { app.innerHTML = `<p>${UI.de.error}</p>`; });
}
