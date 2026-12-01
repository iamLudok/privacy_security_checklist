// =============================================
// CONTENIDO DE LA WEB
// =============================================

const I18N = {
  es: {
    docTitle: "Que la IA no entrene con lo tuyo · Privacy Checklist",
    title: "Que la IA no entrene con lo tuyo.",
    subtitle: "Ajustes concretos, con el enlace directo a cada uno, para que tus datos dejen de entrenar modelos ajenos. Empieza por lo básico y sube de nivel cuando quieras.",
    progress: "{n} de {total}",
    remaining: "{min} min",
    allDone: "todo hecho",
    reset: "Empezar de cero",
    checked: "Rutas comprobadas en noviembre de 2026. Los menús cambian: si algo no cuadra, avísame.",
    report: "avisar de un error",
    open: "Abrir",
    markDone: "marcar como hecho",
    levels: ["Lo básico", "Un paso más", "A fondo"],
    levelsLabel: "Nivel",
    levelDone: "Ya tienes «{level}».",
    levelNext: "Pasar a «{next}»",
    levelEmpty: "En este nivel no queda nada que cuente: has marcado todo como «No lo uso».",
    allLevels: "Has completado los tres niveles. Vuelve de vez en cuando: los menús cambian y añadiremos pasos nuevos.",
    toolOpen: "Preparar el texto",
    toolClose: "Cerrar",
    tool: {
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
    metersLabel: "Progreso por bloque",
    unskip: "Sí lo uso",
    resetConfirm: "¿Borrar todo tu progreso?",
    themeLight: "Cambiar a tema claro",
    themeDark: "Cambiar a tema oscuro",
    footer: "Privacy Checklist · 2026 · made by iamLudok"
  },
  en: {
    docTitle: "Don't let AI train on your stuff · Privacy Checklist",
    title: "Don't let AI train on your stuff.",
    subtitle: "Concrete settings, each with a direct link, to stop your data from training other people's models. Start with the basics and level up whenever you like.",
    progress: "{n} of {total}",
    remaining: "{min} min",
    allDone: "all done",
    reset: "Start over",
    checked: "Paths checked in November 2026. Menus change: if something doesn't match, let me know.",
    report: "report a mistake",
    open: "Open",
    markDone: "mark as done",
    levels: ["The basics", "One step further", "In depth"],
    levelsLabel: "Level",
    levelDone: "You've got “{level}” done.",
    levelNext: "Go to “{next}”",
    levelEmpty: "Nothing left to count in this level: you've marked everything as “I don't use it”.",
    allLevels: "You've completed all three levels. Come back now and then: menus change and we'll add new steps.",
    toolOpen: "Prepare the text",
    toolClose: "Close",
    tool: {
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
    metersLabel: "Progress by section",
    unskip: "I do use it",
    resetConfirm: "Clear all your progress?",
    themeLight: "Switch to light theme",
    themeDark: "Switch to dark theme",
    footer: "Privacy Checklist · 2026 · made by iamLudok"
  },
  eu: {
    docTitle: "AAk ez dezala zure datuekin entrenatu · Privacy Checklist",
    title: "AAk ez dezala zure datuekin entrenatu.",
    subtitle: "Ezarpen zehatzak, bakoitza bere esteka zuzenarekin, zure datuekin besteen ereduak entrena ez ditzaten. Hasi oinarrizkoarekin eta igo mailaz nahi duzunean.",
    progress: "{n} / {total}",
    remaining: "{min} min",
    allDone: "dena eginda",
    reset: "Hasieratik hasi",
    checked: "Bideak 2026ko azaroan egiaztatuta. Menuak aldatu egiten dira: zerbait bat ez badator, abisatu.",
    report: "akats baten berri eman",
    open: "Ireki",
    markDone: "egindakotzat markatu",
    levels: ["Oinarrizkoa", "Urrats bat gehiago", "Sakon"],
    levelsLabel: "Maila",
    levelDone: "«{level}» eginda duzu.",
    levelNext: "Joan «{next}» mailara",
    levelEmpty: "Maila honetan ez da ezer geratzen kontatzeko: dena «Ez dut erabiltzen» bezala markatu duzu.",
    allLevels: "Hiru mailak osatu dituzu. Itzuli noizean behin: menuak aldatu egiten dira eta urrats berriak gehituko ditugu.",
    toolOpen: "Testua prestatu",
    toolClose: "Itxi",
    tool: {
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
    metersLabel: "Aurrerapena atalka",
    unskip: "Erabiltzen dut",
    resetConfirm: "Zure aurrerapen guztia ezabatu?",
    themeLight: "Gai argira aldatu",
    themeDark: "Gai ilunera aldatu",
    footer: "Privacy Checklist · 2026 · made by iamLudok"
  }
};

// =============================================
// CHECKLIST DE PRIVACIDAD
// =============================================
const GROUPS = [
  {
    id: "accounts",
    short: { es: "Cuentas", en: "Accounts", eu: "Kontuak" },
    title: { es: "Primero, tus cuentas", en: "First, your accounts", eu: "Lehenik, zure kontuak" },
    steps: [
      {
        id: "pwned", min: 2, level: 1, url: "https://haveibeenpwned.com",
        title: { es: "Mira si tu correo ha salido en una filtración", en: "Check if your email has been in a breach", eu: "Begiratu zure posta filtrazio batean agertu den" },
        how: {
          es: "Mete tu correo. Si aparece, cambia ya la contraseña de esos sitios, empezando por los que comparten contraseña con otros.",
          en: "Enter your email. If it shows up, change the password on those sites now, starting with any that share a password with others.",
          eu: "Sartu zure posta. Agertzen bada, aldatu orain gune horietako pasahitza, beste batzuekin pasahitza partekatzen dutenetatik hasita."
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
        id: "twofa", min: 10, level: 1, url: "https://2fa.directory",
        title: { es: "Activa la verificación en dos pasos", en: "Turn on two-factor authentication", eu: "Aktibatu bi urratseko egiaztapena" },
        how: {
          es: "Empieza por tu correo, que es la llave del resto de cuentas, y sigue con las herramientas de IA que uses. Mejor con una app de autenticación que con SMS. En 2fa.directory ves qué servicios lo permiten.",
          en: "Start with your email, which is the key to every other account, then the AI tools you use. An authenticator app is better than SMS. 2fa.directory shows which services support it.",
          eu: "Hasi zure postarekin, beste kontu guztien giltza baita, eta jarraitu erabiltzen dituzun AA tresnekin. Hobe autentifikazio-aplikazio batekin SMS bidez baino. 2fa.directory-n ikus dezakezu zein zerbitzuk onartzen duten."
        }
      },
      {
        id: "brave", min: 5, level: 2, url: "https://brave.com",
        title: { es: "Cambia a un navegador que bloquee rastreadores", en: "Switch to a browser that blocks trackers", eu: "Aldatu jarraipena blokeatzen duen nabigatzaile batera" },
        how: {
          es: "Brave bloquea rastreadores y anuncios por defecto. Tus marcadores de Chrome se importan en un minuto.",
          en: "Brave blocks trackers and ads by default. Your Chrome bookmarks import in a minute.",
          eu: "Brave-k jarraitzaileak eta iragarkiak blokeatzen ditu lehenespenez. Chrome-ko laster-markak minutu batean inportatzen dira."
        }
      }
    ]
  },
  {
    id: "training",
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
        id: "grok", min: 2, level: 1, url: "https://x.com/settings/grok_settings",
        title: { es: "Grok y X", en: "Grok and X", eu: "Grok eta X" },
        how: {
          es: "En X: Ajustes → Privacidad y seguridad → Grok, y desactiva que usen tus posts. En grok.com: Ajustes → Controles de datos → desactiva la mejora del modelo.",
          en: "On X: Settings → Privacy and safety → Grok, and turn off use of your posts. On grok.com: Settings → Data Controls → turn off “Improve the Model”.",
          eu: "X-en: Ezarpenak → Pribatutasuna eta segurtasuna → Grok, eta desaktibatu zure argitalpenak erabiltzea. grok.com-en: Ezarpenak → Datuen kontrolak → desaktibatu eredua hobetzea."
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
        id: "meta", min: 5, level: 1, url: "https://www.facebook.com/privacy/genai/",
        title: { es: "Facebook e Instagram", en: "Facebook and Instagram", eu: "Facebook eta Instagram" },
        how: {
          es: "En la UE puedes oponerte a que usen tus posts públicos para su IA: rellena el formulario de oposición del Centro de privacidad, uno por cuenta. Fuera de la UE, lo único que funciona es poner la cuenta en privado.",
          en: "In the EU you can object to your public posts being used for their AI: fill in the objection form in the Privacy Center, one per account. Outside the EU, the only thing that works is making your account private.",
          eu: "EBn aurka egin dezakezu zure argitalpen publikoak haien AArako erabiltzeari: bete Pribatutasun Zentroko aurka egiteko formularioa, bat kontu bakoitzeko. EBtik kanpo, kontua pribatu jartzea da funtzionatzen duen gauza bakarra."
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
    short: { es: "IA a diario", en: "Everyday AI", eu: "AA egunero" },
    title: { es: "IA en el día a día", en: "AI in everyday use", eu: "AA egunerokoan" },
    intro: {
      es: "Lo que se queda de ti mientras usas los asistentes: lo que recuerdan, los chats que compartes y lo que pegas en ellos.",
      en: "What stays behind while you use assistants: what they remember, the chats you share and what you paste into them.",
      eu: "Laguntzaileak erabiltzen dituzun bitartean zutaz geratzen dena: gogoratzen dutena, partekatzen dituzun txatak eta itsasten duzuna."
    },
    steps: [
      {
        id: "chatgpt-memory", min: 3, level: 1, url: "https://chatgpt.com/#settings/Personalization",
        title: { es: "Mira qué recuerda ChatGPT de ti", en: "See what ChatGPT remembers about you", eu: "Begiratu zer gogoratzen duen ChatGPTk zutaz" },
        how: {
          es: "Ajustes → Personalización → Memoria: borra lo que no quieras que sepa. Si prefieres que no recuerde nada, desactiva las memorias guardadas. Ojo: borrar un chat no borra lo que recordó de él.",
          en: "Settings → Personalization → Memory: delete anything you don't want it to know. To stop it remembering altogether, turn off saved memories. Note: deleting a chat doesn't delete what it remembered from it.",
          eu: "Ezarpenak → Pertsonalizazioa → Memoria: ezabatu jakitea nahi ez duzuna. Ezer gogoratzea nahi ez baduzu, desaktibatu gordetako memoriak. Kontuz: txat bat ezabatzeak ez du ezabatzen hartatik gogoratu zuena."
        }
      },
      {
        id: "shared-links", min: 2, level: 1, url: "https://chatgpt.com/#settings/DataControls",
        title: { es: "Borra los chats que compartiste con enlace", en: "Delete chats you shared by link", eu: "Ezabatu estekarekin partekatu zenituen txatak" },
        how: {
          es: "Ajustes → Controles de datos → Enlaces compartidos → Gestionar. Cualquiera con el enlace puede leerlos y no caducan; en 2025 miles de chats compartidos acabaron en Google.",
          en: "Settings → Data controls → Shared links → Manage. Anyone with the link can read them and they never expire; in 2025 thousands of shared chats ended up on Google.",
          eu: "Ezarpenak → Datuen kontrolak → Partekatutako estekak → Kudeatu. Esteka duen edonork irakur ditzake eta ez dira iraungitzen; 2025ean partekatutako milaka txat Googlen agertu ziren."
        }
      },
      {
        id: "temporary", min: 1, level: 1, url: "https://chatgpt.com/?temporary-chat=true",
        title: { es: "Usa el chat temporal para lo delicado", en: "Use temporary chat for sensitive things", eu: "Erabili txat tenporala gai delikatuetarako" },
        how: {
          es: "ChatGPT y Gemini tienen chat temporal, y Claude, el de incógnito (el icono del fantasma): no queda en tu historial ni lo usan para recordar cosas de ti. Aun así lo guardan unos días por seguridad.",
          en: "ChatGPT and Gemini have temporary chat, and Claude has incognito (the ghost icon): it stays out of your history and isn't used to remember things about you. They still keep it for a few days for safety.",
          eu: "ChatGPTk eta Geminik txat tenporala dute, eta Claudek ezkutukoa (mamuaren ikonoa): ez da zure historian geratzen eta ez dute zutaz gauzak gogoratzeko erabiltzen. Hala ere, egun batzuz gordetzen dute segurtasunagatik."
        }
      },
      {
        id: "sensitive", min: 1, level: 1, habit: true,
        title: { es: "No pegues lo que no darías a un desconocido", en: "Don't paste what you wouldn't give a stranger", eu: "Ez itsatsi ezezagun bati emango ez zeniokeena" },
        how: {
          es: "DNI, contraseñas, informes médicos, datos de clientes o de otras personas. Si lo necesitas, quita antes nombres y números, o usa una IA en tu ordenador (nivel «A fondo»).",
          en: "ID numbers, passwords, medical reports, client data or other people's data. If you need to, remove names and numbers first, or use AI on your own computer (“In depth” level).",
          eu: "NANa, pasahitzak, txosten medikoak, bezeroen edo beste pertsona batzuen datuak. Behar baduzu, kendu aurretik izenak eta zenbakiak, edo erabili AA zure ordenagailuan («Sakon» maila)."
        }
      },
      {
        id: "gemini-memory", min: 3, level: 2, url: "https://gemini.google.com/saved-info",
        title: { es: "Revisa lo que Gemini sabe de ti", en: "Check what Gemini knows about you", eu: "Berrikusi Geminik zutaz dakiena" },
        how: {
          es: "Ajustes → Contexto personal: borra la información guardada y, si no quieres que tire de tus conversaciones antiguas, desactiva el uso de tus chats anteriores.",
          en: "Settings → Personal context: delete saved info and, if you don't want it drawing on old conversations, turn off your past chats.",
          eu: "Ezarpenak → Testuinguru pertsonala: ezabatu gordetako informazioa eta, elkarrizketa zaharrak erabiltzea nahi ez baduzu, desaktibatu aurreko txatak erabiltzea."
        }
      },
      {
        id: "claude-memory", min: 2, level: 2, url: "https://claude.ai/settings",
        title: { es: "Revisa la memoria de Claude", en: "Check Claude's memory", eu: "Berrikusi Clauderen memoria" },
        how: {
          es: "Ajustes → Memoria: mira lo que ha guardado de ti y desactiva «Buscar y consultar chats» si no quieres que use conversaciones antiguas.",
          en: "Settings → Memory: see what it has saved about you and turn off “Search and reference chats” if you don't want it using old conversations.",
          eu: "Ezarpenak → Memoria: begiratu zutaz gorde duena eta desaktibatu txatak bilatzeko eta kontsultatzeko aukera elkarrizketa zaharrak erabiltzea nahi ez baduzu."
        }
      },
      {
        id: "extensions", min: 5, level: 2,
        title: { es: "Quita las extensiones con IA que no uses", en: "Remove AI extensions you don't use", eu: "Kendu erabiltzen ez dituzun AA luzapenak" },
        how: {
          es: "Las que resumen páginas o te escriben correos suelen poder leer todo lo que ves en el navegador. Abre la página de extensiones de tu navegador y quita las que no uses o no reconozcas.",
          en: "Extensions that summarise pages or write emails can usually read everything you see in the browser. Open your browser's extensions page and remove any you don't use or recognise.",
          eu: "Orriak laburtzen dituztenek edo mezuak idazten dizkizutenek nabigatzailean ikusten duzun guztia irakur dezakete normalean. Ireki zure nabigatzailearen luzapenen orria eta kendu erabiltzen edo ezagutzen ez dituzunak."
        }
      },
      {
        id: "recall", min: 3, level: 3, url: "https://support.microsoft.com/windows/d404f672-7647-41e5-886c-a3c59680af15",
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
    id: "cleanup",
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
    short: { es: "Tus derechos", en: "Your rights", eu: "Zure eskubideak" },
    title: { es: "Tus derechos", en: "Your rights", eu: "Zure eskubideak" },
    intro: {
      es: "Con el RGPD puedes pedir a cualquier empresa que te dé, borre o deje de usar tus datos. Es gratis y tienen un mes para responder.",
      en: "Under the GDPR you can ask any company to give you, delete or stop using your data. It's free and they have a month to reply.",
      eu: "DBEOri esker edozein enpresari eska diezaiokezu zure datuak emateko, ezabatzeko edo erabiltzeari uzteko. Doakoa da eta hilabete dute erantzuteko."
    },
    steps: [
      {
        id: "rgpd", min: 10, level: 2, url: "https://www.aepd.es/derechos-y-deberes/conoce-tus-derechos", tool: "rgpd",
        title: { es: "Pide a una empresa tus datos, o que los borre", en: "Ask a company for your data, or to delete it", eu: "Eskatu enpresa bati zure datuak, edo ezabatzeko" },
        how: {
          es: "Rellena el formulario y te sale la carta lista para enviar a su correo de privacidad. Incluye la opción de oponerte a que entrenen IA con tus datos.",
          en: "Fill in the form and you get a letter ready to send to their privacy email. It includes the option to object to your data being used to train AI.",
          eu: "Bete formularioa eta gutuna prest izango duzu haien pribatutasun-postara bidaltzeko. Zure datuekin AA entrena dezaten aurka egiteko aukera barne."
        }
      },
      {
        id: "aepd", min: 15, level: 3, url: "https://sedeagpd.gob.es/sede-electronica-web/", tool: "aepd",
        title: { es: "Si no te responden en un mes, reclama ante la AEPD", en: "No reply within a month? Complain to the AEPD", eu: "Hilabetean erantzunik ez? Erreklamatu AEPDren aurrean" },
        how: {
          es: "La Agencia Española de Protección de Datos tramita las reclamaciones gratis. Prepara aquí el texto con las fechas de tu solicitud y preséntalo en su sede electrónica.",
          en: "Spain's data protection authority handles complaints for free. Prepare the text here with your request's dates and file it on their website. Outside Spain, your country's authority does the same.",
          eu: "Datuak Babesteko Espainiako Agentziak doan izapidetzen ditu erreklamazioak. Prestatu hemen testua zure eskaeraren datekin eta aurkeztu bere egoitza elektronikoan."
        }
      }
    ]
  },
  {
    id: "local",
    short: { es: "IA en local", en: "Local AI", eu: "AA lokala" },
    title: { es: "IA sin salir de tu ordenador", en: "AI that stays on your computer", eu: "Zure ordenagailutik irten gabeko AA" },
    steps: [
      {
        id: "ollama", min: 15, level: 3, url: "https://ollama.com",
        title: { es: "Ten un modelo en tu propio ordenador", en: "Run a model on your own computer", eu: "Izan eredu bat zure ordenagailuan" },
        how: {
          es: "Ollama ejecuta modelos abiertos en local. Para lo que no quieres que salga de tu máquina: documentos del trabajo, temas de salud, datos de otras personas.",
          en: "Ollama runs open models locally. For anything you don't want leaving your machine: work documents, health questions, other people's data.",
          eu: "Ollamak eredu irekiak lokalean exekutatzen ditu. Zure makinatik irtetea nahi ez duzunerako: laneko dokumentuak, osasun-gaiak, beste pertsona batzuen datuak."
        }
      }
    ]
  }
];

// En Node (la CLI) se exporta; en el navegador quedan como variables globales.
if (typeof module !== 'undefined') {
  module.exports = { I18N, GROUPS };
}
