const REPO = 'https://github.com/iamLudok/privacy_security_checklist';
const ALL_STEPS = GROUPS.flatMap(g => g.steps);
const STEP_IDS = new Set(ALL_STEPS.map(s => s.id));
const LEVELS = [1, 2, 3];
const CHECK_SVG = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5L20 7"/></svg>';

const STEP = Object.fromEntries(ALL_STEPS.map(s => [s.id, s]));
// Versión actual de un paso: se sube en data.js (v: 2, 3…) cuando cambia lo que hay que hacer.
const verOf = id => STEP[id].v || 1;

// Ignora ids de pasos que ya no existen
const loadSet = key => new Set(JSON.parse(localStorage.getItem(key) || '[]').filter(id => STEP_IDS.has(id)));
// Hechos: id → versión del paso cuando lo marcaste. Antes era una lista de ids (versión 1).
function loadDone() {
  const raw = JSON.parse(localStorage.getItem('privacyDone') || '[]');
  const entries = Array.isArray(raw) ? raw.map(id => [id, 1]) : Object.entries(raw);
  return new Map(entries.filter(([id]) => STEP_IDS.has(id)));
}
localStorage.removeItem('level'); // de cuando la web iba por niveles

const state = {
  lang: localStorage.getItem('lang') || 'es',
  done: loadDone(),
  // Pasos de servicios que la persona no usa: no cuentan para el progreso.
  skipped: loadSet('privacySkipped'),
  openTool: null,
  // Dispositivos que usa la persona; vacío = mostrar todo.
  devices: new Set(JSON.parse(localStorage.getItem('devices') || '[]')),
  // Lo que se ve (sale del #hash): 'home', 'apps' o una categoría.
  view: 'home',
  cat: null
};

const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);
const t = () => I18N[state.lang];
const L = obj => obj[state.lang];
const fill = (str, vars) => str.replace(/\{(\w+)\}/g, (_, k) => vars[k]);
const levelName = l => t().levels[l - 1];

function save() {
  localStorage.setItem('privacyDone', JSON.stringify(Object.fromEntries(state.done)));
  localStorage.setItem('privacySkipped', JSON.stringify([...state.skipped]));
}

