// =============================================
// CONTENIDO DE LA WEB
// =============================================

const I18N = {
  es: {
    docTitle: "Protege tu huella digital · Privacy & Security Checklist",
    title: "Protege tu huella digital",
    subtitle: "Cosas concretas que hacer, con el enlace directo a cada una. Elige una categoría y llega hasta donde te preocupe.",
    progress: "{n} de {total}",
    allDone: "todo hecho",
    reset: "Empezar de cero",
    checked: "Rutas comprobadas en noviembre y diciembre de 2026. Los menús cambian: si algo no cuadra, avísame.",
    report: "avisar de un error",
    open: "Abrir",
    markDone: "marcar como hecho",
    levels: ["Básico", "Precavido", "Blindado"],
    summary: "Tu progreso",
    toolsTitle: "Apps que recomiendo",
    selfHosted: "autoalojado",
    back: "Todas las categorías",
    catsLabel: "Categorías",
    prev: "Anterior",
    next: "Siguiente",
    stepsWord: "pasos",
    toolOpen: "Preparar el texto",
    toolClose: "Cerrar",
    tool: {
      mode: "Qué quieres preparar", modeLetter: "La carta para la empresa", modeComplaint: "La reclamación ante la AEPD (no te respondieron)",
      nombre: "Tu nombre completo", email: "Tu correo", servicio: "Servicio", servicioPh: "Instagram",
      empresa: "Empresa (opcional)", empresaPh: "Meta Platforms Ireland Ltd.",
      usuario: "Tu usuario en el servicio (opcional)", emailEmpresa: "Correo de privacidad de la empresa (opcional)",
      contacto: "Dónde enviaste la solicitud", contactoPh: "privacy@empresa.com", enviada: "Fecha en que la enviaste",
      what: "Qué pides", whatSent: "Qué pediste",
      art15: "Una copia de tus datos (acceso)", art17: "Que los borren (supresión)", art21: "Que dejen de usarlos (oposición)",
      ai: "Incluir el entrenamiento de IA: preguntar si los han usado y oponerte",
      letterLang: "Idioma de la carta", answer: "¿Te respondieron?", answerNone: "No", answerPartial: "Sí, pero no lo atendieron del todo",
      respondida: "Fecha de la respuesta",
      subject: "Asunto", body: "Texto", copy: "Copiar", copied: "Copiado", mail: "Abrir en tu correo", sede: "Ir a la sede de la AEPD",
      pickOne: "Elige al menos una opción en «Qué pides».",
      noteRgpd: "No se guarda ni se envía nada: el texto se genera en tu navegador. Busca el correo de privacidad en la política de privacidad del servicio (suele ser privacy@ o dpo@). Guarda una copia del correo enviado: si no responden en un mes, la necesitarás para reclamar.",
      noteAepd: "No se guarda ni se envía nada. Para presentarla en la sede necesitas certificado digital, Cl@ve o DNI electrónico. Adjunta la carta que enviaste y el justificante del envío."
    },
    skip: "No lo uso",
    unskip: "Sí lo uso",
    resetConfirm: "¿Borrar todo tu progreso?",
    devicesLabel: "¿Qué usas?",
    devicesHint: "Toca los tuyos para ocultar lo que no te sirve.",
    changed: "Ha cambiado, revísalo",
    reviewed: "Ya lo he revisado",
    changedOne: "1 paso ha cambiado",
    changedMany: "{n} pasos han cambiado",
    syncCopy: "Copiar enlace con mi progreso",
    syncCopied: "Copiado: ábrelo en tu otro dispositivo",
    syncConfirm: "¿Cargar el progreso de este enlace ({n} pasos hechos)? Sustituye el que tienes en este navegador.",
    themeLight: "Cambiar a tema claro",
    themeDark: "Cambiar a tema oscuro",
    footer: "Privacy & Security Checklist · 2026 · made by iamLudok"
  },
  en: {
    docTitle: "Protect your digital footprint · Privacy & Security Checklist",
    title: "Protect your digital footprint",
    subtitle: "Concrete things to do, each with a direct link. Pick a category and go as far as you care to.",
    progress: "{n} of {total}",
    allDone: "all done",
    reset: "Start over",
    checked: "Paths checked in November and December 2026. Menus change: if something doesn't match, let me know.",
    report: "report a mistake",
    open: "Open",
    markDone: "mark as done",
    levels: ["Basic", "Cautious", "Armored"],
    summary: "Your progress",
    toolsTitle: "Apps I recommend",
    selfHosted: "self-hosted",
    back: "All categories",
    catsLabel: "Categories",
    prev: "Previous",
    next: "Next",
    stepsWord: "steps",
    toolOpen: "Prepare the text",
    toolClose: "Close",
    tool: {
      mode: "What do you want to prepare", modeLetter: "The letter to the company", modeComplaint: "The complaint to the AEPD (they didn't reply)",
      nombre: "Your full name", email: "Your email", servicio: "Service", servicioPh: "Instagram",
      empresa: "Company (optional)", empresaPh: "Meta Platforms Ireland Ltd.",
      usuario: "Your username on the service (optional)", emailEmpresa: "Company's privacy email (optional)",
      contacto: "Where you sent the request", contactoPh: "privacy@company.com", enviada: "Date you sent it",
      what: "What you're asking for", whatSent: "What you asked for",
      art15: "A copy of your data (access)", art17: "Delete it (erasure)", art21: "Stop using it (objection)",
      ai: "Include AI training: ask whether they used it and object",
      letterLang: "Letter language", answer: "Did they reply?", answerNone: "No", answerPartial: "Yes, but not fully",
      respondida: "Date of the reply",
      subject: "Subject", body: "Text", copy: "Copy", copied: "Copied", mail: "Open in your email", sede: "Go to the AEPD website",
      pickOne: "Pick at least one option under “What you're asking for”.",
      noteRgpd: "Nothing is stored or sent: the text is generated in your browser. You'll find the privacy email in the service's privacy policy (often privacy@ or dpo@). Keep a copy of the email you send: if they don't reply within a month, you'll need it to complain.",
      noteAepd: "Nothing is stored or sent. The complaint is in Spanish because it goes to the Spanish authority; to file it online you need a digital certificate, Cl@ve or an electronic ID. Attach the letter you sent and proof of sending."
    },
    skip: "I don't use it",
    unskip: "I do use it",
    resetConfirm: "Clear all your progress?",
    devicesLabel: "What do you use?",
    devicesHint: "Tap yours to hide what doesn’t apply to you.",
    changed: "Changed, check it again",
    reviewed: "I’ve checked it",
    changedOne: "1 step has changed",
    changedMany: "{n} steps have changed",
    syncCopy: "Copy link with my progress",
    syncCopied: "Copied: open it on your other device",
    syncConfirm: "Load the progress from this link ({n} steps done)? It replaces the progress in this browser.",
    themeLight: "Switch to light theme",
    themeDark: "Switch to dark theme",
    footer: "Privacy & Security Checklist · 2026 · made by iamLudok"
  },
  eu: {
    docTitle: "Babestu zure aztarna digitala · Privacy & Security Checklist",
    title: "Babestu zure aztarna digitala",
    subtitle: "Egin beharreko gauza zehatzak, bakoitza bere esteka zuzenarekin. Aukeratu kategoria bat eta iritsi nahi duzun arte.",
    progress: "{n} / {total}",
    allDone: "dena eginda",
    reset: "Hasieratik hasi",
    checked: "Bideak 2026ko azaroan eta abenduan egiaztatuta. Menuak aldatu egiten dira: zerbait bat ez badator, abisatu.",
    report: "akats baten berri eman",
    open: "Ireki",
    markDone: "egindakotzat markatu",
    levels: ["Oinarrizkoa", "Zuhurra", "Blindatua"],
    summary: "Zure aurrerapena",
    toolsTitle: "Gomendatzen ditudan aplikazioak",
    selfHosted: "norberak ostatatua",
    back: "Kategoria guztiak",
    catsLabel: "Kategoriak",
    prev: "Aurrekoa",
    next: "Hurrengoa",
    stepsWord: "urrats",
    toolOpen: "Testua prestatu",
    toolClose: "Itxi",
    tool: {
      mode: "Zer prestatu nahi duzu", modeLetter: "Enpresarako gutuna", modeComplaint: "AEPDren aurreko erreklamazioa (ez dizute erantzun)",
      nombre: "Zure izen-abizenak", email: "Zure posta", servicio: "Zerbitzua", servicioPh: "Instagram",
      empresa: "Enpresa (aukerakoa)", empresaPh: "Meta Platforms Ireland Ltd.",
      usuario: "Zure erabiltzaile-izena zerbitzuan (aukerakoa)", emailEmpresa: "Enpresaren pribatutasun-posta (aukerakoa)",
      contacto: "Nora bidali zenuen eskaera", contactoPh: "privacy@enpresa.com", enviada: "Bidali zenuen data",
      what: "Zer eskatzen duzu", whatSent: "Zer eskatu zenuen",
      art15: "Zure datuen kopia bat (sarbidea)", art17: "Ezabatzea (ezabatzea)", art21: "Erabiltzeari uztea (aurka egitea)",
      ai: "AA entrenamendua sartu: erabili dituzten galdetu eta aurka egin",
      letterLang: "Gutunaren hizkuntza", answer: "Erantzun zizuten?", answerNone: "Ez", answerPartial: "Bai, baina ez osorik",
      respondida: "Erantzunaren data",
      subject: "Gaia", body: "Testua", copy: "Kopiatu", copied: "Kopiatuta", mail: "Ireki zure postan", sede: "Joan AEPDren egoitzara",
      pickOne: "Aukeratu gutxienez aukera bat «Zer eskatzen duzu» atalean.",
      noteRgpd: "Ez da ezer gordetzen ezta bidaltzen ere: testua zure nabigatzailean sortzen da. Pribatutasun-posta zerbitzuaren pribatutasun-politikan aurkituko duzu (askotan privacy@ edo dpo@). Gorde bidalitako postaren kopia bat: hilabetean erantzuten ez badute, erreklamatzeko beharko duzu.",
      noteAepd: "Ez da ezer gordetzen ezta bidaltzen ere. Erreklamazioa gaztelaniaz dago, Espainiako agintaritzara doalako; egoitzan aurkezteko ziurtagiri digitala, Cl@ve edo NAN elektronikoa behar duzu. Erantsi bidali zenuen gutuna eta bidalketaren egiaztagiria."
    },
    skip: "Ez dut erabiltzen",
    unskip: "Erabiltzen dut",
    resetConfirm: "Zure aurrerapen guztia ezabatu?",
    devicesLabel: "Zer erabiltzen duzu?",
    devicesHint: "Sakatu zureak, balio ez dizuna ezkutatzeko.",
    changed: "Aldatu da, berrikusi",
    reviewed: "Berrikusi dut",
    changedOne: "Urrats 1 aldatu da",
    changedMany: "{n} urrats aldatu dira",
    syncCopy: "Kopiatu esteka nire aurrerapenarekin",
    syncCopied: "Kopiatuta: ireki zure beste gailuan",
    syncConfirm: "Esteka honetako aurrerapena kargatu ({n} urrats eginda)? Nabigatzaile honetan duzuna ordeztuko du.",
    themeLight: "Gai argira aldatu",
    themeDark: "Gai ilunera aldatu",
    footer: "Privacy & Security Checklist · 2026 · made by iamLudok"
  }
};

