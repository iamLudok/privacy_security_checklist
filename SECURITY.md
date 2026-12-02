# Security Policy

## Supported Versions

Only the latest version on the `main` branch, which is what the website and the npm package are built from, receives security fixes.

| Version | Supported |
|---|---|
| `main` (website and latest npm release) | Yes |
| Older npm releases | No |

## Reporting a Vulnerability

Please **don't open a public issue** for a vulnerability. Issues are public, so the report would show anyone how to exploit the problem before it's fixed.

Report it privately instead:

1. Go to the **Security** tab of this repository.
2. Click **Report a vulnerability**.
3. Describe the problem, how to reproduce it and what impact it has.

You'll get an answer within a week. Once it's fixed, you'll be credited in the release notes unless you'd rather not be.

## Scope

In scope:

- Script injection in the website, for example through the letter generator fields or the URL.
- Anything that makes the website or the CLI send data to a third party, or store it outside the browser.
- Links in the checklist that point somewhere malicious or different from what the step says.
- Problems in the npm package: unexpected files, scripts that run on install, or commands that do more than print text.

Out of scope:

- The services the checklist links to (ChatGPT, Meta, Google, etc.) and the recommended apps. Report those to their own developers.
- Attacks that need prior access to your device or browser.

## Using it safely

- **Use the official sources:** the website at `iamludok.github.io/privacy_security_checklist` and the npm package `privacy-security-checklist`. Watch out for similarly named packages.
- **Your progress and letters stay on your device.** Anyone who uses your browser profile can see which steps you've done. Use "Start over" if you share the computer.
- **Check the letter before sending it.** Generated letters contain your name and email; send them only to the company's real privacy address, found in its privacy policy.
- **VirusTotal:** files you upload there can be seen by security companies. Don't upload personal documents, as the step itself warns.
