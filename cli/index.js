#!/usr/bin/env node
// =============================================
// CLI de Privacy & Security Checklist
// Usa los mismos datos (data.js) y las mismas cartas (letters.js) que la web.
// Sin dependencias: solo Node (parseArgs está desde la 18.3).
// =============================================

const { parseArgs } = require('node:util');
const { I18N, GROUPS, TOOLS } = require('../data.js');
const { buildRequest, buildComplaint } = require('../letters.js');
const { version } = require('../package.json');

const SITE = 'https://iamludok.github.io/privacy_security_checklist/';
const LANGS = ['es', 'en', 'eu'];
const RIGHTS = { access: 15, erasure: 17, objection: 21 };
const STEPS_WORD = { es: 'pasos', en: 'steps', eu: 'urrats' };

const STEPS = GROUPS.flatMap(g => g.steps.map(s => ({ ...s, group: g })));

// ---------- salida ----------
// Si quien lee corta la salida (p. ej. `| head`), salir sin error en vez de cascar con EPIPE.
process.stdout.on('error', err => { if (err.code === 'EPIPE') process.exit(0); throw err; });
const useColor = process.stdout.isTTY && !process.env.NO_COLOR;
const paint = code => text => (useColor ? `\x1b[${code}m${text}\x1b[0m` : String(text));
const bold = paint(1);
const dim = paint(2);
const out = text => process.stdout.write(text + '\n');

function fail(msg, hint) {
  process.stderr.write(`privacy-security-checklist: ${msg}\n`);
  if (hint) process.stderr.write(`${hint}\n`);
  process.exit(1);
}

function wrap(text, indent = '') {
  const width = Math.min(process.stdout.columns || 80, 90) - indent.length;
  const lines = [];
  let line = '';
  for (const word of text.split(' ')) {
    if (line && (line + ' ' + word).length > width) { lines.push(line); line = word; }
    else line = line ? `${line} ${word}` : word;
  }
  if (line) lines.push(line);
  return lines.map(l => indent + l).join('\n');
}

// ---------- dispositivos ----------
// Como la fila «¿Qué usas?» de la web: un paso o app con `platforms` solo sale si usas alguno.
const DEVICES = ['android', 'ios', 'windows', 'mac', 'linux'];
function parseDevices(str) {
  if (!str) return null;
  const list = str.split(',').map(x => x.trim().toLowerCase()).filter(Boolean).map(x => (x === 'iphone' ? 'ios' : x));
  const bad = list.filter(x => !DEVICES.includes(x));
  if (bad.length) fail(`unknown device(s): ${bad.join(', ')}`, `Use: ${DEVICES.join(', ')} (iphone also works)`);
  return new Set(list);
}
const applies = (x, devices) => !devices || !x.platforms || x.platforms.some(p => devices.has(p));

const stepJson = (s, lang) => ({
  id: s.id,
  group: s.group.id,
  level: s.level,
  minutes: s.min,
  title: s.title[lang],
  how: s.how[lang],
  url: s.url || null,
  ...(s.platforms ? { platforms: s.platforms } : {}),
  ...(s.v ? { version: s.v } : {}),
  ...(s.links ? { links: s.links.map(k => ({ name: k.name, url: k.url })) } : {}),
  ...(s.tool ? { tools: ['letter', 'complaint'] } : {})
});

