<div align="center">

# Privacy & Security Checklist

**Protect your digital footprint, one concrete step at a time.**

A privacy and security checklist with a direct link to every setting: stop AI companies from training on your data,<br>
lock down your accounts, give away less of yourself and use your GDPR rights. On the web and as a CLI. ES · EN · EU.

[![Test](https://img.shields.io/github/actions/workflow/status/iamLudok/privacy_security_checklist/test.yml?branch=main&style=flat-square&label=test)](https://github.com/iamLudok/privacy_security_checklist/actions/workflows/test.yml)
[![License: MIT](https://img.shields.io/github/license/iamLudok/privacy_security_checklist?style=flat-square&color=blue)](LICENSE)
[![npm](https://img.shields.io/npm/v/privacy-security-checklist?style=flat-square&logo=npm&logoColor=white&color=CB3837)](https://www.npmjs.com/package/privacy-security-checklist)
[![Node.js 18.3+](https://img.shields.io/badge/node-18.3+-339933?style=flat-square&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![JavaScript](https://img.shields.io/badge/javascript-vanilla-F7DF1E?style=flat-square&logo=javascript&logoColor=black)](https://developer.mozilla.org/docs/Web/JavaScript)
[![GitHub Pages](https://img.shields.io/badge/web-GitHub%20Pages-222222?style=flat-square&logo=githubpages&logoColor=white)](https://iamludok.github.io/privacy_security_checklist/)

[Website](https://iamludok.github.io/privacy_security_checklist/) · [CLI](#cli) · [Contributing](#contributing) · [License](#license)

</div>

---

## Table of Contents

- [What's inside](#whats-inside)
- [Website](#website)
- [CLI](#cli)
- [Using it with AI agents](#using-it-with-ai-agents)
- [Privacy](#privacy)
- [Project structure](#project-structure)
- [Contributing](#contributing)
- [License](#license)

## What's inside

Seven categories of concrete steps. Each step is one thing to do, with the menu path and a direct link, and belongs to one of three levels: **Basic**, **Cautious** and **Armored**. Run `npx privacy-security-checklist list --level all` to see them all.

| Category | What it covers |
|---|---|
| Your accounts | Breaches, password manager, reused passwords, 2FA, VirusTotal, download checksums, browser passwords, passkeys, security keys, offline password manager |
| Stop AI training on your data | ChatGPT, Claude, Gemini, X, Grok, LinkedIn, Facebook, Instagram, Copilot |
| AI in everyday use | Shared chats and artifacts, temporary chats, Windows Recall |
| What you give away | Social profile data, throwaway email, test data for forms, email aliases, your own domain |
| Your devices | Updates, encrypted WhatsApp backup, app permissions, Brave, Firefox with uBlock Origin, disk encryption, backups, encrypted off-site backup with restic, router passwords, Tor Browser, Orbot, GrapheneOS |
| Clean-up | Google Takeout, auto-delete, connected apps, deleting old accounts |
| Your rights | GDPR request letter and complaint to the Spanish DPA (AEPD) |

It also includes a list of **recommended apps** by what they're for (passwords, browsing, messaging, email, phone, files and self-hosting), and a generator for GDPR letters.

## Website

**https://iamludok.github.io/privacy_security_checklist/**

- **Categories first.** The home page shows every category with its progress; inside one you get its steps split into Basic, Cautious and Armored.
- **Progress chart.** A radar with one point per category and a ring per level.
- **What do you use?** Tap your devices (Android, iPhone, Windows, Mac, Linux) to hide the steps and apps that only apply to others. Optional: by default everything is shown.
- **"I don't use it".** Skip steps for services you don't use: they stop counting towards your progress.
- **"Changed, check it again".** If a step you already did changes (a new menu path, a new link), it stays done but is flagged so you can review it.
- **GDPR letters.** The *Your rights* step writes the letter to the company (access, erasure, objection, with optional AI-training clauses) and, if they don't answer within a month, the complaint to the AEPD. Copy it or open it in your email app.
- **Recommended apps.** A separate page with the apps, each with its link and a note when it's self-hosted.
- **Installable and offline.** Add it to your home screen from the browser and it works without a connection; changes you publish show up on the next visit with internet.
- **Three languages and two themes.** Spanish, English and Basque; dark or light, following your system until you pick one.

Progress is saved in your browser (`localStorage`). To continue on another device, use *Copy link with my progress* at the bottom and open the link there.

## CLI

No install needed, just Node.js 18.3 or later. No dependencies.

```bash
npx privacy-security-checklist list                       # steps of the Basic level
npx privacy-security-checklist list --level all --lang en
npx privacy-security-checklist list --group training      # one category
npx privacy-security-checklist list --level all --device android,linux   # only what applies to your devices
npx privacy-security-checklist show linkedin              # menu path and direct link
npx privacy-security-checklist tools                      # recommended apps
```

### GDPR letters and complaints

```bash
# Ask a company for your data, to delete it or to stop using it (AI training included)
npx privacy-security-checklist letter --service Instagram --company "Meta Platforms Ireland Ltd." \
  --name "Ane Etxeberria" --email ane@example.com --rights access,erasure,objection --letter-lang en

# No answer within a month: text for a complaint to the AEPD
npx privacy-security-checklist complaint --service Instagram --sent 2026-10-31 --contact privacy@meta.com
```

Anything you don't pass is left as a `[PLACEHOLDER]` to fill in. The letter is in Spanish or English (`--letter-lang`); the complaint is always in Spanish because it goes to the Spanish authority.

### Commands

| Command | What it does |
|---|---|
| `list [--level 1\|2\|3\|all] [--group <id>] [--device <list>]` | Lists the steps of a level (default: 1, Basic) |
| `show <id>` | One step: where the setting is and its link |
| `tools [--device <list>]` | The recommended apps, grouped by what they're for |
| `letter --service <name> [...]` | GDPR letter: access, erasure, objection |
| `complaint --service <name> --sent <YYYY-MM-DD> [...]` | Complaint to the AEPD |

Category ids for `--group`: `accounts`, `training`, `daily`, `yourdata`, `devices`, `cleanup`, `rights`.

Devices for `--device`, comma-separated: `android`, `ios` (or `iphone`), `windows`, `mac`, `linux`. Like *What do you use?* on the website, it hides the steps and apps that only apply to other devices.

Common options: `--lang es|en|eu`, `--json`, `--help`. Every command has its own help, for example `npx privacy-security-checklist letter --help`.

## Using it with AI agents

The CLI is built so agents like Claude Code, Codex or Cursor can use it: no interactive prompts, everything goes through options, and `--json` returns structured data. Just ask:

> Use `npx privacy-security-checklist` to see what I'm missing to protect my privacy, and walk me through it step by step.

> Write me a letter with `npx privacy-security-checklist letter` asking LinkedIn to delete my data.

## Privacy

The website and the CLI have no cookies, analytics or tracking, and make no requests to third parties: the font and the icons are in this repo. The only outgoing links are the ones you click.

- **Website:** your progress, language and theme are stored in your browser only. To move your progress to another device, *Copy link with my progress* puts it after the `#` of the link, a part browsers never send to any server; anyone you give the link to can see which steps you've done. The letter generator runs in your browser; what you type is not stored or sent anywhere.
- **CLI:** it doesn't connect to the internet. Letters are printed to your terminal.

## Project structure

```
index.html      Page skeleton
app.js          Home, categories, progress chart and recommended apps
tools.js        GDPR letter and complaint form
letters.js      Letter and complaint builders (shared by the web and the CLI)
data.js         Every step, category, recommended app and UI text, in ES/EN/EU
styles.css      Styles, dark and light theme
sw.js           Service worker: offline cache (off on localhost)
manifest.webmanifest  App name, colors and icons for installing it
cli/index.js    The CLI
test/check.js   Data, letters and CLI checks (npm test)
icons/          Service and app icons, stored locally
pwa/            App icons for the home screen
og-image.png    Preview image when the link is shared
og/             Template for the preview images
fonts/          Inter (SIL Open Font License)
```

The web and the CLI read the same `data.js` and `letters.js`, so a step added there shows up in both.

## Contributing

Pull requests are welcome. Settings menus change often: if a path no longer matches, [open an issue](https://github.com/iamLudok/privacy_security_checklist/issues/new) or send a PR. See [CONTRIBUTING.md](CONTRIBUTING.md) for how to add a step or an app.

To report a security vulnerability, follow [SECURITY.md](SECURITY.md) instead of opening a public issue.

## License

Distributed under the **MIT License**. You can use, copy, modify and distribute it, as long as the copyright notice is kept. See [LICENSE](LICENSE) for the full text.

The Inter font is distributed under the [SIL Open Font License](fonts/OFL.txt).

---

<div align="center">

Made by [iamLudok](https://github.com/iamLudok) · If this checklist helps you, consider giving it a ⭐

</div>