// Tema que se ve ahora: el elegido o, si no hay, el del sistema.
function currentTheme() {
  return document.documentElement.dataset.theme
    || (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
}

// =============================================
// DISPOSITIVOS
// Un paso o una app con `platforms` solo se ve si usas alguno de ellos.
// =============================================
const DEVICES = [['android', 'Android'], ['ios', 'iPhone'], ['windows', 'Windows'], ['mac', 'Mac'], ['linux', 'Linux']];
const applies = x => !x.platforms || !state.devices.size || x.platforms.some(p => state.devices.has(p));

function renderDevices() {
  $('#devices').setAttribute('aria-label', t().devicesLabel);
  $('#devices').innerHTML = `
    <span class="devices-label">${t().devicesLabel}</span>
    <span class="devices-opts">${DEVICES.map(([id, name]) =>
      `<button class="device${state.devices.has(id) ? ' active' : ''}" data-device="${id}" aria-pressed="${state.devices.has(id)}">${name}</button>`).join('')}</span>
    <span class="devices-hint">${t().devicesHint}</span>`;
}

// Hechos sobre los pasos que cuentan (sin los «No lo uso» ni los de otros dispositivos) y minutos que faltan.
const counts = steps => {
  const active = steps.filter(s => applies(s) && !state.skipped.has(s.id));
  const n = active.filter(s => state.done.has(s.id)).length;
  const min = active.filter(s => !state.done.has(s.id)).reduce((a, s) => a + s.min, 0);
  return { n, total: active.length, min };
};
const ratio = ({ n, total }) => (total ? `${(n / total) * 100}%` : '100%');
const countText = ({ n, total }) => (total ? `${n}/${total}` : '–');
const statusText = c => `${fill(t().progress, c)} · ${c.n === c.total ? t().allDone : fill(t().remaining, c)}`;
const currentGroup = () => GROUPS.find(g => g.id === state.cat);
const stepsAt = (g, l) => g.steps.filter(s => s.level === l && applies(s));
const levelsOf = g => LEVELS.filter(l => stepsAt(g, l).length);

// =============================================
// RENDER
// =============================================
function renderLabels() {
  document.documentElement.lang = state.lang;
  const g = currentGroup();
  document.title = g ? `${L(g.title)} · Privacy & Security Checklist` : state.view === 'apps' ? `${t().toolsTitle} · Privacy & Security Checklist` : t().docTitle;
  $('#pageTitle span').textContent = t().title;
  $('#pageSub').textContent = t().subtitle;
  $$('[data-back]').forEach(a => a.textContent = `← ${t().back}`);
  $('#resetBtn').textContent = t().reset;
  $('#syncBtn').textContent = t().syncCopy;
  $('#checkedText').textContent = t().checked + ' ';
  $('#reportLink').textContent = t().report;
  $('#reportLink').href = `${REPO}/issues/new?labels=outdated`;
  $('#footerText').textContent = t().footer;
  $('#themeBtn').setAttribute('aria-label', currentTheme() === 'light' ? t().themeDark : t().themeLight);
  $$('.lang[data-lang]').forEach(b => b.classList.toggle('active', b.dataset.lang === state.lang));
}

// Portada: progreso total y una tarjeta por categoría, con una barrita por nivel.
function renderHome() {
  const all = counts(ALL_STEPS);
  renderDevices();
  $('#summaryTitle').textContent = t().summary;
  $('#status').textContent = statusText(all);
  $('#summaryLevels').innerHTML = radarSvg() + `<div class="rings">${LEVELS.map(ringHtml).join('')}</div>`;
  $('#cats').setAttribute('aria-label', t().catsLabel);
  $('#cats').innerHTML = GROUPS.map(g => {
    const c = counts(g.steps);
    const bars = levelsOf(g).map(l => {
      const lc = counts(stepsAt(g, l));
      return `<span class="cat-level" title="${levelName(l)}: ${countText(lc)}"><i style="width:${ratio(lc)}"></i></span>`;
    }).join('');
    return `
    <a class="cat${c.total && c.n === c.total ? ' complete' : ''}" href="#${g.id}">
      <span class="cat-head">
        <span class="cat-name">${L(g.title)}</span>
        <span class="cat-count">${countText(c)}</span>
      </span>
      <span class="cat-desc">${L(g.desc)}</span>
      ${changedText(g.steps)}
      <span class="cat-levels" aria-hidden="true">${bars}</span>
    </a>`;
  }).join('') + `
    <a class="cat cat-apps" href="#apps">
      <span class="cat-head"><span class="cat-name">${t().toolsTitle}</span><span class="cat-count">→</span></span>
    </a>`;
}

// «2 pasos han cambiado» en la tarjeta de la categoría, si hay alguno.
function changedText(steps) {
  const n = steps.filter(s => isChanged(s.id)).length;
  return n ? `<span class="cat-changed">${n === 1 ? t().changedOne : fill(t().changedMany, { n })}</span>` : '';
}

// Anillo de un nivel: porcentaje dentro, nombre y n/total al lado.
function ringHtml(l) {
  const c = counts(ALL_STEPS.filter(s => s.level === l));
  const p = c.total ? c.n / c.total : 1;
  const r = 26, len = 2 * Math.PI * r;
  return `
  <div class="ring" role="group" aria-label="${levelName(l)}: ${fill(t().progress, c)}">
    <svg width="64" height="64" viewBox="0 0 64 64" aria-hidden="true">
      <circle cx="32" cy="32" r="${r}" class="ring-track"/>
      ${c.n ? `<circle cx="32" cy="32" r="${r}" class="ring-fill" stroke-dasharray="${len * p} ${len}" transform="rotate(-90 32 32)"/>` : ''}
      <text x="32" y="36.5" text-anchor="middle">${Math.round(p * 100)}%</text>
    </svg>
    <span><span class="ring-name">${levelName(l)}</span><span class="ring-sub">${countText(c)}</span></span>
  </div>`;
}

// Araña: una punta por categoría, a más hecho, más lejos del centro. Cada nombre lleva a su categoría.
function radarSvg() {
  const N = GROUPS.length, R = 100, cx = 190, cy = 140;
  const pt = (i, v) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / N;
    return [cx + Math.cos(a) * R * v, cy + Math.sin(a) * R * v];
  };
  const poly = v => GROUPS.map((g, i) => pt(i, v(i)).map(n => n.toFixed(1)).join(',')).join(' ');
  const vals = GROUPS.map(g => { const c = counts(g.steps); return c.total ? c.n / c.total : 1; });
  const shown = i => Math.max(vals[i], 0.04);
  const grid = [0.25, 0.5, 0.75, 1].map(k => `<polygon points="${poly(() => k)}" class="radar-grid"/>`).join('');
  const spokes = GROUPS.map((g, i) => { const [x, y] = pt(i, 1); return `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" class="radar-grid"/>`; }).join('');
  const labels = GROUPS.map((g, i) => {
    const [x, y] = pt(i, 1.2);
    const anchor = Math.abs(x - cx) < 8 ? 'middle' : x < cx ? 'end' : 'start';
    return `<a href="#${g.id}"><text x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}" text-anchor="${anchor}" class="radar-label">${L(g.short)}</text></a>`;
  }).join('');
  // Sin punto donde no hay nada hecho: si no, se amontonan en el centro.
  const dots = GROUPS.map((g, i) => {
    if (!vals[i]) return '';
    const [x, y] = pt(i, shown(i));
    return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4" class="radar-dot"><title>${L(g.title)}: ${countText(counts(g.steps))}</title></circle>`;
  }).join('');
  return `<svg class="radar" viewBox="0 0 380 280" role="img" aria-label="${t().summary}">${grid}${spokes}${vals.some(Boolean) ? `<polygon points="${poly(shown)}" class="radar-area"/>` : ''}${dots}${labels}</svg>`;
}