// ---------- ayuda ----------
const HELP = {
  main: `privacy-security-checklist ${version}
Protect your digital footprint: the privacy & security checklist from ${SITE}

Usage
  privacy-security-checklist <command> [options]

Commands
  list                 List the steps of a level
  show <id>            Show one step: where the setting is and a direct link
  tools                List the apps I recommend, by what they're for
  letter               Write a GDPR request (access, erasure, objection)
  complaint            Write a complaint to the Spanish DPA (AEPD)
  help [command]       Show help for a command

Global options
  --lang es|en|eu      Language of the output (default: es)
  --json               JSON output, for scripts and AI agents
  -h, --help           Show help
  -v, --version        Show version

Examples
  npx privacy-security-checklist list --level 1 --lang en
  npx privacy-security-checklist show linkedin
  npx privacy-security-checklist letter --service Instagram --company "Meta Platforms Ireland Ltd." \\
      --name "Ane Etxeberria" --email ane@example.com --rights access,erasure,objection`,

  list: `privacy-security-checklist list [--level 1|2|3|all] [--group <id>] [--device <list>] [--lang es|en|eu] [--json]

  --level   1 = basic, 2 = cautious, 3 = armored, all = everything (default: 1)
  --group   Only one section: ${GROUPS.map(g => g.id).join(', ')}
  --device  Only steps for the devices you use, comma-separated: ${DEVICES.join(', ')}
            Steps that apply to everyone are always listed.`,

  show: `privacy-security-checklist show <id> [--lang es|en|eu] [--json]

  <id>      Step id, as shown by "list" (e.g. chatgpt, linkedin, twofa)`,

  tools: `privacy-security-checklist tools [--device <list>] [--lang es|en|eu] [--json]

  Lists the recommended apps, grouped by what they're for, with a link to each.

  --device  Only apps for the devices you use, comma-separated: ${DEVICES.join(', ')}`,

  letter: `privacy-security-checklist letter --service <name> [options]

Writes a GDPR request letter to send to the company's privacy email.
Nothing is sent or stored: the text is printed to stdout.

  --service <name>      Service, e.g. Instagram (required)
  --company <name>      Legal name of the company (default: the service)
  --name <name>         Your full name
  --email <email>       Your email
  --username <user>     Your username on the service
  --rights <list>       Comma-separated: access, erasure, objection (default: access,erasure)
  --no-ai               Leave out the AI-training clauses (included by default)
  --letter-lang es|en   Language of the letter (default: en if --lang en, else es)
  --json                Print { subject, body }

Missing personal data is left as [PLACEHOLDERS] for you to fill in.`,

  complaint: `privacy-security-checklist complaint --service <name> --sent <YYYY-MM-DD> [options]

Writes a complaint to the Spanish data protection authority (AEPD) for when a company
did not answer your GDPR request within a month. Always in Spanish.
File it at https://sedeagpd.gob.es (needs a digital certificate, Cl@ve or DNIe).

  --service <name>      Service, e.g. Instagram (required)
  --sent <date>         Date you sent the request, YYYY-MM-DD
  --company <name>      Legal name of the company (default: the service)
  --name <name>         Your full name
  --email <email>       Your email
  --contact <where>     Where you sent the request, e.g. privacy@company.com
  --rights <list>       What you asked for: access, erasure, objection (default: access,erasure)
  --answered <date>     If they replied but not fully, the date of their reply
  --json                Print { subject, body }`
};

// ---------- comandos ----------
function cmdList(o, lang) {
  const level = o.level ?? '1';
  if (!['1', '2', '3', 'all'].includes(level)) fail(`--level must be 1, 2, 3 or all (got "${level}")`);
  if (o.group && !GROUPS.some(g => g.id === o.group)) {
    fail(`unknown group "${o.group}"`, `Groups: ${GROUPS.map(g => g.id).join(', ')}`);
  }
  const devices = parseDevices(o.device);
  const steps = STEPS.filter(s => (level === 'all' || s.level === Number(level)) && (!o.group || s.group.id === o.group) && applies(s, devices));

  if (o.json) return out(JSON.stringify({ lang, level: level === 'all' ? 'all' : Number(level), steps: steps.map(s => stepJson(s, lang)) }, null, 2));

  const T = I18N[lang];
  const minutes = steps.reduce((a, s) => a + s.min, 0);
  const levelLabel = level === 'all' ? T.levels.join(' · ') : T.levels[Number(level) - 1];
  out(`${bold(levelLabel)} ${dim(`· ${steps.length} ${STEPS_WORD[lang]} · ~${minutes} min`)}`);
  const pad = Math.max(0, ...steps.map(s => s.id.length));
  for (const g of GROUPS) {
    const inGroup = steps.filter(s => s.group.id === g.id);
    if (!inGroup.length) continue;
    out(`\n${bold(g.title[lang])}`);
    for (const s of inGroup) {
      const lvl = level === 'all' ? dim(`[${s.level}] `) : '';
      out(`  ${s.id.padEnd(pad)}  ${lvl}${s.title[lang]} ${dim(`(${s.min} min)`)}`);
    }
  }
  out(dim(`\n→ privacy-security-checklist show <id>   ·   ${SITE}`));
}

function cmdShow(o, lang, id) {
  if (!id) fail('missing step id', 'Usage: privacy-security-checklist show <id>   (see "privacy-security-checklist list --level all")');
  const s = STEPS.find(x => x.id === id);
  if (!s) {
    const close = STEPS.filter(x => x.id.includes(id) || id.includes(x.id)).map(x => x.id);
    fail(`unknown step "${id}"`, close.length ? `Did you mean: ${close.join(', ')}?` : 'See "privacy-security-checklist list --level all" for all ids.');
  }
  if (o.json) return out(JSON.stringify(stepJson(s, lang), null, 2));

  const T = I18N[lang];
  out(bold(s.title[lang]));
  const only = s.platforms ? ` · ${s.platforms.map(p => (p === 'ios' ? 'iPhone' : p[0].toUpperCase() + p.slice(1))).join(', ')}` : '';
  out(dim(`${T.levels[s.level - 1]} · ${s.group.title[lang]} · ${s.min} min${only}`));
  out('');
  out(wrap(s.how[lang]));
  if (s.url) out(`\n${s.url}`);
  if (s.links) out('\n' + s.links.map(k => `${k.name.padEnd(8)} ${k.url}`).join('\n'));
  if (s.tool) out(dim('\n→ privacy-security-checklist letter --help   ·   privacy-security-checklist complaint --help'));
}

