# Contributing

Thanks for helping keep this checklist accurate. Settings menus change all the time, so fixes to paths and links are as valuable as new steps.

## Issues or pull requests

- **Code and content changes:** send a pull request directly, big or small. No need to open an issue first.
- **Public issues:** only for bugs (a broken link, a menu path that no longer matches, something that doesn't render) and ideas for new steps or apps.
- **Security vulnerabilities:** never in a public issue. Report them privately as described in [SECURITY.md](SECURITY.md).

Before posting a screenshot or a log, remove anything personal: your email, username, account names and the content of your chats or letters.

## Running it locally

There's no build step and no dependencies. You need Node.js 18.3 or later for the CLI, and any static server for the website:

```bash
git clone https://github.com/iamLudok/privacy_security_checklist.git
cd privacy_security_checklist

python3 -m http.server 8000        # website at http://localhost:8000
node cli/index.js list --level all # CLI from the working tree
```

The service worker (`sw.js`, offline mode) is turned off on `localhost` and `127.0.0.1`, so you always see your latest changes while editing.

## How the project is organized

| File | What lives there |
|---|---|
| `data.js` | Every step (`GROUPS`), every recommended app (`TOOLS`) and all UI text (`I18N`), in Spanish, English and Basque |
| `letters.js` | The GDPR letter and AEPD complaint builders, shared by the web and the CLI |
| `app.js` | Rendering of the home page, categories, progress chart and apps page |
| `tools.js` | The letter and complaint form |
| `cli/index.js` | The CLI, which reads the same `data.js` and `letters.js` |
| `icons/` | One local PNG per service or app |

Comments in the code are in Spanish. Content is always written in the three languages (`es`, `en`, `eu`).

## Adding or fixing a step

1. Find the category in `GROUPS` in `data.js` and add the step where it belongs:

   ```js
   {
     id: "service", min: 2, level: 1, url: "https://example.com/settings/privacy",
     title: { es: "...", en: "...", eu: "..." },
     how: { es: "...", en: "...", eu: "..." }
   },
   ```

   - `id`: unique, lowercase. It's also the icon name and what `show <id>` uses in the CLI.
   - `min`: honest estimate in minutes.
   - `level`: `1` Basic, `2` Cautious, `3` Armored.
   - `url`: the most direct link to the setting you can find.
   - `icon`: optional, only if the icon file has a different name than the `id`.
   - `platforms`: optional, only if the step applies to some devices: any of `android`, `ios`, `windows`, `mac`, `linux`. People who pick their devices won't see it otherwise.
   - `v`: optional version of the step, `1` if missing. **Bump it** (`v: 2`, `v: 3`…) when what people have to do changes: a new menu path, a different link, an extra action. Everyone who had already ticked the step will see it as *Changed, check it again*. Don't bump it for typo fixes or translations.
2. Write it as something to **do**, not a tip. One step per service, each with its own link.
3. In `how`, give the exact menu path with the names the service uses («Settings → Data controls → ...»). Check it yourself on a real account before sending it.
4. Add the icon as `icons/<id>.png` (64×64 PNG). It has to be stored in the repo: the site never loads images from other domains.

## Adding a recommended app

Add it to the right row in `TOOLS` in `data.js`:

```js
{
  "id": "app", "name": "App", "url": "https://app.example/",
  "self": true,
  "desc": { "es": "...", "en": "...", "eu": "..." }
}
```

`self: true` marks it as self-hosted. Add `"platforms": ["android"]` (or any of `ios`, `windows`, `mac`, `linux`) if it only runs on some devices. Add its icon as `icons/<id>.png`, like for steps.

## Checks

Run `npm test` before sending a pull request. It checks, with no dependencies:

- every step and app has its text in Spanish, English and Basque, an `https` link and its icon in `icons/`;
- ids are unique, levels are 1 to 3, and `platforms` and `v` are valid;
- the UI text has the same keys in the three languages;
- the GDPR letters and the CLI still work.

GitHub Actions runs it on every push and pull request, on Node.js 18 and 22.

## Pull request checklist

- [ ] The text is in Spanish, English and Basque.
- [ ] Every link opens the right page, and the menu path matches what you see today.
- [ ] If you changed what a step asks people to do, you bumped its `v`.
- [ ] Icons are local PNG files, and the page makes no requests to other domains.
- [ ] The site loads without errors in the browser console, in both themes.
- [ ] `npm test` passes.
- [ ] No personal data in the code, screenshots or commit messages.

## License

By contributing, you agree that your contributions are licensed under the [MIT License](LICENSE) of this project.