// Icono del paso; si tiene varios enlaces (uno por servicio), un icono por cada uno.
const iconImg = name => `<img class="step-icon" src="icons/${name}.png" alt="" width="22" height="22" onerror="this.remove()">`;
// Cada logo una vez: Mac e iPhone comparten el de Apple.
const stepIcons = s => s.links ? `<span class="step-icons">${[...new Set(s.links.map(k => k.icon))].map(iconImg).join('')}</span>` : s.url ? iconImg(s.icon || s.id) : '';

// Hecho, pero el paso ha cambiado desde entonces (menú movido, enlace nuevo…).
const isChanged = id => state.done.has(id) && state.done.get(id) < verOf(id);

function stepHtml(s) {
  const done = state.done.has(s.id);
  const changed = isChanged(s.id);
  const skipped = state.skipped.has(s.id);
  const open = state.openTool === s.id;
  const cls = done ? ` done${changed ? ' changed' : ''}` : skipped ? ' skipped' : '';
  return `
  <li class="step${cls}${open ? ' tool-open' : ''}" id="step-${s.id}">
    <button class="check" data-id="${s.id}" role="checkbox" aria-checked="${done}" aria-label="${t().markDone}: ${s.title[state.lang]}">${CHECK_SVG}</button>
    <div class="step-body">
      <div class="step-title">${stepIcons(s)}${s.title[state.lang]}<span class="step-min">${s.min} min</span></div>
      ${changed ? `<span class="changed-tag">${t().changed}</span>` : ''}
      <p class="step-how">${s.how[state.lang]}</p>
      <div class="step-actions">
        ${s.tool ? `<button class="tool-toggle" data-id="${s.id}" aria-expanded="${open}">${open ? t().toolClose : t().toolOpen}</button>` : ''}
        ${changed ? `<button class="reviewed" data-id="${s.id}">${t().reviewed}</button>` : ''}
        ${done ? '' : `<button class="skip" data-id="${s.id}">${skipped ? t().unskip : t().skip}</button>`}
      </div>
    </div>
    ${s.links
      ? `<span class="go-group">${s.links.map(k => `<a class="go" href="${k.url}" target="_blank" rel="noopener noreferrer">${k.name}</a>`).join('')}</span>`
      : s.url ? `<a class="go" href="${s.url}" target="_blank" rel="noopener noreferrer">${t().open}</a>` : ''}
    ${open ? toolHtml() : ''}
  </li>`;
}

