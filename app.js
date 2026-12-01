const REPO = 'https://github.com/iamLudok/privacy_checklist';
const ALL_STEPS = GROUPS.flatMap(g => g.steps);
const STEP_IDS = new Set(ALL_STEPS.map(s => s.id));
const LEVELS = [1, 2, 3];
const CHECK_SVG = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5L20 7"/></svg>';

// Ignora ids de pasos que ya no existen
const loadSet = key => new Set(JSON.parse(localStorage.getItem(key) || '[]').filter(id => STEP_IDS.has(id)));

const state = {
  lang: localStorage.getItem('lang') || 'es',
  // Todo el mundo entra en «Lo básico»; luego puede subir o saltar de nivel.
  level: LEVELS.includes(Number(localStorage.getItem('level'))) ? Number(localStorage.getItem('level')) : 1,
  done: loadSet('privacyDone'),
  // Pasos de servicios que la persona no usa: no cuentan para el progreso.
  skipped: loadSet('privacySkipped'),
  openTool: null
};

const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);
const t = () => I18N[state.lang];
const fill = (str, vars) => str.replace(/\{(\w+)\}/g, (_, k) => vars[k]);
const levelName = l => t().levels[l - 1];

function save() {
  localStorage.setItem('privacyDone', JSON.stringify([...state.done]));
  localStorage.setItem('privacySkipped', JSON.stringify([...state.skipped]));
  localStorage.setItem('level', state.level);
}