// =============================================
// CHECKLIST DE PRIVACIDAD
// =============================================
const GROUPS = [
  {
    id: "accounts",
    desc: { es: "Contraseñas, segundo factor, filtraciones y archivos sospechosos.", en: "Passwords, two-factor, breaches and suspicious files.", eu: "Pasahitzak, bigarren faktorea, filtrazioak eta fitxategi susmagarriak." },
    short: { es: "Cuentas", en: "Accounts", eu: "Kontuak" },
    title: { es: "Tus cuentas", en: "Your accounts", eu: "Zure kontuak" },
    steps: [
      {
        id: "pwned", min: 3, level: 1, url: "https://haveibeenpwned.com",
        title: { es: "Mira si tu correo ha salido en una filtración", en: "Check if your email has been in a breach", eu: "Begiratu zure posta filtrazio batean agertu den" },
        how: {
          es: "Mete tu correo. Si aparece, cambia ya la contraseña de esos sitios, empezando por los que comparten contraseña con otros. Después, en «Notify me», apúntate para que te avise por correo de las filtraciones nuevas.",
          en: "Enter your email. If it shows up, change the password on those sites now, starting with any that share a password with others. Then sign up under «Notify me» to get an email about new breaches.",
          eu: "Sartu zure posta. Agertzen bada, aldatu orain gune horietako pasahitza, beste batzuekin pasahitza partekatzen dutenetatik hasita. Gero, «Notify me» atalean, eman izena filtrazio berrien abisuak postaz jasotzeko."
        }
      },
      {
        id: "bitwarden", min: 10, level: 1, url: "https://bitwarden.com",
        title: { es: "Usa un gestor de contraseñas", en: "Use a password manager", eu: "Erabili pasahitz-kudeatzaile bat" },
        how: {
          es: "Bitwarden es gratis y open source. Una contraseña distinta por cuenta: si una herramienta de IA sufre una filtración, las demás no caen.",
          en: "Bitwarden is free and open source. One password per account: if an AI tool gets breached, the others stay safe.",
          eu: "Bitwarden doakoa eta kode irekikoa da. Pasahitz bat kontu bakoitzeko: AA tresna batek filtrazio bat badu, besteak ez dira erortzen."
        }
      },
      {
        id: "reuse", min: 20, level: 1, url: "https://bitwarden.com/help/reports/",
        title: { es: "No reutilices contraseñas", en: "Don’t reuse passwords", eu: "Ez berrerabili pasahitzak" },
        how: {
          es: "Cuando una web sufre una filtración, prueban esa misma contraseña en todas las demás. Cambia las repetidas por una distinta en cada sitio, empezando por el correo y el banco. Bitwarden te dice cuántas tienes repetidas en Herramientas → Informes (ver cuáles es de pago); KeePassXC lo hace gratis en sus informes de la base de datos.",
          en: "When a site is breached, attackers try that same password everywhere else. Replace repeated passwords with a different one for each site, starting with your email and bank. Bitwarden shows how many you reuse under Tools → Reports (seeing which ones is paid); KeePassXC does it for free in its database reports.",
          eu: "Webgune batek filtrazio bat duenean, pasahitz bera beste guztietan probatzen dute. Aldatu errepikatutakoak gune bakoitzean desberdin batekin, posta eta bankutik hasita. Bitwardenek zenbat errepikatzen dituzun esaten dizu Tresnak → Txostenak atalean (zeintzuk diren ikustea ordainpekoa da); KeePassXCk doan egiten du datu-basearen txostenetan."
        }
      },
      {
        id: "twofa", min: 10, level: 1, url: "https://2fa.directory",
        title: { es: "Activa la verificación en dos pasos", en: "Turn on two-factor authentication", eu: "Aktibatu bi urratseko egiaztapena" },
        how: {
          es: "Empieza por tu correo, que es la llave del resto de cuentas, y sigue con las herramientas de IA que uses. Mejor con una app de autenticación que con SMS. En 2fa.directory ves qué servicios lo permiten.",
          en: "Start with your email, which is the key to every other account, then the AI tools you use. An authenticator app is better than SMS. 2fa.directory shows which services support it.",
          eu: "Hasi zure postarekin, beste kontu guztien giltza baita, eta jarraitu erabiltzen dituzun AA tresnekin. Hobe autentifikazio-aplikazio batekin SMS bidez baino. 2fa.directory-n ikus dezakezu zein zerbitzuk onartzen duten."
        }
      },
      {
        id: "virustotal", min: 2, level: 1, url: "https://www.virustotal.com/gui/home/upload",
        title: { es: "Pasa por VirusTotal los archivos y enlaces que no esperabas", en: "Run files and links you weren’t expecting through VirusTotal", eu: "Pasatu espero ez zenituen fitxategiak eta estekak VirusTotal-etik" },
        how: {
          es: "Guárdalo en marcadores. Antes de abrir un adjunto o un enlace que te llega por correo, SMS o WhatsApp, súbelo o pégalo ahí: lo revisan decenas de antivirus a la vez. No subas documentos personales: lo que subes pueden verlo empresas de seguridad.",
          en: "Bookmark it. Before opening an attachment or a link that reaches you by email, text or WhatsApp, upload or paste it there: dozens of antivirus engines check it at once. Don’t upload personal documents: security companies can see what you upload.",
          eu: "Gorde laster-marketan. Posta, SMS edo WhatsApp bidez iristen zaizun eranskin edo esteka bat ireki aurretik, igo edo itsatsi hor: dozenaka antibirusek aztertzen dute aldi berean. Ez igo dokumentu pertsonalik: segurtasun-enpresek ikus dezakete igotzen duzuna."
        }
      },
      {
        id: "checksum", min: 3, level: 3,
        platforms: ["windows", "mac", "linux"],
        links: [
          { name: "OpenHashTab", icon: "openhashtab", url: "https://github.com/namazso/OpenHashTab" },
          { name: "Collision", icon: "collision", url: "https://flathub.org/en/apps/dev.geopjr.Collision" }
        ],
        title: { es: "Comprueba que lo que descargas es lo que publicaron", en: "Check that what you download is what they published", eu: "Egiaztatu deskargatzen duzuna argitaratu zutena dela" },
        how: {
          es: "Cuando la web de un programa pone el SHA-256 junto a la descarga, calcula el del archivo que has bajado y compáralos: si no son idénticos, bórralo. Así sabes que llegó entero y que nadie lo cambió por el camino. En Windows, OpenHashTab añade una pestaña «Hashes» en las Propiedades del archivo (clic derecho), donde pegas el de la web; en Mac, escribe shasum -a 256 en Terminal y arrastra el archivo; en Linux, Collision. Si hackean la web, pueden cambiar el archivo y el hash a la vez: por eso las más serias, como Tor o KeePassXC, publican además una firma. Si pegas el hash en el buscador de VirusTotal, ves si ya lo analizaron sin subir el archivo.",
          en: "When a program’s site lists the SHA-256 next to the download, work out the one for the file you got and compare them: if they’re not identical, delete it. That way you know it arrived intact and nobody swapped it on the way. On Windows, OpenHashTab adds a «Hashes» tab to the file’s Properties (right-click), where you paste the one from the site; on Mac, type shasum -a 256 in Terminal and drag the file in; on Linux, Collision. If the site gets hacked, they can change the file and the hash together: that’s why the most careful ones, like Tor and KeePassXC, also publish a signature. If you paste the hash into VirusTotal’s search, you see whether it’s already been scanned without uploading the file.",
          eu: "Programa baten webguneak deskargaren ondoan SHA-256a jartzen duenean, kalkulatu jaitsi duzun fitxategiarena eta alderatu: berdin-berdinak ez badira, ezabatu. Horrela badakizu osorik iritsi dela eta bidean inork ez duela aldatu. Windowsen, OpenHashTab-ek «Hashes» fitxa bat gehitzen du fitxategiaren Propietateetan (eskuineko klika), eta han itsasten duzu webgunekoa; Macen, idatzi shasum -a 256 Terminalean eta arrastatu fitxategia; Linuxen, Collision. Webgunea hackeatzen badute, fitxategia eta hasha batera alda ditzakete: horregatik serioenek, Tor edo KeePassXC-k adibidez, sinadura bat ere argitaratzen dute. Hasha VirusTotal-en bilatzailean itsasten baduzu, dagoeneko aztertu duten ikusiko duzu fitxategia igo gabe."
        }
      },
      {
        id: "browser-passwords", min: 10, level: 2, url: "https://bitwarden.com/help/import-data/",
        title: { es: "Saca las contraseñas del navegador", en: "Get your passwords out of the browser", eu: "Atera pasahitzak nabigatzailetik" },
        how: {
          es: "Las que guarda el navegador son lo primero que buscan los virus que roban contraseñas. Expórtalas desde los ajustes de contraseñas del navegador, impórtalas en tu gestor, bórralas del navegador y desactiva «Ofrecer guardar contraseñas». Borra también el archivo exportado.",
          en: "Browser-saved passwords are the first thing password-stealing malware looks for. Export them from the browser’s password settings, import them into your manager, delete them from the browser and turn off “Offer to save passwords”. Delete the exported file too.",
          eu: "Nabigatzaileak gordetzen dituenak dira pasahitzak lapurtzen dituzten birusek bilatzen duten lehen gauza. Esportatu nabigatzailearen pasahitz-ezarpenetatik, inportatu zure kudeatzailean, ezabatu nabigatzailetik eta desaktibatu pasahitzak gordetzea eskaintzeko aukera. Ezabatu esportatutako fitxategia ere."
        }
      },
      {
        id: "passkeys", min: 10, level: 2, url: "https://passkeys.directory",
        title: { es: "Entra con passkeys donde puedas", en: "Sign in with passkeys where you can", eu: "Sartu passkey-ekin ahal duzun tokietan" },
        how: {
          es: "Una passkey cambia la contraseña por el desbloqueo del móvil o del ordenador (huella, cara o PIN). A diferencia de los códigos de una app de autenticación, no funciona en una web falsa, así que el phishing deja de servir. Empieza por tu correo y tu gestor de contraseñas: en los ajustes de seguridad de cada cuenta aparece como «Passkeys» o «Llaves de acceso». Bitwarden puede guardarlas para tenerlas en todos tus dispositivos. Guarda los códigos de recuperación por si pierdes el móvil. En passkeys.directory ves qué servicios lo permiten.",
          en: "A passkey replaces your password with the unlock on your phone or computer (fingerprint, face or PIN). Unlike codes from an authenticator app, it doesn’t work on a fake site, so phishing stops working. Start with your email and your password manager: in each account’s security settings it shows up as «Passkeys». Bitwarden can store them so you have them on all your devices. Keep the recovery codes in case you lose your phone. passkeys.directory shows which services support them.",
          eu: "Passkey batek pasahitza mugikorraren edo ordenagailuaren desblokeoarekin ordezkatzen du (hatz-marka, aurpegia edo PINa). Autentifikazio-aplikazio baten kodeek ez bezala, ez du webgune faltsu batean funtzionatzen, eta beraz phishing-ak ez du balio. Hasi zure postarekin eta pasahitz-kudeatzailearekin: kontu bakoitzaren segurtasun-ezarpenetan «Passkeys» edo «Sarbide-gakoak» gisa agertzen da. Bitwardenek gorde ditzake zure gailu guztietan izateko. Gorde berreskuratze-kodeak mugikorra galtzen baduzu ere. passkeys.directory-n ikus dezakezu zein zerbitzuk onartzen dituzten."
        }
      },
      {
        id: "security-key", min: 20, level: 3,
        links: [
          { name: "YubiKey", icon: "yubico", url: "https://www.yubico.com/products/" },
          { name: "Nitrokey", icon: "nitrokey", url: "https://www.nitrokey.com/products/nitrokeys" },
          { name: "Token2", icon: "token2", url: "https://www.token2.com/shop/category/fido2-keys" }
        ],
        title: { es: "Usa una llave de seguridad física en tus cuentas principales", en: "Use a hardware security key on your main accounts", eu: "Erabili segurtasun-giltza fisiko bat zure kontu nagusietan" },
        how: {
          es: "Es un pequeño USB, muchas también con NFC para el móvil, que tocas para entrar: sin ella en la mano nadie entra aunque tenga tu contraseña, y tampoco funciona en una web falsa. Compra dos y registra las dos en cada cuenta: una la llevas encima y la otra la guardas en casa; con una sola, si la pierdes te quedas fuera. Empieza por el correo y el gestor de contraseñas, y guarda los códigos de recuperación de cada cuenta. YubiKey es la más conocida; Nitrokey es de código abierto y Token2, más barata. En 2fa.directory ves qué servicios las admiten.",
          en: "It’s a small USB device, many with NFC for your phone too, that you tap to sign in: without it in hand nobody gets in even with your password, and it doesn’t work on a fake site either. Buy two and register both on every account: carry one and keep the other at home; with just one, losing it locks you out. Start with your email and password manager, and keep each account’s recovery codes. YubiKey is the best known; Nitrokey is open source and Token2 is cheaper. 2fa.directory shows which services support them.",
          eu: "USB txiki bat da, asko mugikorrerako NFCarekin ere, sartzeko ukitzen duzuna: eskuan ez badago inor ez da sartzen zure pasahitza izan arren, eta ez du webgune faltsu batean funtzionatzen. Erosi bi eta erregistratu biak kontu bakoitzean: bat zurekin eraman eta bestea etxean gorde; bakarrarekin, galtzen baduzu kanpoan geratzen zara. Hasi postarekin eta pasahitz-kudeatzailearekin, eta gorde kontu bakoitzaren berreskuratze-kodeak. YubiKey da ezagunena; Nitrokey kode irekikoa da eta Token2 merkeagoa. 2fa.directory-n ikus dezakezu zein zerbitzuk onartzen dituzten."
        }
      },
      {
        id: "offline-pm", min: 30, level: 3, url: "https://keepassxc.org/",
        title: { es: "Usa un gestor de contraseñas sin nube", en: "Use a password manager without the cloud", eu: "Erabili hodeirik gabeko pasahitz-kudeatzaile bat" },
        how: {
          es: "KeePassXC guarda todo en un archivo cifrado en tu ordenador, sin cuenta ni servidor de nadie. Si necesitas sincronizar entre dispositivos, aloja tu propio Bitwarden (Vaultwarden es la versión ligera). En los dos casos, haz copias de seguridad: si pierdes el archivo, lo pierdes todo.",
          en: "KeePassXC keeps everything in an encrypted file on your computer, with no account and no one else’s server. If you need to sync across devices, self-host Bitwarden (Vaultwarden is the lightweight version). Either way, keep backups: lose the file and you lose everything.",
          eu: "KeePassXCk dena zure ordenagailuko fitxategi zifratu batean gordetzen du, konturik gabe eta inoren zerbitzaririk gabe. Gailuen artean sinkronizatu behar baduzu, ostatatu zure Bitwarden propioa (Vaultwarden bertsio arina da). Bi kasuetan, egin segurtasun-kopiak: fitxategia galtzen baduzu, dena galtzen duzu."
        }
      }
    ]
  },
  {
    id: "training",
    desc: { es: "Que ChatGPT, Gemini, Meta y compañía no entrenen con lo tuyo.", en: "Stop ChatGPT, Gemini, Meta and co. training on your data.", eu: "ChatGPT, Gemini, Meta eta gainerakoek zure datuekin entrena ez dezaten." },
    short: { es: "Entrenamiento de IA", en: "AI training", eu: "AA entrenamendua" },
    title: { es: "Que no entrenen IA con lo tuyo", en: "Stop AI training on your data", eu: "Ez dezatela AA entrenatu zure datuekin" },
    intro: {
      es: "Desactivarlo vale a partir de ahora: lo que ya usaron no se borra. Por eso cuanto antes, mejor.",
      en: "Turning it off works from now on: what they've already used isn't deleted. So the sooner, the better.",
      eu: "Desaktibatzeak aurrerantzean balio du: dagoeneko erabili dutena ez da ezabatzen. Horregatik, lehenago, hobe."
    },
    steps: [
      {
        id: "chatgpt", min: 1, level: 1, url: "https://chatgpt.com/#settings/DataControls",
        title: { es: "ChatGPT", en: "ChatGPT", eu: "ChatGPT" },
        how: {
          es: "Ajustes → Controles de datos → desactiva «Mejorar el modelo para todos». Para algo puntual y sensible, usa el chat temporal.",
          en: "Settings → Data controls → turn off “Improve the model for everyone”. For a one-off sensitive question, use Temporary Chat.",
          eu: "Ezarpenak → Datuen kontrolak → desaktibatu eredua guztientzat hobetzeko aukera. Gai sentikor baterako, erabili txat tenporala."
        }
      },
      {
        id: "claude", min: 1, level: 1, url: "https://claude.ai/settings/data-privacy-controls",
        title: { es: "Claude", en: "Claude", eu: "Claude" },
        how: {
          es: "Ajustes → Privacidad → desactiva la opción de ayudar a mejorar Claude. Si usas Claude Code con tu cuenta Pro o Max, también le afecta.",
          en: "Settings → Privacy → turn off “Help improve Claude”. If you use Claude Code with a Pro or Max account, this covers it too.",
          eu: "Ezarpenak → Pribatutasuna → desaktibatu Claude hobetzen laguntzeko aukera. Claude Code Pro edo Max kontuarekin erabiltzen baduzu, hari ere eragiten dio."
        }
      },
      {
        id: "gemini", min: 2, level: 1, url: "https://myactivity.google.com/product/gemini",
        title: { es: "Gemini", en: "Gemini", eu: "Gemini" },
        how: {
          es: "En Historial de Gemini, bajo «Ayuda a entrenar modelos de IA generativa con», desmarca «Contenido de las conversaciones» y también el audio, los vídeos y las pantallas compartidas de Gemini Live. Así conservas tu historial sin que lo usen para entrenar.",
          en: "In Gemini History, under “Help train generative AI models with”, uncheck “Conversation content” and also Gemini Live audio, video and screen shares. That way you keep your history without it being used for training.",
          eu: "Gemini historian, AA sortzaileko ereduak entrenatzen laguntzeko atalean, desmarkatu elkarrizketen edukia eta baita Gemini Live-ren audioa, bideoak eta partekatutako pantailak ere. Horrela historia gordetzen duzu entrenamendurako erabili gabe."
        }
      },
      {
        id: "x", min: 1, level: 1, url: "https://x.com/settings/grok_settings",
        title: { es: "X (Twitter)", en: "X (Twitter)", eu: "X (Twitter)" },
        how: {
          es: "Ajustes → Privacidad y seguridad → Grok y colaboradores externos: desactiva que usen tus posts y tus conversaciones con Grok para entrenar.",
          en: "Settings → Privacy and safety → Grok & Third-party Collaborators: turn off the use of your posts and your Grok conversations for training.",
          eu: "Ezarpenak → Pribatutasuna eta segurtasuna → Grok eta kanpoko laguntzaileak: desaktibatu zure argitalpenak eta Grokekin dituzun elkarrizketak entrenatzeko erabiltzea."
        }
      },
      {
        id: "grok", min: 1, level: 1, url: "https://grok.com",
        title: { es: "Grok", en: "Grok", eu: "Grok" },
        how: {
          es: "En grok.com o en su app: Ajustes → Controles de datos → desactiva «Mejorar el modelo».",
          en: "On grok.com or its app: Settings → Data Controls → turn off “Improve the Model”.",
          eu: "grok.com-en edo bere aplikazioan: Ezarpenak → Datuen kontrolak → desaktibatu eredua hobetzea."
        }
      },
      {
        id: "linkedin", min: 1, level: 1, url: "https://www.linkedin.com/mypreferences/d/settings/data-for-ai-improvement",
        title: { es: "LinkedIn", en: "LinkedIn", eu: "LinkedIn" },
        how: {
          es: "Ajustes → Privacidad de datos → Datos para mejorar la IA generativa → desactívalo. Viene activado por defecto.",
          en: "Settings → Data privacy → Data for Generative AI Improvement → turn it off. It's on by default.",
          eu: "Ezarpenak → Datuen pribatutasuna → AA sortzailea hobetzeko datuak → desaktibatu. Lehenespenez aktibatuta dago."
        }
      },
      {
        id: "facebook", min: 2, level: 1, url: "https://www.facebook.com/help/contact/6359191084165019",
        title: { es: "Facebook", en: "Facebook", eu: "Facebook" },
        how: {
          es: "Rellena el formulario de oposición con la sesión iniciada: solo pide tu correo, el motivo es opcional. Cubre tus publicaciones públicas y lo que hablas con Meta AI. Si tienes Instagram vinculado en el Centro de cuentas, vale para los dos. Fuera de la UE, lo único que funciona es poner la cuenta en privado.",
          en: "Fill in the objection form while logged in: it only asks for your email, the reason is optional. It covers your public posts and your chats with Meta AI. If Instagram is linked in your Accounts Center, it covers both. Outside the EU, the only thing that works is making your account private.",
          eu: "Bete aurka egiteko formularioa saioa hasita: zure posta bakarrik eskatzen du, arrazoia aukerakoa da. Zure argitalpen publikoak eta Meta AIrekin hitz egiten duzuna hartzen ditu. Instagram Kontu Zentroan lotuta baduzu, bientzat balio du. EBtik kanpo, kontua pribatu jartzea da funtzionatzen duen gauza bakarra."
        }
      },
      {
        id: "instagram", min: 2, level: 1, url: "https://help.instagram.com/contact/233964459562201",
        title: { es: "Instagram", en: "Instagram", eu: "Instagram" },
        how: {
          es: "El mismo formulario de oposición, desde Instagram: solo pide tu correo. Si ya lo enviaste desde Facebook con las cuentas vinculadas en el Centro de cuentas, no hace falta repetirlo. Fuera de la UE, pon la cuenta en privado.",
          en: "The same objection form, from Instagram: it only asks for your email. If you already sent it from Facebook with both accounts linked in Accounts Center, no need to repeat it. Outside the EU, make your account private.",
          eu: "Aurka egiteko formulario bera, Instagrametik: zure posta bakarrik eskatzen du. Facebooketik bidali bazenuen kontuak Kontu Zentroan lotuta, ez da errepikatu behar. EBtik kanpo, jarri kontua pribatu."
        }
      },
      {
        id: "copilot", min: 1, level: 1, url: "https://copilot.microsoft.com",
        title: { es: "Microsoft Copilot", en: "Microsoft Copilot", eu: "Microsoft Copilot" },
        how: {
          es: "Perfil → Privacidad → desactiva el entrenamiento con texto y con voz. En la UE Microsoft dice que no entrena con estos datos, así que puede que ni veas la opción.",
          en: "Profile → Privacy → turn off training on text and voice. In the EU Microsoft says it doesn't train on this data, so you may not even see the option.",
          eu: "Profila → Pribatutasuna → desaktibatu testuarekin eta ahotsarekin entrenatzea. EBn Microsoftek dio ez duela datu hauekin entrenatzen, beraz baliteke aukera ez ikustea ere."
        }
      }
    ]
  },
  {
    id: "daily",
    desc: { es: "Chats temporales, enlaces compartidos y lo que ve de tu pantalla.", en: "Temporary chats, shared links and what it sees of your screen.", eu: "Txat iragankorrak, partekatutako estekak eta zure pantailatik ikusten duena." },
    short: { es: "IA a diario", en: "Everyday AI", eu: "AA egunero" },
    title: { es: "IA en el día a día", en: "AI in everyday use", eu: "AA egunerokoan" },
    intro: {
      es: "Lo que se queda de ti mientras usas la IA: los chats que se guardan o compartes, y lo que puede ver de tu pantalla.",
      en: "What stays behind while you use AI: the chats that get saved or shared, and what it can see of your screen.",
      eu: "AA erabiltzen duzun bitartean zutaz geratzen dena: gordetzen edo partekatzen diren txatak, eta zure pantailatik ikus dezakeena."
    },
    steps: [
      {
        id: "shared-chatgpt", min: 2, level: 2, icon: "chatgpt", url: "https://chatgpt.com/#settings/DataControls",
        title: { es: "Borra los chats que compartiste en ChatGPT", en: "Delete the chats you shared on ChatGPT", eu: "Ezabatu ChatGPTn partekatu zenituen txatak" },
        how: {
          es: "Ajustes → Controles de datos → Enlaces compartidos → Gestionar. Cualquiera con el enlace puede leerlos, no caducan y algunos han acabado en Google.",
          en: "Settings → Data controls → Shared links → Manage. Anyone with the link can read them, they never expire and some have ended up on Google.",
          eu: "Ezarpenak → Datuen kontrolak → Partekatutako estekak → Kudeatu. Esteka duen edonork irakur ditzake, ez dira iraungitzen eta batzuk Googlen agertu dira."
        }
      },
      {
        id: "shared-claude", min: 3, level: 2, icon: "claude", url: "https://claude.ai/settings/data-privacy-controls",
        title: { es: "Deja de compartir chats y artefactos de Claude", en: "Stop sharing Claude chats and artifacts", eu: "Utzi Clauderen txatak eta artefaktuak partekatzeari" },
        how: {
          es: "Ajustes → Privacidad → Tus datos, y en «Chats compartidos», «Artefactos compartidos» y «Sesiones de Code compartidas» pulsa «Gestionar». Cualquiera con el enlace puede verlos y no caducan.",
          en: "Settings → Privacy → Your data, and click “Manage” next to “Shared chats”, “Shared artifacts” and “Shared Code sessions”. Anyone with the link can see them and they never expire.",
          eu: "Ezarpenak → Pribatutasuna → Zure datuak, eta sakatu «Kudeatu» partekatutako txatetan, artefaktuetan eta Code saioetan. Esteka duen edonork ikus ditzake eta ez dira iraungitzen."
        }
      },
      {
        id: "temp-chats", min: 2, level: 2,
        // Un paso con un enlace por servicio: cada uno abre el chat temporal (en Gemini no hay enlace directo).
        links: [
          { name: "ChatGPT", icon: "chatgpt", url: "https://chatgpt.com/?temporary-chat=true" },
          { name: "Claude", icon: "claude", url: "https://claude.ai/new?incognito" },
          { name: "Gemini", icon: "gemini", url: "https://gemini.google.com/app" }
        ],
        title: { es: "Usa el chat temporal para lo personal", en: "Use temporary chat for anything personal", eu: "Erabili txat iragankorra gauza pertsonaletarako" },
        how: {
          es: "Lo que escribes ahí no se guarda en tu historial ni se usa para entrenar. En ChatGPT y Claude, los botones lo abren directamente; en Gemini está junto a «Nuevo chat», arriba en el panel lateral.",
          en: "What you write there isn’t saved to your history or used for training. For ChatGPT and Claude the buttons open it directly; in Gemini it’s next to «New chat», at the top of the side panel.",
          eu: "Bertan idazten duzuna ez da zure historian gordetzen eta ez da entrenatzeko erabiltzen. ChatGPT-n eta Clauden botoiek zuzenean irekitzen dute; Geminin «Txat berria»-ren ondoan dago, alboko panelaren goialdean."
        }
      },
      {
        id: "recall", min: 3, level: 3, url: "https://support.microsoft.com/windows/d404f672-7647-41e5-886c-a3c59680af15",
        platforms: ["windows"],
        title: { es: "Desactiva Recall en Windows", en: "Turn off Recall on Windows", eu: "Desaktibatu Recall Windowsen" },
        how: {
          es: "Solo en ordenadores Copilot+. Recall guarda capturas de tu pantalla cada pocos segundos. Configuración → Privacidad y seguridad → Recall: desactiva las instantáneas y borra las que ya haya, porque apagarlo no las borra.",
          en: "Copilot+ PCs only. Recall saves screenshots of your screen every few seconds. Settings → Privacy & security → Recall & snapshots: turn off snapshots and delete existing ones, as turning it off doesn't delete them.",
          eu: "Copilot+ ordenagailuetan bakarrik. Recall-ek zure pantailaren argazkiak gordetzen ditu segundo gutxiro. Ezarpenak → Pribatutasuna eta segurtasuna → Recall: desaktibatu argazkiak eta ezabatu daudenak, itzaltzeak ez baititu ezabatzen."
        }
      }
    ]
  },
  {
    id: "yourdata",
    desc: { es: "Correo, redes y formularios: da solo lo necesario.", en: "Email, social media and forms: give only what’s needed.", eu: "Posta, sare sozialak eta formularioak: eman behar dena bakarrik." },
    short: { es: "Tus datos", en: "Your data", eu: "Zure datuak" },
    title: { es: "Lo que das de ti", en: "What you give away", eu: "Zutaz ematen duzuna" },
    steps: [
      {
        id: "profile-data", min: 10, level: 1, icon: "meta", url: "https://accountscenter.facebook.com/personal_info",
        title: { es: "Quita de tus redes los datos que no hace falta que vea nadie", en: "Remove from your social profiles what nobody needs to see", eu: "Kendu sare sozialetatik inork ikusi behar ez dituen datuak" },
        how: {
          es: "Fecha de nacimiento, teléfono, ciudad, centro de trabajo o estudios: bórralos del perfil o déjalos en «Solo yo». En Meta están en el Centro de cuentas → Datos personales; haz lo mismo en X, LinkedIn y TikTok.",
          en: "Date of birth, phone, city, workplace or school: delete them from your profile or set them to «Only me». At Meta they’re in Accounts Center → Personal details; do the same on X, LinkedIn and TikTok.",
          eu: "Jaiotze-data, telefonoa, hiria, lantokia edo ikastetxea: ezabatu profiletik edo jarri «Ni bakarrik» moduan. Meta-n Kontu-zentroa → Datu pertsonalak atalean daude; egin gauza bera X, LinkedIn eta TikTok-en."
        }
      },
      {
        id: "tempmail", min: 1, level: 1, url: "https://10minutemail.com",
        title: { es: "Guarda un correo de usar y tirar para registros sin importancia", en: "Bookmark a throwaway email for unimportant sign-ups", eu: "Gorde erabili eta botatzeko posta bat garrantzirik gabeko erregistroetarako" },
        how: {
          es: "10 Minute Mail te da una dirección que se borra sola. Úsala para descargas, wifis y webs que solo quieren tu correo para mandarte publicidad. Nunca para cuentas que quieras recuperar.",
          en: "10 Minute Mail gives you an address that deletes itself. Use it for downloads, wifi logins and sites that only want your email to send you ads. Never for accounts you’ll want to recover.",
          eu: "10 Minute Mail-ek bere kabuz ezabatzen den helbide bat ematen dizu. Erabili deskargetarako, wifietarako eta zure posta publizitatea bidaltzeko bakarrik nahi duten webguneetarako. Inoiz ez berreskuratu nahiko dituzun kontuetarako."
        }
      },
      {
        id: "fake-data", min: 1, level: 2, url: "https://generadordni.es",
        title: { es: "Guarda un generador de datos de prueba para formularios que piden de más", en: "Bookmark a test-data generator for forms that ask too much", eu: "Gorde proba-datuen sortzaile bat gehiegi eskatzen duten formularioetarako" },
        how: {
          es: "Si una web pide DNI, dirección o teléfono sin necesitarlos (un sorteo, una descarga, una wifi), Generador DNI crea datos ficticios con formato válido. Nunca en trámites, compras, envíos o contratos: ahí tienen que ser los tuyos.",
          en: "If a site asks for an ID number, address or phone it doesn’t need (a giveaway, a download, a wifi login), Generador DNI makes up fake data in a valid format. Never for official procedures, purchases, deliveries or contracts: those must be yours.",
          eu: "Webgune batek NANa, helbidea edo telefonoa behar ez dituenean eskatzen baditu (zozketa bat, deskarga bat, wifi bat), Generador DNI-k formatu baliodun datu faltsuak sortzen ditu. Inoiz ez izapideetan, erosketetan, bidalketetan edo kontratuetan: horietan zureak izan behar dute."
        }
      },
      {
        id: "simplelogin", min: 15, level: 2, url: "https://simplelogin.io",
        title: { es: "Usa un alias de correo distinto para cada web", en: "Use a different email alias for each site", eu: "Erabili posta-alias desberdin bat webgune bakoitzeko" },
        how: {
          es: "SimpleLogin crea direcciones que reenvían a tu correo real, así no lo das nunca. Si un alias empieza a recibir spam, lo apagas y sabes quién ha vendido tu dirección. El plan gratis da 10 alias; si te quedas corto, addy.io los da ilimitados gratis, aunque llevan tu nombre de usuario. Proton Mail también los ofrece, pero su plan gratis se queda corto.",
          en: "SimpleLogin creates addresses that forward to your real inbox, so you never give it out. If an alias starts getting spam, you turn it off and you know who sold your address. The free plan gives you 10 aliases; if that’s not enough, addy.io gives you unlimited ones for free, though they include your username. Proton Mail offers them too, but its free plan falls short.",
          eu: "SimpleLogin-ek zure benetako postara birbidaltzen duten helbideak sortzen ditu, eta horrela ez duzu inoiz ematen. Alias batek spama jasotzen hasten bada, itzali egiten duzu eta badakizu nork saldu duen zure helbidea. Doako planak 10 alias ematen ditu; gutxi badira, addy.io-k mugagabeak ematen ditu doan, baina zure erabiltzaile-izena daramate. Proton Mail-ek ere eskaintzen ditu, baina bere doako plana motz geratzen da."
        }
      },
      {
        id: "own-domain", min: 30, level: 3, url: "https://simplelogin.io/docs/custom-domain/add-domain/",
        title: { es: "Ten el correo en tu propio dominio", en: "Put your email on your own domain", eu: "Izan posta zure domeinu propioan" },
        how: {
          es: "Compra un dominio (unos 10–15 € al año) y úsalo para tu correo o tus alias. Si un día cambias de proveedor, tu dirección sigue siendo tuya y no tienes que avisar a nadie.",
          en: "Buy a domain (about €10–15 a year) and use it for your email or your aliases. If you ever switch providers, your address is still yours and you don’t have to tell anyone.",
          eu: "Erosi domeinu bat (urtean 10–15 € inguru) eta erabili zure postarako edo aliasetarako. Egunen batean hornitzailez aldatzen baduzu, helbidea zurea izaten jarraitzen du eta ez diozu inori abisatu behar."
        }
      }
    ]
  },
  {
    id: "devices",
    desc: { es: "Actualizaciones, copias, cifrado, router, navegador y el sistema del móvil.", en: "Updates, backups, encryption, router, browser and your phone’s system.", eu: "Eguneraketak, kopiak, zifratzea, routerra, nabigatzailea eta mugikorraren sistema." },
    short: { es: "Dispositivos", en: "Devices", eu: "Gailuak" },
    title: { es: "Tus dispositivos", en: "Your devices", eu: "Zure gailuak" },
    steps: [
      {
        id: "brave", min: 5, level: 2, url: "https://brave.com",
        title: { es: "Cambia a Brave", en: "Switch to Brave", eu: "Aldatu Brave-ra" },
        how: {
          es: "Bloquea rastreadores y anuncios por defecto y va sobre Chrome, así que tus extensiones siguen funcionando. Tus marcadores se importan en un minuto.",
          en: "It blocks trackers and ads by default and is built on Chrome, so your extensions keep working. Your bookmarks import in a minute.",
          eu: "Jarraitzaileak eta iragarkiak blokeatzen ditu lehenespenez eta Chrome-n oinarritzen da, beraz zure luzapenek funtzionatzen jarraitzen dute. Laster-markak minutu batean inportatzen dira."
        }
      },
      {
        id: "firefox", min: 10, level: 2,
        links: [
          { name: "Firefox", icon: "firefox", url: "https://www.firefox.com/" },
          { name: "uBlock Origin", icon: "ublock", url: "https://addons.mozilla.org/firefox/addon/ublock-origin/" }
        ],
        title: { es: "Cambia a Firefox con uBlock Origin", en: "Switch to Firefox with uBlock Origin", eu: "Aldatu Firefox-era uBlock Origin-ekin" },
        how: {
          es: "Si prefieres Firefox a Brave: instálalo y añade uBlock Origin, que bloquea anuncios y rastreadores. Después, en Ajustes → Privacidad y seguridad, pon la protección contra el rastreo en «Estricta», desmarca la casilla de «Preferencias de publicidad de sitios web» y desmarca todo en «Recopilación y uso de datos de Firefox».",
          en: "If you prefer Firefox to Brave: install it and add uBlock Origin, which blocks ads and trackers. Then, in Settings → Privacy & Security, set tracking protection to «Strict», untick the box under «Website Advertising Preferences» and untick everything under «Firefox Data Collection and Use».",
          eu: "Brave baino Firefox nahiago baduzu: instalatu eta gehitu uBlock Origin, iragarkiak eta jarraitzaileak blokeatzen dituena. Gero, Ezarpenak → Pribatutasuna eta segurtasuna atalean, jarri jarraipenaren aurkako babesa «Zorrotza» moduan, desmarkatu «Webguneen publizitate-hobespenak» ataleko laukia eta desmarkatu dena «Firefoxen datu-bilketa eta erabilera» atalean."
        }
      },
      {
        id: "updates", min: 10, level: 1,
        links: [
          { name: "Windows", icon: "windows", url: "https://support.microsoft.com/windows/update-windows-3c5ae7fc-9fb6-9af1-1984-b5e0412c556a" },
          { name: "Mac", icon: "apple", url: "https://support.apple.com/108382" },
          { name: "Android", icon: "android", url: "https://support.google.com/android/answer/7680439" },
          { name: "iPhone", icon: "apple", url: "https://support.apple.com/118575" }
        ],
        title: { es: "Ten todo actualizado: sistema y apps", en: "Keep everything up to date: system and apps", eu: "Izan dena eguneratuta: sistema eta aplikazioak" },
        how: {
          es: "Las actualizaciones tapan agujeros que ya se están aprovechando. Instala las que tengas pendientes en el ordenador y en el móvil, y actualiza las apps desde su tienda. Para no tener que acordarte, ponlas en automático: cada botón te lleva a cómo hacerlo en ese sistema.",
          en: "Updates close holes that are already being exploited. Install any pending ones on your computer and phone, and update your apps from their store. So you don’t have to remember, turn on automatic updates: each button shows you how on that system.",
          eu: "Eguneraketek dagoeneko aprobetxatzen ari diren zuloak ixten dituzte. Instalatu ordenagailuan eta mugikorrean dituzun eguneraketa guztiak, eta eguneratu aplikazioak beren dendatik. Gogoratu beharrik ez izateko, jarri automatikoan: botoi bakoitzak sistema horretan nola egin erakusten dizu."
        }
      },
      {
        id: "whatsapp-backup", min: 3, level: 1, icon: "whatsapp", url: "https://faq.whatsapp.com/490592613091019",
        title: { es: "Cifra la copia de seguridad de WhatsApp", en: "Encrypt your WhatsApp backup", eu: "Zifratu WhatsAppeko babeskopia" },
        how: {
          es: "Los chats van cifrados, pero la copia en Google Drive o iCloud no, salvo que lo actives: Ajustes → Chats → Copia de seguridad → Copia de seguridad cifrada de extremo a extremo. Guarda bien la contraseña o la clave: sin ella no podrás recuperar la copia.",
          en: "Your chats are encrypted, but the backup on Google Drive or iCloud isn’t unless you turn it on: Settings → Chats → Chat backup → End-to-end encrypted backup. Keep the password or key safe: without it you can’t restore the backup.",
          eu: "Txatak zifratuta doaz, baina Google Driveko edo iCloudeko kopia ez, zuk aktibatzen ez baduzu: Ezarpenak → Txatak → Babeskopia → Muturretik muturrera zifratutako babeskopia. Gorde ondo pasahitza edo gakoa: hori gabe ezin izango duzu kopia berreskuratu."
        }
      },
      {
        id: "permissions", min: 10, level: 1, icon: "android", url: "https://support.google.com/android/answer/9431959",
        platforms: ["android", "ios"],
        title: { es: "Quita a las apps del móvil los permisos que no necesitan", en: "Take away the phone permissions your apps don’t need", eu: "Kendu mugikorreko aplikazioei behar ez dituzten baimenak" },
        how: {
          es: "En Android: Ajustes → Seguridad y privacidad → Privacidad → Gestor de permisos (el nombre cambia algo según el móvil). Repasa Ubicación, Micrófono, Cámara, Contactos y Fotos; en fotos elige «Permitir acceso limitado» para dar solo las que quieras. En iPhone: Ajustes → Privacidad y seguridad.",
          en: "On Android: Settings → Security & privacy → Privacy → Permission manager (the name varies a bit by phone). Go through Location, Microphone, Camera, Contacts and Photos; for photos choose «Allow limited access» to share only the ones you pick. On iPhone: Settings → Privacy & Security.",
          eu: "Android-en: Ezarpenak → Segurtasuna eta pribatutasuna → Pribatutasuna → Baimen-kudeatzailea (izena apur bat aldatzen da mugikorraren arabera). Errepasatu Kokapena, Mikrofonoa, Kamera, Kontaktuak eta Argazkiak; argazkietan aukeratu «Baimendu sarbide mugatua» nahi dituzunak bakarrik emateko. iPhone-n: Ezarpenak → Pribatutasuna eta segurtasuna."
        }
      },
      {
        id: "disk-encryption", min: 15, level: 2,
        platforms: ["windows", "mac", "linux"],
        links: [
          { name: "Windows", icon: "windows", url: "https://support.microsoft.com/windows/device-encryption-in-windows-cf7e2b6f-3e70-4882-9532-18633605b7df" },
          { name: "Mac", icon: "apple", url: "https://support.apple.com/guide/mac-help/mh11785/mac" }
        ],
        title: { es: "Cifra el disco del ordenador", en: "Encrypt your computer’s disk", eu: "Zifratu ordenagailuaren diskoa" },
        how: {
          es: "Si te roban el portátil sin cifrar, pueden leerlo todo sacando el disco. En Windows es «Cifrado de dispositivo» o BitLocker; en Mac, FileVault; en Linux se activa al instalar el sistema (LUKS). Guarda la clave de recuperación fuera del ordenador, por ejemplo en tu gestor de contraseñas.",
          en: "If an unencrypted laptop is stolen, everything on it can be read by taking the disk out. On Windows it’s «Device encryption» or BitLocker; on Mac, FileVault; on Linux you turn it on when installing the system (LUKS). Keep the recovery key off the computer, for example in your password manager.",
          eu: "Zifratu gabeko ordenagailu eramangarria lapurtzen badizute, dena irakur dezakete diskoa aterata. Windowsen «Gailuaren zifratzea» edo BitLocker da; Macen, FileVault; Linuxen sistema instalatzean aktibatzen da (LUKS). Gorde berreskuratze-gakoa ordenagailutik kanpo, adibidez zure pasahitz-kudeatzailean."
        }
      },
      {
        id: "backups", min: 20, level: 2,
        links: [
          { name: "Windows", icon: "windows", url: "https://support.microsoft.com/windows/back-up-your-windows-pc-87a81f8a-78fa-456e-b521-ac0560e32338" },
          { name: "Mac", icon: "apple", url: "https://support.apple.com/104984" },
          { name: "Android", icon: "android", url: "https://support.google.com/android/answer/2819582" },
          { name: "iPhone", icon: "apple", url: "https://support.apple.com/118426" },
          { name: "restic", icon: "restic", url: "https://github.com/restic/restic" }
        ],
        title: { es: "Haz copias de seguridad de lo importante", en: "Back up what matters", eu: "Egin garrantzitsua denaren babeskopiak" },
        how: {
          es: "Fotos, documentos y todo lo que no quieras perder, en al menos dos sitios: por ejemplo, la copia del móvil o del ordenador y un disco externo o tu propio Nextcloud. En el ordenador, restic hace la copia al disco externo cifrada y con versiones anteriores: si pierdes el disco, nadie puede leerlo. Comprueba de vez en cuando que se puede recuperar.",
          en: "Photos, documents and anything you don’t want to lose, in at least two places: for example, your phone or computer backup plus an external drive or your own Nextcloud. On a computer, restic backs up to the external drive encrypted and with older versions: if you lose the drive, nobody can read it. Check now and then that you can actually restore it.",
          eu: "Argazkiak, dokumentuak eta galdu nahi ez duzun guztia, gutxienez bi tokitan: adibidez, mugikorraren edo ordenagailuaren kopia eta kanpoko disko bat edo zure Nextcloud propioa. Ordenagailuan, restic-ek kanpoko diskoan egiten du kopia, zifratuta eta aurreko bertsioekin: diskoa galtzen baduzu, inork ezin du irakurri. Egiaztatu noizean behin berreskura daitekeela."
        }
      },
      {
        id: "restic", min: 45, level: 3, url: "https://github.com/restic/restic",
        platforms: ["windows", "mac", "linux"],
        title: { es: "Ten una copia cifrada fuera de casa", en: "Keep an encrypted backup away from home", eu: "Izan kopia zifratu bat etxetik kanpo" },
        how: {
          es: "Si se te quema la casa o te roban, el disco externo se va con el ordenador. Lo más barato es un segundo disco que dejas en casa de un familiar o en el trabajo y cambias de vez en cuando. Si prefieres que se haga solo, restic puede guardar la copia en un servidor tuyo o en una nube ajena, pagando el espacio (para la mayoría, unos pocos euros al mes); como va cifrada, nadie más puede leerla. Solo sube lo que ha cambiado. Funciona por línea de comandos; si prefieres botones, Backrest le pone una interfaz web. Guarda la contraseña del repositorio en tu gestor de contraseñas: sin ella, la copia no sirve de nada.",
          en: "If your home burns down or gets burgled, the external drive goes with the computer. The cheapest option is a second drive you leave at a relative’s place or at work and swap now and then. If you’d rather have it happen on its own, restic can store the backup on your own server or someone else’s cloud, paying for the space (for most people, a few euros a month); since it’s encrypted, nobody else can read it. It only uploads what changed. It runs from the command line; if you’d rather click buttons, Backrest gives it a web interface. Keep the repository password in your password manager: without it, the backup is useless.",
          eu: "Etxea erretzen bazaizu edo lapurtzen badizute, kanpoko diskoa ordenagailuarekin batera joaten da. Merkeena bigarren disko bat da, senide baten etxean edo lanean uzten duzuna eta noizean behin aldatzen duzuna. Bere kabuz egitea nahiago baduzu, restic-ek zure zerbitzari batean edo besteren hodei batean gorde dezake kopia, lekua ordainduta (gehienentzat, hilean euro gutxi batzuk); zifratuta doanez, beste inork ezin du irakurri. Aldatu dena bakarrik igotzen du. Komando-lerrotik funtzionatzen du; botoiak nahiago badituzu, Backrest-ek web-interfaze bat ematen dio. Gorde biltegiaren pasahitza zure pasahitz-kudeatzailean: hori gabe, kopiak ez du ezertarako balio."
        }
      },
      {
        id: "router", min: 15, level: 2, icon: "incibe", url: "https://www.incibe.es/ciudadania/blog/nueva-guia-como-configurar-el-router-wifi",
        title: { es: "Cambia las contraseñas del router", en: "Change your router’s passwords", eu: "Aldatu routerraren pasahitzak" },
        how: {
          es: "Entra en la configuración del router (suele ser 192.168.1.1, con los datos de la pegatina) y cambia la contraseña de administración y la de la wifi, que vienen de fábrica. Elige WPA3, o WPA2 si no lo tiene, y desactiva el WPS. La guía de INCIBE lo explica paso a paso.",
          en: "Open your router’s settings (usually 192.168.1.1, with the details on the sticker) and change the admin password and the wifi password, which come from the factory. Choose WPA3, or WPA2 if it doesn’t have it, and turn off WPS. INCIBE’s guide (in Spanish) walks you through it.",
          eu: "Sartu routerraren konfigurazioan (normalean 192.168.1.1, pegatinako datuekin) eta aldatu administrazio-pasahitza eta wifiarena, fabrikatik datozenak. Aukeratu WPA3, edo WPA2 ez badu, eta desaktibatu WPSa. INCIBEren gidak urratsez urrats azaltzen du (gaztelaniaz)."
        }
      },
      {
        id: "tor", min: 10, level: 3, url: "https://www.torproject.org/download/",
        title: { es: "Usa Tor cuando no quieras que se sepa qué visitas", en: "Use Tor when you don’t want anyone to know what you visit", eu: "Erabili Tor zer bisitatzen duzun jakiterik nahi ez duzunean" },
        how: {
          es: "Tor Browser oculta a tu proveedor de internet qué webs abres y a esas webs, tu IP. Es más lento, así que guárdalo para cuando lo necesites.",
          en: "Tor Browser hides which sites you open from your internet provider, and your IP from those sites. It’s slower, so keep it for when you need it.",
          eu: "Tor Browser-ek zure interneteko hornitzaileari ezkutatzen dio zein webgune irekitzen dituzun, eta webgune horiei zure IPa. Motelagoa da, beraz, gorde behar duzunerako."
        }
      },
      {
        id: "orbot", min: 10, level: 3, url: "https://orbot.app",
        platforms: ["android", "ios"],
        title: { es: "Pasa por Tor las apps del móvil que elijas", en: "Route the phone apps you choose through Tor", eu: "Pasatu Tor bidez zuk aukeratutako mugikorreko aplikazioak" },
        how: {
          es: "Orbot hace con las apps del móvil lo que Tor Browser con las webs: oculta a tu operador qué apps se conectan y a dónde, y a ellas, tu IP. Está para Android e iPhone; elige solo las apps que lo necesiten, porque va más lento.",
          en: "Orbot does for phone apps what Tor Browser does for websites: it hides from your carrier which apps connect where, and your IP from them. It’s on Android and iPhone; pick only the apps that need it, since it’s slower.",
          eu: "Orbot-ek mugikorreko aplikazioekin Tor Browser-ek webguneekin egiten duena egiten du: zure operadoreari ezkutatzen dio zein aplikazio konektatzen diren eta nora, eta haiei zure IPa. Android eta iPhone-rako dago; aukeratu behar duten aplikazioak bakarrik, motelagoa baita."
        }
      },
      {
        id: "grapheneos", min: 60, level: 3, url: "https://grapheneos.org/install/web",
        platforms: ["android"],
        title: { es: "Cambia a un Android sin Google, si tu móvil lo permite", en: "Switch to a Google-free Android, if your phone allows it", eu: "Aldatu Googlerik gabeko Android batera, mugikorrak uzten badu" },
        how: {
          es: "Si tienes un Google Pixel, GrapheneOS es un Android sin servicios de Google y con más protecciones; se instala desde el navegador y puedes añadir Google Play aislado si alguna app lo necesita. Borra el móvil: haz copia antes. Para otros móviles hay opciones como /e/OS o LineageOS, con menos protecciones.",
          en: "If you have a Google Pixel, GrapheneOS is an Android without Google services and with extra protections; it installs from the browser and you can add a sandboxed Google Play if an app needs it. It wipes the phone: back up first. For other phones there are options like /e/OS or LineageOS, with fewer protections.",
          eu: "Google Pixel bat baduzu, GrapheneOS Googleren zerbitzurik gabeko eta babes gehiagoko Android bat da; nabigatzailetik instalatzen da eta Google Play isolatua gehi dezakezu aplikazioren batek behar badu. Mugikorra ezabatzen du: egin kopia aurretik. Beste mugikorretarako /e/OS edo LineageOS bezalako aukerak daude, babes gutxiagorekin."
        }
      }
    ]
  },
  {
    id: "cleanup",
    desc: { es: "Borra lo que ya tienen de ti.", en: "Delete what they already have on you.", eu: "Ezabatu zutaz dagoeneko dutena." },
    short: { es: "Limpieza", en: "Clean-up", eu: "Garbiketa" },
    title: { es: "Limpieza", en: "Clean-up", eu: "Garbiketa" },
    steps: [
      {
        id: "takeout", min: 5, level: 2, url: "https://takeout.google.com",
        title: { es: "Descarga lo que Google sabe de ti", en: "Download what Google knows about you", eu: "Deskargatu Googlek zutaz dakiena" },
        how: {
          es: "Antes de borrar nada, bájate una copia. Solo el tamaño del archivo ya impresiona.",
          en: "Before deleting anything, grab a copy. The file size alone is eye-opening.",
          eu: "Ezer ezabatu aurretik, jaitsi kopia bat. Fitxategiaren tamainak berak harritzen du."
        }
      },
      {
        id: "autodelete", min: 3, level: 2, url: "https://myactivity.google.com/activitycontrols",
        title: { es: "Activa el borrado automático en Google", en: "Turn on auto-delete in Google", eu: "Aktibatu ezabatze automatikoa Googlen" },
        how: {
          es: "En Controles de actividad, pon el borrado automático a 3 meses para la actividad web, YouTube y el historial de ubicaciones.",
          en: "In Activity controls, set auto-delete to 3 months for web activity, YouTube and location history.",
          eu: "Jarduera-kontroletan, jarri 3 hilabeteko ezabatze automatikoa web-jarduerarako, YouTuberako eta kokapen-historiarako."
        }
      },
      {
        id: "connections", min: 3, level: 1, url: "https://myaccount.google.com/connections",
        title: { es: "Revisa qué apps tienen acceso a tu cuenta", en: "Check which apps can access your account", eu: "Begiratu zein aplikaziok duten zure konturako sarbidea" },
        how: {
          es: "Muchas extensiones y herramientas de IA piden leer tu correo o tu Drive al iniciar sesión con Google. En Conexiones con terceros, quita las que ya no uses. Si usas Microsoft, lo mismo en account.live.com/consent/Manage.",
          en: "Many extensions and AI tools ask to read your email or Drive when you sign in with Google. In Third-party connections, remove the ones you no longer use. On Microsoft, do the same at account.live.com/consent/Manage.",
          eu: "Luzapen eta AA tresna askok zure posta edo Drive irakurtzeko baimena eskatzen dute Googlekin saioa hastean. Hirugarrenen konexioetan, kendu jada erabiltzen ez dituzunak. Microsoft erabiltzen baduzu, gauza bera account.live.com/consent/Manage helbidean."
        }
      },
      {
        id: "justdeleteme", min: 10, level: 2, url: "https://justdeleteme.xyz",
        title: { es: "Borra las cuentas que ya no usas", en: "Delete accounts you no longer use", eu: "Ezabatu erabiltzen ez dituzun kontuak" },
        how: {
          es: "Directorio con el enlace directo para borrar tu cuenta en cientos de servicios, ordenado por dificultad. Empieza por las herramientas de IA que probaste una vez y nunca más.",
          en: "A directory of direct links to delete your account on hundreds of services, rated by difficulty. Start with the AI tools you tried once and never again.",
          eu: "Ehunka zerbitzutan kontua ezabatzeko esteka zuzenen direktorioa, zailtasunaren arabera sailkatuta. Hasi behin probatu eta gehiago erabili ez zenituen AA tresnekin."
        }
      }
    ]
  },
  {
    id: "rights",
    desc: { es: "Cuando un ajuste no basta: pide por el RGPD que borren tus datos.", en: "When a setting isn’t enough: use the GDPR to get your data deleted.", eu: "Ezarpen bat nahikoa ez denean: eskatu DBEOren bidez zure datuak ezabatzeko." },
    short: { es: "Tus derechos", en: "Your rights", eu: "Zure eskubideak" },
    title: { es: "Tus derechos", en: "Your rights", eu: "Zure eskubideak" },
    intro: {
      es: "Con el RGPD puedes pedir a cualquier empresa que te dé, borre o deje de usar tus datos. Es gratis y tienen un mes para responder.",
      en: "Under the GDPR you can ask any company to give you, delete or stop using your data. It's free and they have a month to reply.",
      eu: "DBEOri esker edozein enpresari eska diezaiokezu zure datuak emateko, ezabatzeko edo erabiltzeari uzteko. Doakoa da eta hilabete dute erantzuteko."
    },
    steps: [
      {
        id: "rgpd", min: 15, level: 3, url: "https://www.aepd.es/derechos-y-deberes/conoce-tus-derechos", tool: "rights",
        title: { es: "Pide a una empresa que borre tus datos, y reclama si no responde", en: "Ask a company to delete your data, and complain if it doesn't reply", eu: "Eskatu enpresa bati zure datuak ezabatzeko, eta erreklamatu erantzuten ez badu" },
        how: {
          es: "Rellena el formulario y te sale la carta para su correo de privacidad, con la opción de oponerte a que entrenen IA con tus datos. Si en un mes no responden, el mismo formulario te prepara la reclamación ante la AEPD para su sede electrónica.",
          en: "Fill in the form and you get the letter for their privacy email, with the option to object to your data being used to train AI. If they don't reply within a month, the same form prepares the complaint to Spain's data protection authority (AEPD).",
          eu: "Bete formularioa eta haien pribatutasun-postarako gutuna izango duzu, zure datuekin AA entrena dezaten aurka egiteko aukerarekin. Hilabetean erantzuten ez badute, formulario berak AEPDren aurreko erreklamazioa prestatzen dizu bere egoitza elektronikorako."
        }
      }
    ]
  }
];

