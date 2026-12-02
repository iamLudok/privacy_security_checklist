# Privacy & Security Checklist

[![npm](https://img.shields.io/npm/v/privacy-security-checklist)](https://www.npmjs.com/package/privacy-security-checklist)
[![node](https://img.shields.io/node/v/privacy-security-checklist)](https://www.npmjs.com/package/privacy-security-checklist)
[![license](https://img.shields.io/npm/l/privacy-security-checklist)](https://www.npmjs.com/package/privacy-security-checklist)

> Protege tu huella digital. · *Protect your digital footprint.* · ES · EN · EU

Una checklist de privacidad y seguridad por categorías (tus cuentas, entrenamiento de IA, IA en el día a día, lo que das de ti, navegador y móvil, limpieza y tus derechos). Cada categoría tiene pasos de tres niveles (básico, precavido, blindado) y cada paso es algo concreto que hacer, con la ruta del menú y el enlace directo. Incluye un generador de cartas RGPD y de reclamaciones ante la AEPD.

- **Web:** https://iamludok.github.io/privacy_security_checklist/
- **CLI:** `npx privacy-security-checklist` · [en npm](https://www.npmjs.com/package/privacy-security-checklist)

## CLI

No hace falta instalar nada, solo tener Node 18.3 o superior:

```bash
npx privacy-security-checklist list                     # los pasos del nivel «Básico»
npx privacy-security-checklist list --level all --lang en
npx privacy-security-checklist show linkedin            # ruta del ajuste y enlace directo
```

### Cartas RGPD y reclamaciones

```bash
# Pedir a una empresa tus datos, que los borre o que deje de usarlos (incluye el entrenamiento de IA)
npx privacy-security-checklist letter --service Instagram --company "Meta Platforms Ireland Ltd." \
  --name "Ane Etxeberria" --email ane@example.com --rights access,erasure,objection

# Si no responden en un mes: texto para reclamar ante la AEPD
npx privacy-security-checklist complaint --service Instagram --sent 2026-10-31 --contact privacy@meta.com
```

Lo que no pases queda como `[MARCADOR]` para que lo rellenes. La carta sale en castellano o en inglés (`--letter-lang en`); la reclamación, siempre en castellano.

### Comandos

| Comando | Qué hace |
|---|---|
| `list [--level 1\|2\|3\|all] [--group <id>]` | Lista los pasos de un nivel |
| `show <id>` | Un paso: dónde está el ajuste y el enlace |
| `tools` | Las apps que recomiendo, ordenadas por para qué sirven |
| `letter --service <nombre> [...]` | Carta RGPD (acceso, supresión, oposición) |
| `complaint --service <nombre> --sent <fecha> [...]` | Reclamación ante la AEPD |

Opciones comunes: `--lang es|en|eu`, `--json`, `--help`. Cada comando tiene su ayuda: `npx privacy-security-checklist letter --help`.

## Con agentes de IA

La CLI está pensada para que la usen agentes como Claude Code, Codex o Cursor: no hace preguntas interactivas, todo va por opciones y `--json` devuelve datos estructurados. Basta con pedírselo:

> Usa `npx privacy-security-checklist` para ver qué me falta para proteger mi privacidad y guíame paso a paso.

> Prepárame con `npx privacy-security-checklist letter` una carta para que LinkedIn borre mis datos.

## Privacidad

La web y la CLI no tienen cookies, analíticas ni seguimiento y no hacen peticiones a terceros: la fuente y los iconos están en el propio repo. El progreso de la web se guarda solo en tu navegador, y los datos de las cartas no se guardan ni se envían a ningún sitio.

## Contribuir

Los menús de los servicios cambian a menudo. Si una ruta ya no cuadra, [abre un issue](https://github.com/iamLudok/privacy_security_checklist/issues/new). Los pasos están en [`data.js`](data.js), y la web y la CLI los leen del mismo archivo.

## Licencia

MIT