// Tema que se ve ahora: el elegido o, si no hay, el del sistema.
function currentTheme() {
  return document.documentElement.dataset.theme
    || (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
}

const inLevel = (s, l = state.level) => s.level === l;
const counts = (steps) => {
  const active = steps.filter(s => !state.skipped.has(s.id));
  const n = active.filter(s => state.done.has(s.id)).length;
  return { n, total: active.length, active };
};
const levelComplete = l => {
  const { n, total } = counts(ALL_STEPS.filter(s => inLevel(s, l)));
  return n === total;
};

// =============================================
// RENDER
// =============================================
function renderLabels() {
  document.documentElement.lang = state.lang;
  document.title = t().docTitle;
  $('#pageTitle').textContent = t().title;
  $('#pageSub').textContent = t().subtitle;
  $('#resetBtn').textContent = t().reset;
  $('#checkedText').textContent = t().checked + ' ';
  $('#reportLink').textContent = t().report;
  $('#reportLink').href = `${REPO}/issues/new?labels=outdated`;
  $('#footerText').textContent = t().footer;
  $('#themeBtn').setAttribute('aria-label', currentTheme() === 'light' ? t().themeDark : t().themeLight);
  $$('.lang[data-lang]').forEach(b => b.classList.toggle('active', b.dataset.lang === state.lang));
}

function renderLevels() {
  $('#levels').setAttribute('aria-label', t().levelsLabel);
  $('#levels').innerHTML = LEVELS.map(l => `
    <button class="level${l === state.level ? ' active' : ''}" data-level="${l}" aria-pressed="${l === state.level}">
      ${levelComplete(l) ? CHECK_SVG : `<span class="level-num">${l}</span>`}${levelName(l)}
    </button>`).join('');
}

function renderProgress() {
  const { n, total, active } = counts(ALL_STEPS.filter(s => inLevel(s)));
  const min = active.filter(s => !state.done.has(s.id)).reduce((a, s) => a + s.min, 0);
  $('#progressFill').style.width = total ? `${(n / total) * 100}%` : '100%';
  $('#status').textContent = `${fill(t().progress, { n, total })} · ${n === total ? t().allDone : fill(t().remaining, { min })}`;
  $('#resetBtn').hidden = state.done.size === 0 && state.skipped.size === 0;
  renderMeters();
  renderLevels();
  renderBanner(n, total);
}

// Al terminar un nivel, se invita a pasar al siguiente.
function renderBanner(n, total) {
  const banner = $('#levelBanner');
  if (n < total) { banner.hidden = true; return; }
  const next = LEVELS.find(l => l > state.level && !levelComplete(l)) || LEVELS.find(l => !levelComplete(l));
  banner.hidden = false;
  const msg = total === 0 ? t().levelEmpty : fill(t().levelDone, { level: levelName(state.level) });
  banner.innerHTML = next
    ? `<span>${msg}</span><button class="btn-primary" data-level="${next}">${fill(t().levelNext, { next: levelName(next) })}</button>`
    : `<span>${t().allLevels}</span>`;
}

// Un medidor por bloque del nivel abierto: hechos sobre los pasos que cuentan (sin los «No lo uso»).
function renderMeters() {
  $('#meters').setAttribute('aria-label', t().metersLabel);
  $('#meters').innerHTML = GROUPS.filter(g => g.steps.some(s => inLevel(s))).map(g => {
    const { n, total } = counts(g.steps.filter(s => inLevel(s)));
    const complete = total > 0 && n === total;
    return `
    <a class="meter${complete ? ' complete' : ''}" href="#${g.id}" aria-label="${g.short[state.lang]}: ${fill(t().progress, { n, total })}">
      <span class="meter-head">
        <span class="meter-name">${g.short[state.lang]}</span>
        <span class="meter-count">${total ? `${n}/${total}` : '–'}</span>
      </span>
      <span class="meter-track"><span class="meter-fill" style="width:${total ? (n / total) * 100 : 0}%"></span></span>
    </a>`;
  }).join('');
}

// Un paso puede cubrir varios servicios: un icono y un enlace por cada uno.
function stepIcons(s) {
  const ids = s.services ? [...new Set(s.services.map(x => x.icon))] : s.url ? [s.id] : [];
  if (!ids.length) return '';
  return `<span class="step-icons">${ids.map(id =>
    `<img class="step-icon" src="icons/${id}.png" alt="" width="22" height="22" onerror="this.remove()">`).join('')}</span>`;
}
const serviceName = (x, lang) => (typeof x.name === 'string' ? x.name : x.name[lang]);
function stepLinks(s) {
  if (s.services) {
    return `<div class="go-group">${s.services.map(x =>
      `<a class="go" href="${x.url}" target="_blank" rel="noopener noreferrer">${serviceName(x, state.lang)}</a>`).join('')}</div>`;
  }
  return s.url ? `<a class="go" href="${s.url}" target="_blank" rel="noopener noreferrer">${t().open}</a>` : '';
}

function stepHtml(s) {
  const done = state.done.has(s.id);
  const skipped = state.skipped.has(s.id);
  const open = state.openTool === s.id;
  const cls = done ? ' done' : skipped ? ' skipped' : '';
  return `
  <li class="step${cls}${open ? ' tool-open' : ''}" id="step-${s.id}">
    <button class="check" data-id="${s.id}" role="checkbox" aria-checked="${done}" aria-label="${t().markDone}: ${s.title[state.lang]}">${CHECK_SVG}</button>
    <div class="step-body">
      <div class="step-title">${stepIcons(s)}${s.title[state.lang]}<span class="step-min">${s.min} min</span></div>
      <p class="step-how">${s.how[state.lang]}</p>
      <div class="step-actions">
        ${s.tool ? `<button class="tool-toggle" data-id="${s.id}" aria-expanded="${open}">${open ? t().toolClose : t().toolOpen}</button>` : ''}
        ${done ? '' : `<button class="skip" data-id="${s.id}">${skipped ? t().unskip : t().skip}</button>`}
      </div>
    </div>
    ${stepLinks(s)}
    ${open ? toolHtml(s.tool) : ''}
  </li>`;
}

function renderChecklist() {
  $('#checklist').innerHTML = GROUPS.filter(g => g.steps.some(s => inLevel(s))).map(g => `
    <section class="group" id="${g.id}">
      <h2>${g.title[state.lang]}</h2>
      ${g.intro ? `<p class="group-intro">${g.intro[state.lang]}</p>` : ''}
      <ol class="steps">${g.steps.filter(s => inLevel(s)).map(stepHtml).join('')}</ol>
    </section>
  `).join('');
  $$('#checklist .tool').forEach(updateToolOutput);
}

function render() {
  renderLabels();
  renderProgress();
  renderChecklist();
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

function setLevel(l) {
  state.level = l;
  state.openTool = null;
  save();
  renderProgress();
  renderChecklist();
}

// =============================================
// EVENTS
// =============================================
$('#checklist').addEventListener('click', e => {
  const check = e.target.closest('.check');
  const skip = e.target.closest('.skip');
  const toggle = e.target.closest('.tool-toggle');
  if (check) {
    const id = check.dataset.id;
    if (state.done.has(id)) state.done.delete(id);
    else { state.done.add(id); state.skipped.delete(id); }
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

$('#levels').addEventListener('click', e => {
  const b = e.target.closest('.level');
  if (b) setLevel(Number(b.dataset.level));
});

$('#levelBanner').addEventListener('click', e => {
  const b = e.target.closest('[data-level]');
  if (!b) return;
  setLevel(Number(b.dataset.level));
  $('#levels').scrollIntoView({ block: 'start' });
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

$('#resetBtn').onclick = () => {
  if (!confirm(t().resetConfirm)) return;
  state.done.clear();
  state.skipped.clear();
  state.level = 1;
  save();
  render();
};

render();
