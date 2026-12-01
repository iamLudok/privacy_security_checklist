# Privacy Checklist

[![npm](https://img.shields.io/npm/v/privacy-checklist)](https://www.npmjs.com/package/privacy-checklist)
[![node](https://img.shields.io/node/v/privacy-checklist)](https://www.npmjs.com/package/privacy-checklist)
[![license](https://img.shields.io/npm/l/privacy-checklist)](https://www.npmjs.com/package/privacy-checklist)

> Que la IA no entrene con lo tuyo. · *Stop AI companies from training on your data.* · ES · EN · EU

Una checklist para que tus datos dejen de entrenar modelos de IA ajenos: cada paso es un ajuste concreto, con la ruta del menú y el enlace directo. Va por niveles (lo básico, un paso más, a fondo) e incluye un generador de cartas RGPD y de reclamaciones ante la AEPD.

- **Web:** https://iamludok.github.io/privacy_checklist/
- **CLI:** `npx privacy-checklist` · [en npm](https://www.npmjs.com/package/privacy-checklist)

## CLI

No hace falta instalar nada, solo tener Node 18.3 o superior:

```bash
npx privacy-checklist list                     # los pasos de «Lo básico»
npx privacy-checklist list --level all --lang en
npx privacy-checklist show linkedin            # ruta del ajuste y enlace directo
```

### Cartas RGPD y reclamaciones

```bash
# Pedir a una empresa tus datos, que los borre o que deje de usarlos (incluye el entrenamiento de IA)
npx privacy-checklist letter --service Instagram --company "Meta Platforms Ireland Ltd." \
  --name "Ane Etxeberria" --email ane@example.com --rights access,erasure,objection

# Si no responden en un mes: texto para reclamar ante la AEPD
npx privacy-checklist complaint --service Instagram --sent 2026-10-31 --contact privacy@meta.com
```

Lo que no pases queda como `[MARCADOR]` para que lo rellenes. La carta sale en castellano o en inglés (`--letter-lang en`); la reclamación, siempre en castellano.

### Comandos

| Comando | Qué hace |
|---|---|
| `list [--level 1\|2\|3\|all] [--group <id>]` | Lista los pasos de un nivel |
| `show <id>` | Un paso: dónde está el ajuste y el enlace |
| `letter --service <nombre> [...]` | Carta RGPD (acceso, supresión, oposición) |
| `complaint --service <nombre> --sent <fecha> [...]` | Reclamación ante la AEPD |

Opciones comunes: `--lang es|en|eu`, `--json`, `--help`. Cada comando tiene su ayuda: `npx privacy-checklist letter --help`.

## Con agentes de IA

La CLI está pensada para que la usen agentes como Claude Code, Codex o Cursor: no hace preguntas interactivas, todo va por opciones y `--json` devuelve datos estructurados. Basta con pedírselo:

> Usa `npx privacy-checklist` para ver qué me falta para que la IA no entrene con mis datos y guíame paso a paso.

> Prepárame con `npx privacy-checklist letter` una carta para que LinkedIn borre mis datos.

## Privacidad

La web y la CLI no tienen cookies, analíticas ni seguimiento y no hacen peticiones a terceros: la fuente y los iconos están en el propio repo. El progreso de la web se guarda solo en tu navegador, y los datos de las cartas no se guardan ni se envían a ningún sitio.

## Contribuir

Los menús de los servicios cambian a menudo. Si una ruta ya no cuadra, [abre un issue](https://github.com/iamLudok/privacy_checklist/issues/new). Los pasos están en [`data.js`](data.js), y la web y la CLI los leen del mismo archivo.

## Licencia

MIT