// Una categoría: su progreso y los pasos repartidos en los tres niveles.
function renderCategory() {
  const g = currentGroup();
  $('#catTitle').textContent = L(g.title);
  $('#catIntro').textContent = L(g.intro || g.desc);
  $('#checklist').innerHTML = levelsOf(g).map(l => `
    <section class="group" data-level="${l}">
      <h2><span class="level-tag">${levelName(l)}</span><span class="level-count"></span></h2>
      <ol class="steps">${stepsAt(g, l).map(stepHtml).join('')}</ol>
    </section>`).join('');
  $$('#checklist .tool').forEach(updateToolOutput);

  const i = GROUPS.indexOf(g);
  const prev = GROUPS[i - 1], next = GROUPS[i + 1];
  $('#pager').innerHTML =
    (prev ? `<a class="pager-link" href="#${prev.id}"><small>← ${t().prev}</small>${L(prev.title)}</a>` : '<span></span>') +
    (next ? `<a class="pager-link next" href="#${next.id}"><small>${t().next} →</small>${L(next.title)}</a>` : '');
}

// Apps que recomiendo: un bloque por tema y, dentro, una fila por uso.
function renderTools() {
  $('#toolsTitle').textContent = t().toolsTitle;
  // Solo las apps de tus dispositivos; filas y bloques vacíos fuera.
  const sections = TOOLS
    .map(sec => ({ ...sec, rows: sec.rows.map(r => ({ ...r, items: r.items.filter(applies) })).filter(r => r.items.length) }))
    .filter(sec => sec.rows.length);
  $('#toolList').innerHTML = sections.map(sec => `
    <section class="tool-sec">
      <h2>${L(sec.title)}</h2>
      ${sec.desc ? `<p class="tool-sec-desc">${L(sec.desc)}</p>` : ''}
      <div class="tool-rows">${sec.rows.map(row => `
        <div class="tool-row">
          <span class="tool-label">${L(row.label)}</span>
          <ul class="tool-items">${row.items.map(i => `
            <li><a class="tool-item" href="${i.url}" target="_blank" rel="noopener noreferrer">
              <img class="step-icon" src="icons/${i.icon || i.id}.png" alt="" width="22" height="22" onerror="this.remove()">
              <span><span class="tool-name">${i.name}${i.self ? `<span class="tool-self">${t().selfHosted}</span>` : ''}</span><span class="tool-desc">${L(i.desc)}</span></span>
            </a></li>`).join('')}
          </ul>
        </div>`).join('')}
      </div>
    </section>`).join('');
}

// Lo que cambia al marcar un paso: barras y contadores, sin repintar la lista.
function renderProgress() {
  $('#resetBtn').hidden = $('#syncBtn').hidden = state.done.size === 0 && state.skipped.size === 0;
  const g = currentGroup();
  if (!g) return renderHome();
  const c = counts(g.steps);
  $('#catFill').style.width = ratio(c);
  $('#catStatus').textContent = statusText(c);
  $$('#checklist .group').forEach(sec => {
    sec.querySelector('.level-count').textContent = countText(counts(stepsAt(g, Number(sec.dataset.level))));
  });
}

function render() {
  renderLabels();
  $('#home').hidden = state.view !== 'home';
  $('#category').hidden = state.view !== 'cat';
  $('#tools').hidden = state.view !== 'apps';
  if (state.view === 'cat') renderCategory();
  if (state.view === 'apps') renderTools();
  renderProgress();
}

// =============================================
// PROGRESO EN UN ENLACE
// Va detrás del #, que el navegador nunca manda a ningún servidor (ni a GitHub).
// Formato: #sync=hechos~no-los-uso, con los ids separados por puntos (id:2 si se hizo en la versión 2 del paso).
// =============================================
const SYNC = '#sync=';

function syncLink() {
  const done = [...state.done].map(([id, v]) => (v > 1 ? `${id}:${v}` : id)).join('.');
  return `${location.origin}${location.pathname}${SYNC}${done}~${[...state.skipped].join('.')}`;
}

function importSync() {
  const [d = '', k = ''] = decodeURIComponent(location.hash.slice(SYNC.length)).split('~');
  const ids = str => str.split('.').filter(id => STEP_IDS.has(id));
  // Cada hecho es «id» o «id:versión»
  const done = d.split('.').map(x => x.split(':')).filter(([id]) => STEP_IDS.has(id)).map(([id, v]) => [id, Number(v) || 1]);
  if (confirm(fill(t().syncConfirm, { n: done.length }))) {
    state.done = new Map(done);
    state.skipped = new Set(ids(k).filter(id => !state.done.has(id)));
    save();
  }
  // Fuera de la barra de direcciones, para que no se quede en el historial ni se comparta sin querer.
  history.replaceState(null, '', location.pathname + location.search);
}