// =============================================
// APPS QUE RECOMIENDO
// =============================================
const TOOLS = [
  {
    "id": "security",
    "title": {
      "es": "Cuentas y seguridad",
      "en": "Accounts and security",
      "eu": "Kontuak eta segurtasuna"
    },
    "rows": [
      {
        "label": {
          "es": "Gestor de contraseñas",
          "en": "Password manager",
          "eu": "Pasahitz-kudeatzailea"
        },
        "items": [
          {
            "id": "bitwarden",
            "name": "Bitwarden",
            "url": "https://bitwarden.com/",
            "desc": {
              "es": "Gratis, de código abierto y en todos tus dispositivos.",
              "en": "Free, open source and on all your devices.",
              "eu": "Doakoa, kode irekikoa eta zure gailu guztietan."
            }
          },
          {
            "id": "vaultwarden",
            "name": "Vaultwarden",
            "url": "https://github.com/dani-garcia/vaultwarden",
            "self": true,
            "desc": {
              "es": "Servidor de Bitwarden ligero para alojarlo tú.",
              "en": "A lightweight Bitwarden server you host yourself.",
              "eu": "Zuk zeuk ostatatzeko Bitwarden zerbitzari arina."
            }
          },
          {
            "id": "keepassxc",
            "name": "KeePassXC",
            "url": "https://keepassxc.org/",
            "icon": "offline-pm",
            "desc": {
              "es": "Sin nube: todo en un archivo cifrado en tu ordenador.",
              "en": "No cloud: everything in an encrypted file on your computer.",
              "eu": "Hodeirik gabe: dena fitxategi zifratu batean, zure ordenagailuan."
            }
          }
        ]
      },
      {
        "label": {
          "es": "Segundo factor (2FA)",
          "en": "Two-factor (2FA)",
          "eu": "Bigarren faktorea (2FA)"
        },
        "items": [
          {
            "id": "aegis",
            "name": "Aegis",
            "url": "https://getaegis.app/",
            "platforms": [
              "android"
            ],
            "desc": {
              "es": "Códigos 2FA en Android, con copias de seguridad cifradas.",
              "en": "2FA codes on Android, with encrypted backups.",
              "eu": "2FA kodeak Android-en, babeskopia zifratuekin."
            }
          },
          {
            "id": "2fas",
            "name": "2FAS Auth",
            "url": "https://2fas.com/auth/",
            "platforms": [
              "ios"
            ],
            "desc": {
              "es": "Códigos 2FA en iPhone, sin cuenta y con copia cifrada en iCloud.",
              "en": "2FA codes on iPhone, with no account and an encrypted iCloud backup.",
              "eu": "2FA kodeak iPhone-n, konturik gabe eta iCloud-en kopia zifratuarekin."
            }
          }
        ]
      },
      {
        "label": {
          "es": "Archivos y enlaces sospechosos",
          "en": "Suspicious files and links",
          "eu": "Fitxategi eta esteka susmagarriak"
        },
        "items": [
          {
            "id": "virustotal",
            "name": "VirusTotal",
            "url": "https://www.virustotal.com/gui/home/upload",
            "desc": {
              "es": "Los revisa con decenas de antivirus a la vez.",
              "en": "Checks them with dozens of antivirus engines at once.",
              "eu": "Dozenaka antibirusekin aztertzen ditu aldi berean."
            }
          }
        ]
      }
    ]
  },
  {
    "id": "browsing",
    "title": {
      "es": "Navegar",
      "en": "Browsing",
      "eu": "Nabigatzea"
    },
    "rows": [
      {
        "label": {
          "es": "Navegador",
          "en": "Browser",
          "eu": "Nabigatzailea"
        },
        "items": [
          {
            "id": "brave",
            "name": "Brave",
            "url": "https://brave.com/",
            "desc": {
              "es": "Bloquea rastreadores y anuncios; va sobre Chrome.",
              "en": "Blocks trackers and ads; built on Chrome.",
              "eu": "Jarraitzaileak eta iragarkiak blokeatzen ditu; Chrome-n oinarritua."
            }
          },
          {
            "id": "firefox",
            "name": "Firefox",
            "url": "https://www.firefox.com/",
            "desc": {
              "es": "Con uBlock Origin y la protección contra el rastreo en «Estricta».",
              "en": "With uBlock Origin and tracking protection set to «Strict».",
              "eu": "uBlock Origin-ekin eta jarraipenaren aurkako babesa «Zorrotza» moduan."
            }
          },
          {
            "id": "tor",
            "name": "Tor Browser",
            "url": "https://www.torproject.org/",
            "desc": {
              "es": "Oculta qué webs visitas y desde dónde.",
              "en": "Hides which sites you visit and from where.",
              "eu": "Zein webgune bisitatzen dituzun eta nondik ezkutatzen du."
            }
          },
          {
            "id": "mullvad-browser",
            "name": "Mullvad Browser",
            "url": "https://mullvad.net/en/browser",
            "platforms": [
              "windows",
              "mac",
              "linux"
            ],
            "desc": {
              "es": "Tor Browser sin la red Tor: todos sus usuarios parecen el mismo. Pensado para usarlo con una VPN.",
              "en": "Tor Browser without the Tor network: all its users look the same. Meant to be used with a VPN.",
              "eu": "Tor Browser Tor sarerik gabe: erabiltzaile guztiak berdinak dirudite. VPN batekin erabiltzeko pentsatua."
            }
          },
          {
            "id": "vanadium",
            "name": "Vanadium",
            "url": "https://grapheneos.org/features#vanadium",
            "platforms": [
              "android"
            ],
            "icon": "grapheneos",
            "desc": {
              "es": "El navegador de GrapheneOS: Chromium reforzado.",
              "en": "GrapheneOS’s browser: hardened Chromium.",
              "eu": "GrapheneOS-en nabigatzailea: Chromium indartua."
            }
          }
        ]
      },
      {
        "label": {
          "es": "Bloqueador de anuncios",
          "en": "Ad blocker",
          "eu": "Iragarki-blokeatzailea"
        },
        "items": [
          {
            "id": "ublock",
            "name": "uBlock Origin",
            "url": "https://ublockorigin.com/",
            "desc": {
              "es": "Bloquea anuncios y rastreadores; la versión completa es para Firefox.",
              "en": "Blocks ads and trackers; the full version is for Firefox.",
              "eu": "Iragarkiak eta jarraitzaileak blokeatzen ditu; bertsio osoa Firefox-erako da."
            }
          }
        ]
      },
      {
        "label": {
          "es": "Buscador",
          "en": "Search engine",
          "eu": "Bilatzailea"
        },
        "items": [
          {
            "id": "duckduckgo",
            "name": "DuckDuckGo",
            "url": "https://duckduckgo.com/",
            "desc": {
              "es": "Busca sin guardar tu historial ni hacerte un perfil.",
              "en": "Searches without keeping your history or profiling you.",
              "eu": "Bilatzen du zure historia gorde gabe eta zure profilik egin gabe."
            }
          }
        ]
      },
      {
        "label": {
          "es": "VPN",
          "en": "VPN",
          "eu": "VPN"
        },
        "items": [
          {
            "id": "protonvpn",
            "name": "Proton VPN",
            "url": "https://protonvpn.com/",
            "desc": {
              "es": "Tiene plan gratis sin límite de datos.",
              "en": "Has a free plan with no data cap.",
              "eu": "Datu-mugarik gabeko doako plana du."
            }
          },
          {
            "id": "mullvad",
            "name": "Mullvad",
            "url": "https://mullvad.net/en",
            "desc": {
              "es": "Sin cuenta ni correo: te dan un número y pagas.",
              "en": "No account or email: you get a number and pay.",
              "eu": "Konturik eta postarik gabe: zenbaki bat ematen dizute eta ordaintzen duzu."
            }
          }
        ]
      },
      {
        "label": {
          "es": "Red de casa",
          "en": "Home network",
          "eu": "Etxeko sarea"
        },
        "items": [
          {
            "id": "pihole",
            "name": "Pi-hole",
            "url": "https://pi-hole.net/",
            "self": true,
            "desc": {
              "es": "Bloquea anuncios y rastreadores en toda tu wifi.",
              "en": "Blocks ads and trackers across your whole wifi.",
              "eu": "Iragarkiak eta jarraitzaileak blokeatzen ditu zure wifi osoan."
            }
          },
          {
            "id": "tailscale",
            "name": "Tailscale",
            "url": "https://tailscale.com/",
            "desc": {
              "es": "Entra en tu servidor de casa desde fuera, sin abrir puertos.",
              "en": "Reach your home server from anywhere, without opening ports.",
              "eu": "Sartu zure etxeko zerbitzarian kanpotik, atakarik ireki gabe."
            }
          }
        ]
      }
    ]
  },
  {
    "id": "talk",
    "title": {
      "es": "Comunicarte",
      "en": "Talking to people",
      "eu": "Komunikatzea"
    },
    "rows": [
      {
        "label": {
          "es": "Mensajería",
          "en": "Messaging",
          "eu": "Mezularitza"
        },
        "items": [
          {
            "id": "signal",
            "name": "Signal",
            "url": "https://signal.org/es/",
            "desc": {
              "es": "Chats y llamadas cifrados de extremo a extremo.",
              "en": "End-to-end encrypted chats and calls.",
              "eu": "Muturretik muturrera zifratutako txatak eta deiak."
            }
          },
          {
            "id": "matrix",
            "name": "Matrix",
            "url": "https://matrix.org/",
            "desc": {
              "es": "Red de mensajería abierta y descentralizada.",
              "en": "An open, decentralised messaging network.",
              "eu": "Mezularitza-sare ireki eta deszentralizatua."
            }
          }
        ]
      },
      {
        "label": {
          "es": "Comunidades",
          "en": "Communities",
          "eu": "Komunitateak"
        },
        "items": [
          {
            "id": "element",
            "name": "Element",
            "url": "https://element.io/",
            "desc": {
              "es": "App de Matrix para grupos, en vez de Discord o Slack.",
              "en": "A Matrix app for groups, instead of Discord or Slack.",
              "eu": "Taldeetarako Matrix aplikazioa, Discord edo Slack-en ordez."
            }
          }
        ]
      },
      {
        "label": {
          "es": "Correo",
          "en": "Email",
          "eu": "Posta"
        },
        "items": [
          {
            "id": "protonmail",
            "name": "Proton Mail",
            "url": "https://proton.me/mail",
            "desc": {
              "es": "Correo cifrado, con sede en Suiza.",
              "en": "Encrypted email, based in Switzerland.",
              "eu": "Posta zifratua, Suitzan egoitza duena."
            }
          }
        ]
      },
      {
        "label": {
          "es": "Cliente de correo",
          "en": "Email client",
          "eu": "Posta-bezeroa"
        },
        "items": [
          {
            "id": "k9mail",
            "name": "K-9 Mail",
            "url": "https://k9mail.app/",
            "platforms": [
              "android"
            ],
            "desc": {
              "es": "Para Android; ahora es Thunderbird para Android.",
              "en": "For Android; it’s now Thunderbird for Android.",
              "eu": "Android-erako; orain Android-erako Thunderbird da."
            }
          },
          {
            "id": "thunderbird",
            "name": "Thunderbird",
            "url": "https://www.thunderbird.net/es-ES/",
            "desc": {
              "es": "Para el ordenador, con todas tus cuentas juntas.",
              "en": "For your computer, with all your accounts together.",
              "eu": "Ordenagailurako, zure kontu guztiak batera."
            }
          }
        ]
      },
      {
        "label": {
          "es": "Alias de correo",
          "en": "Email aliases",
          "eu": "Posta-aliasak"
        },
        "items": [
          {
            "id": "simplelogin",
            "name": "SimpleLogin",
            "url": "https://simplelogin.io/",
            "desc": {
              "es": "Una dirección para cada web, reenviada a tu correo.",
              "en": "One address per site, forwarded to your inbox.",
              "eu": "Helbide bat webgune bakoitzeko, zure postara birbidalia."
            }
          },
          {
            "id": "addy",
            "name": "addy.io",
            "url": "https://addy.io/",
            "desc": {
              "es": "Alias ilimitados gratis, aunque llevan tu nombre de usuario. Puedes alojarlo tú.",
              "en": "Unlimited free aliases, though they include your username. You can self-host it.",
              "eu": "Alias mugagabeak doan, baina zure erabiltzaile-izena daramate. Zuk zeuk ostata dezakezu."
            }
          }
        ]
      }
    ]
  },
  {
    "id": "systems",
    "title": {
      "es": "Móvil y ordenador",
      "en": "Phone and computer",
      "eu": "Mugikorra eta ordenagailua"
    },
    "rows": [
      {
        "label": {
          "es": "Sistema del móvil",
          "en": "Phone OS",
          "eu": "Mugikorraren sistema"
        },
        "items": [
          {
            "id": "grapheneos",
            "name": "GrapheneOS",
            "url": "https://grapheneos.org/",
            "platforms": [
              "android"
            ],
            "desc": {
              "es": "Android sin Google y más protegido, para Pixel.",
              "en": "Android without Google and better protected, for Pixel.",
              "eu": "Googlerik gabeko Android babestuagoa, Pixel-erako."
            }
          }
        ]
      },
      {
        "label": {
          "es": "Sistema del ordenador",
          "en": "Computer OS",
          "eu": "Ordenagailuaren sistema"
        },
        "items": [
          {
            "id": "whonix",
            "name": "Whonix",
            "url": "https://www.whonix.org/",
            "platforms": [
              "windows",
              "mac",
              "linux"
            ],
            "desc": {
              "es": "Pasa todo por Tor, dentro de una máquina virtual.",
              "en": "Routes everything through Tor, inside a virtual machine.",
              "eu": "Dena Tor bidez pasatzen du, makina birtual baten barruan."
            }
          }
        ]
      },
      {
        "label": {
          "es": "Tiendas de apps (sin Google Play)",
          "en": "App stores (no Google Play)",
          "eu": "Aplikazio-dendak (Google Play gabe)"
        },
        "items": [
          {
            "id": "aurora",
            "name": "Aurora Store",
            "url": "https://auroraoss.com/",
            "platforms": [
              "android"
            ],
            "desc": {
              "es": "Las apps de Google Play, sin cuenta de Google.",
              "en": "Google Play’s apps, without a Google account.",
              "eu": "Google Play-ko aplikazioak, Google konturik gabe."
            }
          },
          {
            "id": "accrescent",
            "name": "Accrescent",
            "url": "https://accrescent.app/",
            "platforms": [
              "android"
            ],
            "desc": {
              "es": "Tienda centrada en seguridad, la que recomienda GrapheneOS.",
              "en": "A security-focused store, the one GrapheneOS recommends.",
              "eu": "Segurtasunean oinarritutako denda, GrapheneOS-ek gomendatzen duena."
            }
          },
          {
            "id": "droidify",
            "name": "Droid-ify",
            "url": "https://github.com/Droid-ify/client",
            "platforms": [
              "android"
            ],
            "desc": {
              "es": "Apps libres de F-Droid, con una interfaz moderna.",
              "en": "Free apps from F-Droid, with a modern interface.",
              "eu": "F-Droid-eko aplikazio libreak, interfaze moderno batekin."
            }
          },
          {
            "id": "obtainium",
            "name": "Obtainium",
            "url": "https://obtainium.imranr.dev/",
            "platforms": [
              "android"
            ],
            "desc": {
              "es": "Instala y actualiza apps directamente desde GitHub y otras webs.",
              "en": "Installs and updates apps straight from GitHub and other sites.",
              "eu": "Aplikazioak zuzenean GitHub-etik eta beste webgune batzuetatik instalatu eta eguneratzen ditu."
            }
          }
        ]
      },
      {
        "label": {
          "es": "Apps del móvil",
          "en": "Phone apps",
          "eu": "Mugikorreko aplikazioak"
        },
        "items": [
          {
            "id": "exodus",
            "name": "Exodus Privacy",
            "url": "https://exodus-privacy.eu.org/en/page/what/#android-app",
            "platforms": [
              "android"
            ],
            "desc": {
              "es": "Te dice qué rastreadores lleva cada app de Android.",
              "en": "Tells you which trackers each Android app carries.",
              "eu": "Android aplikazio bakoitzak zein jarraitzaile dituen esaten dizu."
            }
          },
          {
            "id": "orbot",
            "name": "Orbot",
            "url": "https://orbot.app/en/",
            "platforms": [
              "android",
              "ios"
            ],
            "desc": {
              "es": "Pasa por Tor las apps que elijas.",
              "en": "Routes the apps you choose through Tor.",
              "eu": "Zuk aukeratutako aplikazioak Tor bidez pasatzen ditu."
            }
          }
        ]
      },
      {
        "label": {
          "es": "Calendario y apps básicas",
          "en": "Calendar and basic apps",
          "eu": "Egutegia eta oinarrizko aplikazioak"
        },
        "items": [
          {
            "id": "fossify",
            "name": "Fossify",
            "url": "https://www.fossify.org/",
            "platforms": [
              "android"
            ],
            "desc": {
              "es": "Calendario, galería, notas… sin anuncios ni rastreadores.",
              "en": "Calendar, gallery, notes… no ads or trackers.",
              "eu": "Egutegia, galeria, oharrak… iragarkirik eta jarraitzailerik gabe."
            }
          }
        ]
      }
    ]
  },
  {
    "id": "files",
    "title": {
      "es": "Tus archivos",
      "en": "Your files",
      "eu": "Zure fitxategiak"
    },
    "rows": [
      {
        "label": {
          "es": "Nube y copias",
          "en": "Cloud and backups",
          "eu": "Hodeia eta kopiak"
        },
        "items": [
          {
            "id": "nextcloud",
            "name": "Nextcloud",
            "url": "https://nextcloud.com/",
            "self": true,
            "desc": {
              "es": "Tu propia nube: archivos, fotos, contactos y copias.",
              "en": "Your own cloud: files, photos, contacts and backups.",
              "eu": "Zure hodei propioa: fitxategiak, argazkiak, kontaktuak eta kopiak."
            }
          },
          {
            "id": "restic",
            "name": "restic",
            "url": "https://github.com/restic/restic",
            "platforms": ["windows", "mac", "linux"],
            "desc": {
              "es": "Copias del ordenador cifradas y con versiones, en un disco, tu servidor o cualquier nube.",
              "en": "Encrypted, versioned computer backups, to a drive, your server or any cloud.",
              "eu": "Ordenagailuaren kopia zifratuak eta bertsiodunak, disko batean, zure zerbitzarian edo edozein hodeitan."
            }
          }
        ]
      },
      {
        "label": {
          "es": "Notas",
          "en": "Notes",
          "eu": "Oharrak"
        },
        "items": [
          {
            "id": "obsidian",
            "name": "Obsidian",
            "url": "https://obsidian.md/",
            "desc": {
              "es": "Notas en archivos de texto, en tu dispositivo.",
              "en": "Notes as text files, on your device.",
              "eu": "Oharrak testu-fitxategietan, zure gailuan."
            }
          },
          {
            "id": "nextcloud-notes",
            "name": "Nextcloud Notes",
            "url": "https://apps.nextcloud.com/apps/notes",
            "icon": "nextcloud",
            "self": true,
            "desc": {
              "es": "Notas en tu Nextcloud, sincronizadas con el móvil.",
              "en": "Notes in your Nextcloud, synced with your phone.",
              "eu": "Oharrak zure Nextcloud-en, mugikorrarekin sinkronizatuta."
            }
          }
        ]
      },
      {
        "label": {
          "es": "Tareas y proyectos",
          "en": "Tasks and projects",
          "eu": "Zereginak eta proiektuak"
        },
        "items": [
          {
            "id": "nextcloud-deck",
            "name": "Nextcloud Deck",
            "url": "https://apps.nextcloud.com/apps/deck",
            "icon": "nextcloud",
            "self": true,
            "desc": {
              "es": "Tableros de tareas, como Trello, en tu Nextcloud.",
              "en": "Task boards, like Trello, in your Nextcloud.",
              "eu": "Zeregin-taulak, Trello bezala, zure Nextcloud-en."
            }
          }
        ]
      },
      {
        "label": {
          "es": "Calendario y contactos",
          "en": "Calendar and contacts",
          "eu": "Egutegia eta kontaktuak"
        },
        "items": [
          {
            "id": "nextcloud-calendar",
            "name": "Nextcloud Calendar",
            "url": "https://apps.nextcloud.com/apps/calendar",
            "icon": "nextcloud",
            "self": true,
            "desc": {
              "es": "Tu calendario en tu Nextcloud, sincronizado con el móvil.",
              "en": "Your calendar in your Nextcloud, synced with your phone.",
              "eu": "Zure egutegia zure Nextcloud-en, mugikorrarekin sinkronizatuta."
            }
          },
          {
            "id": "davx5",
            "name": "DAVx⁵",
            "url": "https://www.davx5.com/",
            "desc": {
              "es": "Sincroniza calendarios y contactos del móvil con tu Nextcloud.",
              "en": "Syncs your phone’s calendars and contacts with your Nextcloud.",
              "eu": "Mugikorreko egutegiak eta kontaktuak zure Nextcloud-ekin sinkronizatzen ditu."
            }
          }
        ]
      },
      {
        "label": {
          "es": "Marcadores",
          "en": "Bookmarks",
          "eu": "Laster-markak"
        },
        "items": [
          {
            "id": "floccus",
            "name": "Floccus",
            "url": "https://floccus.org/",
            "desc": {
              "es": "Sincroniza marcadores entre navegadores con tu Nextcloud.",
              "en": "Syncs bookmarks across browsers using your Nextcloud.",
              "eu": "Laster-markak nabigatzaileen artean sinkronizatzen ditu zure Nextcloud-ekin."
            }
          }
        ]
      },
      {
        "label": {
          "es": "Ofimática",
          "en": "Office suite",
          "eu": "Bulegotika"
        },
        "items": [
          {
            "id": "collabora",
            "name": "Collabora Office",
            "url": "https://www.collaboraonline.com/es/collabora-office/",
            "desc": {
              "es": "Documentos, hojas de cálculo y presentaciones, basada en LibreOffice.",
              "en": "Documents, spreadsheets and slides, based on LibreOffice.",
              "eu": "Dokumentuak, kalkulu-orriak eta aurkezpenak, LibreOffice-n oinarrituta."
            }
          }
        ]
      },
      {
        "label": {
          "es": "Enviar archivos",
          "en": "Sending files",
          "eu": "Fitxategiak bidaltzea"
        },
        "items": [
          {
            "id": "swisstransfer",
            "name": "SwissTransfer",
            "url": "https://www.swisstransfer.com/es",
            "desc": {
              "es": "Hasta 50 GB gratis, con servidores en Suiza.",
              "en": "Up to 50 GB free, with servers in Switzerland.",
              "eu": "50 GB arte doan, Suitzako zerbitzariekin."
            }
          }
        ]
      },
      {
        "label": {
          "es": "Fotos, música y vídeo",
          "en": "Photos, music and video",
          "eu": "Argazkiak, musika eta bideoa"
        },
        "items": [
          {
            "id": "immich",
            "name": "Immich",
            "url": "https://immich.app/",
            "self": true,
            "desc": {
              "es": "Tus fotos, como un Google Fotos propio.",
              "en": "Your photos, like your own Google Photos.",
              "eu": "Zure argazkiak, zure Google Argazkiak bezala."
            }
          },
          {
            "id": "navidrome",
            "name": "Navidrome",
            "url": "https://www.navidrome.org/",
            "self": true,
            "desc": {
              "es": "Tu música, como un Spotify propio.",
              "en": "Your music, like your own Spotify.",
              "eu": "Zure musika, zure Spotify bezala."
            }
          },
          {
            "id": "jellyfin",
            "name": "Jellyfin",
            "url": "https://jellyfin.org/",
            "self": true,
            "desc": {
              "es": "Tus pelis y series, como un Netflix propio.",
              "en": "Your films and shows, like your own Netflix.",
              "eu": "Zure filmak eta telesailak, zure Netflix bezala."
            }
          }
        ]
      }
    ]
  },
  {
    "id": "ludok",
    "title": {
      "es": "Mis apps (Ludok)",
      "en": "My apps (Ludok)",
      "eu": "Nire aplikazioak (Ludok)"
    },
    "desc": {
      "es": "Apps para Android que hago yo: sin cuentas ni anuncios, y tus datos se quedan en tu móvil.",
      "en": "Android apps I make: no accounts or ads, and your data stays on your phone.",
      "eu": "Nik egiten ditudan Android aplikazioak: konturik eta iragarkirik gabe, eta zure datuak zure mugikorrean geratzen dira."
    },
    "rows": [
      {
        "label": {
          "es": "Casa",
          "en": "Home",
          "eu": "Etxea"
        },
        "items": [
          {
            "id": "ludok-home",
            "name": "Ludok Home",
            "url": "https://iamludok.github.io/ludok-apps-web/apps/home/",
            "platforms": [
              "android"
            ],
            "self": true,
            "desc": {
              "es": "Tareas, medicinas, gastos del coche y listas.",
              "en": "Tasks, medicines, car costs and lists.",
              "eu": "Zereginak, botikak, autoaren gastuak eta zerrendak."
            }
          }
        ]
      },
      {
        "label": {
          "es": "Viajes",
          "en": "Travel",
          "eu": "Bidaiak"
        },
        "items": [
          {
            "id": "ludok-been",
            "name": "Ludok Been",
            "url": "https://iamludok.github.io/ludok-apps-web/apps/been/",
            "platforms": [
              "android"
            ],
            "desc": {
              "es": "Los países que has visitado, en un mapa del mundo.",
              "en": "The countries you’ve visited, on a world map.",
              "eu": "Bisitatu dituzun herrialdeak, munduko mapa batean."
            }
          }
        ]
      },
      {
        "label": {
          "es": "Series, pelis y libros",
          "en": "Shows, films and books",
          "eu": "Telesailak, filmak eta liburuak"
        },
        "items": [
          {
            "id": "ludok-time",
            "name": "Ludok Time",
            "url": "https://iamludok.github.io/ludok-apps-web/apps/time/",
            "platforms": [
              "android"
            ],
            "desc": {
              "es": "Todo lo que ves y lees, y cuándo sale lo siguiente.",
              "en": "Everything you watch and read, and when the next one comes out.",
              "eu": "Ikusten eta irakurtzen duzun guztia, eta hurrengoa noiz ateratzen den."
            }
          }
        ]
      },
      {
        "label": {
          "es": "Cartera",
          "en": "Wallet",
          "eu": "Zorroa"
        },
        "items": [
          {
            "id": "ludok-wallet",
            "name": "Ludok Wallet",
            "url": "https://iamludok.github.io/ludok-apps-web/apps/wallet/",
            "platforms": [
              "android"
            ],
            "desc": {
              "es": "Tarjetas de visita, entradas y tu colección de vinilos.",
              "en": "Business cards, tickets and your vinyl collection.",
              "eu": "Bisita-txartelak, sarrerak eta zure binilo-bilduma."
            }
          }
        ]
      },
      {
        "label": {
          "es": "Música",
          "en": "Music",
          "eu": "Musika"
        },
        "items": [
          {
            "id": "ludok-sound",
            "name": "Ludok Sound",
            "url": "https://iamludok.github.io/ludok-apps-web/apps/sound/",
            "platforms": [
              "android"
            ],
            "self": true,
            "desc": {
              "es": "Tu música en tu propio servidor, para escuchar y pinchar.",
              "en": "Your music on your own server, to listen to and DJ.",
              "eu": "Zure musika zure zerbitzari propioan, entzuteko eta jartzeko."
            }
          }
        ]
      }
    ]
  }
];


// En Node (la CLI) se exporta; en el navegador quedan como variables globales.
if (typeof module !== 'undefined') {
  module.exports = { I18N, GROUPS, TOOLS };
}
