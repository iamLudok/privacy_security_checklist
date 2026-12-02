#!/usr/bin/env node
// =============================================
// Comprobaciones de datos, cartas y CLI
// Sin dependencias: `npm test`. Se ejecuta también en GitHub Actions en cada push y PR.
// =============================================

const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const { I18N, GROUPS, TOOLS } = require('../data.js');
const { buildRequest, buildComplaint, plusOneMonth } = require('../letters.js');

const ROOT = path.join(__dirname, '..');
const LANGS = ['es', 'en', 'eu'];
const PLATFORMS = ['android', 'ios', 'windows', 'mac', 'linux'];
const errors = [];
const fail = (where, msg) => errors.push(`${where}: ${msg}`);

// Texto presente y no vacío en los tres idiomas
function checkText(where, field, obj) {
  if (!obj || typeof obj !== 'object') return fail(where, `${field} is missing`);
  for (const lang of LANGS) {
    if (typeof obj[lang] !== 'string' || !obj[lang].trim()) fail(where, `${field}.${lang} is missing or empty`);
  }
}

function checkUrl(where, url) {
  if (typeof url !== 'string' || !/^https:\/\/[^\s]+$/.test(url)) fail(where, `url must be https (got "${url}")`);
}

function checkIcon(where, name) {
  if (!fs.existsSync(path.join(ROOT, 'icons', `${name}.png`))) fail(where, `icons/${name}.png not found`);
}

function checkPlatforms(where, list) {
  if (list === undefined) return;
  if (!Array.isArray(list) || !list.length) return fail(where, 'platforms must be a non-empty array');
  for (const p of list) if (!PLATFORMS.includes(p)) fail(where, `unknown platform "${p}" (use ${PLATFORMS.join(', ')})`);
}

// ---------- textos de la web: mismas claves en los tres idiomas ----------
function keysOf(obj, prefix = '') {
  return Object.entries(obj).flatMap(([k, v]) =>
    v && typeof v === 'object' && !Array.isArray(v) ? keysOf(v, `${prefix}${k}.`) : [`${prefix}${k}`]);
}
const baseKeys = keysOf(I18N.es);
for (const lang of LANGS.slice(1)) {
  const keys = new Set(keysOf(I18N[lang]));
  for (const k of baseKeys) if (!keys.has(k)) fail(`I18N.${lang}`, `missing "${k}"`);
}
for (const lang of LANGS) {
  if (!Array.isArray(I18N[lang].levels) || I18N[lang].levels.length !== 3) fail(`I18N.${lang}`, 'levels must have 3 names');
}

// ---------- categorías y pasos ----------
const groupIds = new Set();
const stepIds = new Set();
for (const g of GROUPS) {
  const gw = `group "${g.id}"`;
  if (groupIds.has(g.id)) fail(gw, 'duplicate group id');
  groupIds.add(g.id);
  checkText(gw, 'title', g.title);
  checkText(gw, 'short', g.short);
  checkText(gw, 'desc', g.desc);
  if (g.intro) checkText(gw, 'intro', g.intro);
  if (!Array.isArray(g.steps) || !g.steps.length) fail(gw, 'has no steps');

  for (const s of g.steps || []) {
    const w = `step "${s.id}"`;
    if (!/^[a-z0-9-]+$/.test(s.id || '')) fail(w, 'id must be lowercase letters, numbers and hyphens');
    if (stepIds.has(s.id)) fail(w, 'duplicate step id');
    stepIds.add(s.id);
    if (!Number.isInteger(s.min) || s.min <= 0) fail(w, 'min must be a positive integer');
    if (![1, 2, 3].includes(s.level)) fail(w, 'level must be 1, 2 or 3');
    if (s.v !== undefined && (!Number.isInteger(s.v) || s.v < 1)) fail(w, 'v must be an integer >= 1');
    checkText(w, 'title', s.title);
    checkText(w, 'how', s.how);
    checkPlatforms(w, s.platforms);
    if (s.url && s.links) fail(w, 'use either url or links, not both');
    if (s.url) { checkUrl(w, s.url); checkIcon(w, s.icon || s.id); }
    if (s.links) {
      for (const k of s.links) {
        if (!k.name) fail(w, 'every link needs a name');
        checkUrl(w, k.url);
        checkIcon(w, k.icon);
      }
    }
  }
}

// ---------- apps recomendadas ----------
const toolIds = new Set();
for (const sec of TOOLS) {
  const sw = `apps section "${sec.id}"`;
  checkText(sw, 'title', sec.title);
  if (sec.desc) checkText(sw, 'desc', sec.desc);
  for (const r of sec.rows) {
    checkText(sw, 'row label', r.label);
    for (const i of r.items) {
      const w = `app "${i.id}"`;
      if (toolIds.has(i.id)) fail(w, 'duplicate app id');
      toolIds.add(i.id);
      if (!i.name) fail(w, 'name is missing');
      checkUrl(w, i.url);
      checkIcon(w, i.icon || i.id);
      checkText(w, 'desc', i.desc);
      checkPlatforms(w, i.platforms);
    }
  }
}

// ---------- cartas ----------
try {
  for (const letterLang of ['es', 'en']) {
    const r = buildRequest({ servicio: 'Test', art15: true, art17: true, art21: true, ai: true, letterLang });
    if (!r.subject || !r.body) fail(`letter (${letterLang})`, 'empty subject or body');
  }
  const c = buildComplaint({ servicio: 'Test', art15: true, art17: true, enviada: '2026-10-31' });
  if (!c.subject || !c.body) fail('complaint', 'empty subject or body');
  if (c.subject.includes('del derecho de acceso y')) fail('complaint', 'subject should use the plural with several rights');
} catch (err) {
  fail('letters.js', err.message);
}
// Un mes después del 31 de octubre es el 30 de noviembre, no el 1 de diciembre
const d = plusOneMonth(new Date(2026, 9, 31));
if (d.getMonth() !== 10 || d.getDate() !== 30) fail('plusOneMonth', `31 Oct + 1 month gave ${d.toDateString()}`);

// ---------- CLI ----------
const cli = args => execFileSync(process.execPath, [path.join(ROOT, 'cli/index.js'), ...args], { encoding: 'utf8' });
try {
  for (const lang of LANGS) {
    const out = JSON.parse(cli(['list', '--level', 'all', '--json', '--lang', lang]));
    if (out.steps.length !== stepIds.size) fail(`cli list (${lang})`, `${out.steps.length} steps instead of ${stepIds.size}`);
  }
  JSON.parse(cli(['tools', '--json']));
  JSON.parse(cli(['letter', '--service', 'Test', '--json']));
  JSON.parse(cli(['complaint', '--service', 'Test', '--sent', '2026-10-31', '--json']));
} catch (err) {
  fail('cli', err.message.split('\n')[0]);
}

// ---------- resultado ----------
if (errors.length) {
  console.error(`✗ ${errors.length} problem(s):\n`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}
console.log(`✓ ${GROUPS.length} categories, ${stepIds.size} steps, ${toolIds.size} apps, letters and CLI OK`);