// La categoría va en el #hash: así funcionan el botón de atrás y los enlaces directos.
function route(focus) {
  if (location.hash.startsWith(SYNC)) importSync();
  const id = location.hash.slice(1);
  state.cat = GROUPS.some(g => g.id === id) ? id : null;
  state.view = state.cat ? 'cat' : id === 'apps' ? 'apps' : 'home';
  state.openTool = null;
  render();
  window.scrollTo(0, 0);
  if (focus && state.view !== 'home') $(state.cat ? '#catTitle' : '#toolsTitle').focus({ preventScroll: true });
}

// Repinta solo un paso y devuelve el foco al mismo botón.
function updateStep(id, focusSel) {
  $(`#step-${id}`).outerHTML = stepHtml(ALL_STEPS.find(s => s.id === id));
  const tool = $(`#step-${id} .tool`);
  if (tool) updateToolOutput(tool);
  ($(`#step-${id} ${focusSel}`) || $(`#step-${id} .check`)).focus();
  save();
  renderProgress();
}

// =============================================
// EVENTS
// =============================================
$('#checklist').addEventListener('click', e => {
  const check = e.target.closest('.check');
  const skip = e.target.closest('.skip');
  const toggle = e.target.closest('.tool-toggle');
  const reviewed = e.target.closest('.reviewed');
  if (reviewed) {
    state.done.set(reviewed.dataset.id, verOf(reviewed.dataset.id));
    updateStep(reviewed.dataset.id, '.check');
  } else if (check) {
    const id = check.dataset.id;
    if (state.done.has(id)) state.done.delete(id);
    else { state.done.set(id, verOf(id)); state.skipped.delete(id); }
    updateStep(id, '.check');
  } else if (skip) {
    const id = skip.dataset.id;
    if (state.skipped.has(id)) state.skipped.delete(id);
    else state.skipped.add(id);
    updateStep(id, '.skip');
  } else if (toggle) {
    const id = toggle.dataset.id;
    const prev = state.openTool;
    state.openTool = prev === id ? null : id;
    if (prev && prev !== id && $(`#step-${prev}`)) updateStep(prev, '.tool-toggle');
    updateStep(id, '.tool-toggle');
  }
});
wireTools($('#checklist'));

window.addEventListener('hashchange', () => route(true));

$('#devices').addEventListener('click', e => {
  const b = e.target.closest('[data-device]');
  if (!b) return;
  const id = b.dataset.device;
  if (state.devices.has(id)) state.devices.delete(id);
  else state.devices.add(id);
  localStorage.setItem('devices', JSON.stringify([...state.devices]));
  render();
  $(`[data-device="${id}"]`).focus();
});

$$('.lang[data-lang]').forEach(b => b.onclick = () => {
  state.lang = b.dataset.lang;
  localStorage.setItem('lang', state.lang);
  render();
});

$('#themeBtn').onclick = () => {
  const next = currentTheme() === 'light' ? 'dark' : 'light';
  document.documentElement.dataset.theme = next;
  localStorage.setItem('theme', next);
  renderLabels();
};

$('#syncBtn').onclick = async () => {
  const link = syncLink();
  try {
    await navigator.clipboard.writeText(link);
  } catch {
    prompt(t().syncCopy, link); // sin acceso al portapapeles: que lo copie a mano
    return;
  }
  $('#syncBtn').textContent = t().syncCopied;
  setTimeout(() => { $('#syncBtn').textContent = t().syncCopy; }, 2500);
};

$('#resetBtn').onclick = () => {
  if (!confirm(t().resetConfirm)) return;
  state.done.clear();
  state.skipped.clear();
  save();
  render();
};

route(false);

// Instalable y sin conexión (PWA). En localhost no, para que al editar con Live Server
// se vea siempre la última versión.
if ('serviceWorker' in navigator && !['localhost', '127.0.0.1'].includes(location.hostname)) {
  navigator.serviceWorker.register('sw.js');
}