function cmdTools(o, lang) {
  const devices = parseDevices(o.device);
  const sections = TOOLS
    .map(sec => ({ ...sec, rows: sec.rows.map(r => ({ ...r, items: r.items.filter(i => applies(i, devices)) })).filter(r => r.items.length) }))
    .filter(sec => sec.rows.length);
  if (o.json) {
    return out(JSON.stringify({ lang, sections: sections.map(sec => ({
      id: sec.id, title: sec.title[lang], ...(sec.desc ? { description: sec.desc[lang] } : {}),
      rows: sec.rows.map(r => ({ label: r.label[lang], apps: r.items.map(i => ({ name: i.name, url: i.url, selfHosted: !!i.self, ...(i.platforms ? { platforms: i.platforms } : {}), description: i.desc[lang] })) }))
    })) }, null, 2));
  }
  out(bold(I18N[lang].toolsTitle));
  for (const sec of sections) {
    out(`\n${bold(sec.title[lang])}`);
    if (sec.desc) out(dim(sec.desc[lang]));
    for (const r of sec.rows) {
      out(`  ${dim(r.label[lang])}`);
      for (const i of r.items) {
        out(`    ${i.name}${i.self ? dim(` (${I18N[lang].selfHosted})`) : ''} ${dim('·')} ${i.desc[lang]}`);
        out(`    ${dim(i.url)}`);
      }
    }
  }
}

function parseRights(str) {
  const list = (str || 'access,erasure').split(',').map(x => x.trim().toLowerCase()).filter(Boolean);
  const bad = list.filter(r => !RIGHTS[r]);
  if (bad.length) fail(`unknown right(s): ${bad.join(', ')}`, 'Use: access, erasure, objection');
  return { art15: list.includes('access'), art17: list.includes('erasure'), art21: list.includes('objection') };
}

function checkDate(value, flag) {
  if (value && !/^\d{4}-\d{2}-\d{2}$/.test(value)) fail(`${flag} must be a date like 2026-10-31 (got "${value}")`);
  return value;
}

function cmdLetter(o, lang) {
  if (!o.service) fail('--service is required', 'Example: privacy-security-checklist letter --service Instagram');
  const letterLang = o['letter-lang'] || (lang === 'en' ? 'en' : 'es');
  if (!['es', 'en'].includes(letterLang)) fail('--letter-lang must be es or en');
  const result = buildRequest({
    nombre: o.name, email: o.email, servicio: o.service, empresa: o.company, usuario: o.username,
    ...parseRights(o.rights), ai: !o['no-ai'], letterLang
  });
  printLetter(o, result);
}

function cmdComplaint(o) {
  if (!o.service) fail('--service is required', 'Example: privacy-security-checklist complaint --service Instagram --sent 2026-10-31');
  const result = buildComplaint({
    nombre: o.name, email: o.email, servicio: o.service, empresa: o.company, contacto: o.contact,
    ...parseRights(o.rights),
    enviada: checkDate(o.sent, '--sent'),
    respuesta: o.answered ? 'partial' : 'none',
    respondida: checkDate(o.answered, '--answered')
  });
  printLetter(o, result);
}

function printLetter(o, { subject, body }) {
  if (o.json) return out(JSON.stringify({ subject, body }, null, 2));
  out(`${bold('Subject:')} ${subject}\n`);
  out(body);
}

// ---------- entrada ----------
const COMMANDS = { list: cmdList, show: cmdShow, tools: cmdTools, letter: cmdLetter, complaint: cmdComplaint };

function main() {
  let parsed;
  try {
    parsed = parseArgs({
      allowPositionals: true,
      options: {
        lang: { type: 'string' }, json: { type: 'boolean' },
        help: { type: 'boolean', short: 'h' }, version: { type: 'boolean', short: 'v' },
        level: { type: 'string' }, group: { type: 'string' }, device: { type: 'string' },
        service: { type: 'string' }, company: { type: 'string' }, name: { type: 'string' },
        email: { type: 'string' }, username: { type: 'string' }, rights: { type: 'string' },
        'no-ai': { type: 'boolean' }, 'letter-lang': { type: 'string' },
        contact: { type: 'string' }, sent: { type: 'string' }, answered: { type: 'string' }
      }
    });
  } catch (err) {
    fail(err.message.split('\n')[0], 'Run "privacy-security-checklist --help" for usage.');
  }
  const { values: o, positionals } = parsed;
  const [command, arg] = positionals;

  if (o.version) return out(version);
  if (!command || command === 'help') {
    const topic = command === 'help' ? arg : null;
    if (topic && !HELP[topic]) fail(`no help for "${topic}"`);
    return out(HELP[topic || 'main']);
  }
  if (!COMMANDS[command]) fail(`unknown command "${command}"`, 'Commands: list, show, tools, letter, complaint. Run "privacy-security-checklist --help".');
  if (o.help) return out(HELP[command]);

  const lang = o.lang || 'es';
  if (!LANGS.includes(lang)) fail(`--lang must be one of ${LANGS.join(', ')} (got "${lang}")`);
  COMMANDS[command](o, lang, arg);
}

main();
