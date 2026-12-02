// =============================================
// CARTAS RGPD Y RECLAMACIONES ANTE LA AEPD
// Funciones puras: reciben los datos y devuelven { subject, body }.
// Las usan la web (tools.js) y la CLI (cli/index.js).
// Los textos legales salen de las plantillas de Huella Digital.
//
// Datos que reciben (todos opcionales; si falta algo, sale un [MARCADOR]):
//   nombre, email, servicio, empresa, usuario,
//   art15, art17, art21 (booleanos), ai (booleano), letterLang ('es' | 'en'),
//   enviada, respondida ('AAAA-MM-DD'), contacto, respuesta ('none' | 'partial'),
//   today (Date; por defecto, hoy)
// =============================================

const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

function fechaLarga(d, lang) {
  return lang === 'en'
    ? `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`
    : `${d.getDate()} de ${MESES[d.getMonth()]} de ${d.getFullYear()}`;
}

// «2026-11-30» del <input type="date"> a fecha local, sin desfase de zona horaria.
function parseDate(str) {
  if (!str) return null;
  const [y, m, d] = str.split('-').map(Number);
  return new Date(y, m - 1, d);
}

// Un mes después; si ese día no existe (31 oct → nov), el último día del mes.
function plusOneMonth(d) {
  const lastDay = new Date(d.getFullYear(), d.getMonth() + 2, 0).getDate();
  return new Date(d.getFullYear(), d.getMonth() + 1, Math.min(d.getDate(), lastDay));
}

function joinList(items, lang) {
  if (items.length === 1) return items[0];
  return items.slice(0, -1).join(', ') + (lang === 'en' ? ' and ' : ' y ') + items[items.length - 1];
}


// Lo que no venga se toma de aquí (texto vacío = sale el [MARCADOR]).
const LETTER_DEFAULTS = {
  nombre: '', email: '', servicio: '', empresa: '', usuario: '',
  art15: false, art17: false, art21: false, ai: true, letterLang: 'es',
  enviada: '', contacto: '', respuesta: 'none', respondida: ''
};
const withDefaults = d => ({ ...LETTER_DEFAULTS, ...Object.fromEntries(Object.entries(d || {}).filter(([, v]) => v !== undefined && v !== null)) });

function selectedArticles(d) {
  return [15, 17, 21].filter(a => d['art' + a]);
}

// =============================================
// TEXTOS DE LAS CARTAS
// =============================================
const LETTER = {
  es: {
    ph: { nombre: '[TU NOMBRE COMPLETO]', email: '[TU CORREO]', servicio: '[SERVICIO]', ids: '[TU CORREO O NOMBRE DE USUARIO EN EL SERVICIO]' },
    rightNames: { 15: 'acceso', 17: 'supresión', 21: 'oposición' },
    subject(arts, servicio) {
      if (arts.length === 1) {
        return {
          15: 'Solicitud de acceso a mis datos personales (art. 15 RGPD)',
          17: 'Solicitud de supresión de mis datos personales (art. 17 RGPD)',
          21: 'Oposición al tratamiento de mis datos personales (art. 21 RGPD)'
        }[arts[0]] + ` – ${servicio}`;
      }
      return `Ejercicio de los derechos de ${joinList(arts.map(a => this.rightNames[a]), 'es')} (arts. ${joinList(arts.map(String), 'es')} RGPD) – ${servicio}`;
    },
    opening: (empresa) => `A la atención del Delegado de Protección de Datos / responsable del tratamiento de ${empresa}:`,
    intro: (nombre, email, plural, servicio) =>
      `${nombre}, con dirección de correo electrónico ${email}, por medio del presente escrito ejerzo ${plural ? 'los derechos que se indican' : 'el derecho que se indica'} a continuación, conforme al Reglamento (UE) 2016/679 General de Protección de Datos (RGPD) y a la Ley Orgánica 3/2018, de Protección de Datos Personales y garantía de los derechos digitales (LOPDGDD), en relación con el servicio ${servicio}.`,
    idsTitle: 'Datos que permiten identificarme en sus sistemas:',
    idEmail: e => `Correo electrónico asociado: ${e}`,
    idUser: u => `Nombre de usuario: ${u}`,
    art15: (ai) => [
      'DERECHO DE ACCESO (art. 15 RGPD)',
      '',
      'Solicito que me confirmen si están tratando datos personales que me conciernen y, en tal caso, que me faciliten:',
      '  a) Una copia de todos mis datos personales objeto de tratamiento (art. 15.3 RGPD), preferiblemente en un formato electrónico de uso común.',
      '  b) Los fines del tratamiento y la base jurídica de cada uno.',
      '  c) Las categorías de datos personales que tratan.',
      '  d) Los destinatarios o categorías de destinatarios a los que se han comunicado o se comunicarán mis datos, en particular los de terceros países u organizaciones internacionales, y las garantías adecuadas aplicadas a esas transferencias (art. 46 RGPD).',
      '  e) El plazo previsto de conservación de mis datos o, si no es posible, los criterios utilizados para determinarlo.',
      '  f) El origen de los datos, cuando no se hayan obtenido directamente de mí.',
      '  g) La existencia de decisiones automatizadas, incluida la elaboración de perfiles (art. 22 RGPD), con información significativa sobre la lógica aplicada y sus consecuencias previstas.',
      ...(ai ? ['  h) Si mis datos personales se han utilizado para entrenar, ajustar o evaluar modelos de inteligencia artificial y, en tal caso, qué datos, para qué modelos y con qué base jurídica.'] : [])
    ],
    art17: (with21) => [
      'DERECHO DE SUPRESIÓN (art. 17 RGPD)',
      '',
      `Solicito la supresión sin dilación indebida de todos mis datos personales y, en su caso, de mi cuenta, porque ya no son necesarios para los fines para los que se recogieron (art. 17.1.a), retiro el consentimiento en que pudiera basarse su tratamiento (art. 17.1.b)${with21 ? ' y me opongo a su tratamiento en los términos del apartado siguiente (art. 17.1.c)' : ''}.`,
      '',
      'Les solicito asimismo que:',
      '  - Comuniquen la supresión a cada uno de los destinatarios a los que hayan comunicado mis datos (art. 19 RGPD) y me indiquen quiénes son.',
      '  - Si han hecho públicos mis datos, adopten medidas razonables para informar a otros responsables que los estén tratando de que he solicitado la supresión de cualquier enlace, copia o réplica (art. 17.2 RGPD).',
      '  - Me confirmen por escrito la supresión efectiva. Si alguna obligación legal les impide suprimir parte de los datos, les ruego que me indiquen cuáles, la norma que lo exige y el plazo de conservación, y que los bloqueen conforme al artículo 32 de la LOPDGDD.'
    ],
    art21: (ai) => [
      'DERECHO DE OPOSICIÓN (art. 21 RGPD)',
      '',
      'Me opongo al tratamiento de mis datos personales:',
      '  - Basado en su interés legítimo o en el interés público (art. 21.1 RGPD), por motivos relacionados con mi situación particular: no he consentido ni deseo que se sigan tratando mis datos, por lo que deben dejar de tratarlos salvo que acrediten motivos legítimos imperiosos que prevalezcan sobre mis intereses, derechos y libertades.',
      ...(ai ? ['  - Para entrenar, ajustar o mejorar modelos de inteligencia artificial, incluidos los modelos generativos, ya sea directamente o a través de terceros. Les pido que excluyan mis datos de cualquier conjunto de datos de entrenamiento, presente o futuro, y que me confirmen si ya se han utilizado con ese fin.'] : []),
      '  - Con fines de mercadotecnia directa, incluida la elaboración de perfiles relacionada con ella (art. 21.2 y 21.3 RGPD). Este derecho es incondicional: les pido que dejen de enviarme comunicaciones comerciales por cualquier medio, también las previstas en el artículo 21 de la Ley 34/2002 (LSSI), y que no cedan mis datos a terceros con ese fin.'
    ],
    closing: [
      'Les recuerdo que, de acuerdo con el artículo 12.3 del RGPD, deben responder a esta solicitud sin dilación indebida y, en cualquier caso, en el plazo de un mes desde su recepción, y que el ejercicio de estos derechos es gratuito (art. 12.5 RGPD). Si tienen dudas razonables sobre mi identidad, pueden solicitarme únicamente la información adicional necesaria para confirmarla (art. 12.6 RGPD).',
      '',
      'Si no recibo respuesta en ese plazo, o la respuesta no es satisfactoria, presentaré una reclamación ante la Agencia Española de Protección de Datos (art. 77 RGPD).',
      '',
      'Ruego me confirmen la recepción de este escrito.',
      '',
      'Atentamente,'
    ]
  },
  en: {
    ph: { nombre: '[YOUR FULL NAME]', email: '[YOUR EMAIL]', servicio: '[SERVICE]', ids: '[YOUR EMAIL OR USERNAME ON THE SERVICE]' },
    rightNames: { 15: 'access', 17: 'erasure', 21: 'objection' },
    subject(arts, servicio) {
      if (arts.length === 1) {
        return {
          15: 'Subject access request (Art. 15 GDPR)',
          17: 'Request for erasure of my personal data (Art. 17 GDPR)',
          21: 'Objection to the processing of my personal data (Art. 21 GDPR)'
        }[arts[0]] + ` – ${servicio}`;
      }
      return `Exercise of the rights of ${joinList(arts.map(a => this.rightNames[a]), 'en')} (Arts. ${joinList(arts.map(String), 'en')} GDPR) – ${servicio}`;
    },
    opening: (empresa) => `To the Data Protection Officer / data controller of ${empresa}:`,
    intro: (nombre, email, plural, servicio) =>
      `I, ${nombre}, with email address ${email}, hereby exercise the ${plural ? 'rights set out' : 'right set out'} below under Regulation (EU) 2016/679, the General Data Protection Regulation (GDPR), in relation to the service ${servicio}.`,
    idsTitle: 'Information that identifies me in your systems:',
    idEmail: e => `Associated email address: ${e}`,
    idUser: u => `Username: ${u}`,
    art15: (ai) => [
      'RIGHT OF ACCESS (Art. 15 GDPR)',
      '',
      'Please confirm whether you are processing personal data concerning me and, if so, provide me with:',
      '  a) A copy of all my personal data undergoing processing (Art. 15(3) GDPR), preferably in a commonly used electronic format.',
      '  b) The purposes of the processing and the legal basis for each.',
      '  c) The categories of personal data concerned.',
      '  d) The recipients or categories of recipients to whom my data have been or will be disclosed, in particular recipients in third countries or international organisations, and the appropriate safeguards for such transfers (Art. 46 GDPR).',
      '  e) The envisaged period for which my data will be stored or, if not possible, the criteria used to determine that period.',
      '  f) The source of the data, where they were not collected from me.',
      '  g) The existence of automated decision-making, including profiling (Art. 22 GDPR), with meaningful information about the logic involved and the envisaged consequences.',
      ...(ai ? ['  h) Whether my personal data have been used to train, fine-tune or evaluate artificial intelligence models and, if so, which data, for which models and on what legal basis.'] : [])
    ],
    art17: (with21) => [
      'RIGHT TO ERASURE (Art. 17 GDPR)',
      '',
      `I request the erasure without undue delay of all my personal data and, where applicable, my account, because they are no longer necessary for the purposes for which they were collected (Art. 17(1)(a)), I withdraw any consent on which the processing may be based (Art. 17(1)(b))${with21 ? ' and I object to the processing as set out in the next section (Art. 17(1)(c))' : ''}.`,
      '',
      'I also ask that you:',
      '  - Communicate the erasure to each recipient to whom my data have been disclosed (Art. 19 GDPR) and tell me who they are.',
      '  - If you have made my data public, take reasonable steps to inform other controllers processing them that I have requested the erasure of any links, copies or replications (Art. 17(2) GDPR).',
      '  - Confirm the erasure to me in writing. If a legal obligation prevents you from erasing part of the data, please tell me which data, the law that requires it and the retention period.'
    ],
    art21: (ai) => [
      'RIGHT TO OBJECT (Art. 21 GDPR)',
      '',
      'I object to the processing of my personal data:',
      '  - Based on your legitimate interests or the public interest (Art. 21(1) GDPR), on grounds relating to my particular situation: I have not consented to and do not wish the processing to continue, so you must stop unless you demonstrate compelling legitimate grounds that override my interests, rights and freedoms.',
      ...(ai ? ['  - For training, fine-tuning or improving artificial intelligence models, including generative models, whether directly or through third parties. Please exclude my data from any present or future training dataset and confirm whether they have already been used for that purpose.'] : []),
      '  - For direct marketing purposes, including related profiling (Art. 21(2) and (3) GDPR). This right is unconditional: please stop sending me commercial communications by any means and do not share my data with third parties for that purpose.'
    ],
    closing: [
      'Under Article 12(3) GDPR, you must respond to this request without undue delay and in any event within one month of receipt, and exercising these rights is free of charge (Art. 12(5) GDPR). If you have reasonable doubts about my identity, you may request only the additional information necessary to confirm it (Art. 12(6) GDPR).',
      '',
      'If I do not receive a reply within that period, or the reply is unsatisfactory, I will lodge a complaint with the competent data protection supervisory authority (Art. 77 GDPR).',
      '',
      'Please confirm receipt of this letter.',
      '',
      'Yours faithfully,'
    ]
  }
};

function buildRequest(d) {
  d = withDefaults(d);
  const L = LETTER[d.letterLang];
  const arts = selectedArticles(d);
  const nombre = d.nombre.trim() || L.ph.nombre;
  const email = d.email.trim() || L.ph.email;
  const servicio = d.servicio.trim() || L.ph.servicio;
  const empresa = d.empresa.trim() || servicio;
  const ids = [];
  if (d.email.trim()) ids.push(L.idEmail(d.email.trim()));
  if (d.usuario.trim()) ids.push(L.idUser(d.usuario.trim()));
  if (!ids.length) ids.push(L.ph.ids);

  const sections = [];
  if (d.art15) sections.push(L.art15(d.ai));
  if (d.art17) sections.push(L.art17(d.art21));
  if (d.art21) sections.push(L.art21(d.ai));
  // Con varios derechos, cada sección va numerada.
  if (sections.length > 1) sections.forEach((s, i) => { s[0] = `${i + 1}. ${s[0]}`; });

  const body = [
    L.opening(empresa),
    '',
    L.intro(nombre, email, arts.length > 1, servicio),
    '',
    L.idsTitle,
    ...ids.map(i => `  - ${i}`),
    ...sections.flatMap(s => ['', ...s]),
    '',
    ...L.closing,
    '',
    nombre,
    fechaLarga(d.today || new Date(), d.letterLang)
  ].join('\n');

  return { subject: L.subject(arts, servicio), body };
}

// La reclamación va siempre en castellano: es para la AEPD.
function buildComplaint(d) {
  d = withDefaults(d);
  const L = LETTER.es;
  const arts = selectedArticles(d);
  const nombre = d.nombre.trim() || L.ph.nombre;
  const email = d.email.trim() || L.ph.email;
  const servicio = d.servicio.trim() || L.ph.servicio;
  const empresa = d.empresa.trim() || servicio;
  const contacto = d.contacto.trim();
  const enviadaD = parseDate(d.enviada);
  const enviada = enviadaD ? fechaLarga(enviadaD, 'es') : '[FECHA DE ENVÍO]';
  const vencimiento = enviadaD ? fechaLarga(plusOneMonth(enviadaD), 'es') : '[FECHA DE VENCIMIENTO]';
  const respondidaD = d.respuesta === 'partial' ? parseDate(d.respondida) : null;
  const plural = arts.length > 1;
  const derechos = joinList(arts.map(a => L.rightNames[a]), 'es');
  const derechosTexto = `${plural ? 'los derechos' : 'el derecho'} de ${derechos} (art${plural ? 's' : ''}. ${joinList(arts.map(String), 'es')} RGPD)`;
  const hoy = fechaLarga(d.today || new Date(), 'es');

  const body = [
    'RECLAMACIÓN ANTE LA AGENCIA ESPAÑOLA DE PROTECCIÓN DE DATOS',
    '(Texto base para la sede electrónica: https://sedeagpd.gob.es, apartado «Presentar una reclamación»)',
    '',
    'DATOS DE LA PERSONA RECLAMANTE',
    `  Nombre y apellidos: ${nombre}`,
    `  Correo electrónico: ${email}`,
    '',
    'ENTIDAD RECLAMADA',
    `  ${empresa}${empresa !== servicio ? ` (servicio ${servicio})` : ''}`,
    ...(contacto ? ['', `  Contacto de privacidad utilizado: ${contacto}`] : []),
    '',
    'HECHOS',
    `  1. El ${enviada} ejercí ante ${empresa} ${derechosTexto}, mediante escrito dirigido a ${contacto || 'su contacto de protección de datos'}.`,
    `  2. El plazo de un mes previsto en el artículo 12.3 del RGPD venció el ${vencimiento}.`,
    `  3. ${d.respuesta === 'partial'
      ? `La respuesta recibida el ${respondidaD ? fechaLarga(respondidaD, 'es') : '[FECHA DE LA RESPUESTA]'} no atiende mi solicitud de forma completa.`
      : `A fecha de hoy, ${hoy}, no he recibido respuesta.`}`,
    '',
    'FUNDAMENTOS',
    `  Artículos 12, ${arts.join(', ')} y 77 del Reglamento (UE) 2016/679 (RGPD) y artículos 12 y siguientes y 64 de la Ley Orgánica 3/2018 (LOPDGDD).`,
    '',
    'SOLICITO',
    `  Que se admita esta reclamación, se tramite el procedimiento correspondiente y se requiera a ${empresa} para que atienda los derechos ejercidos, sin perjuicio de las demás medidas que la Agencia considere oportunas.`,
    '',
    'DOCUMENTACIÓN QUE SE ADJUNTA',
    `  - Copia de la solicitud enviada el ${enviada}.`,
    '  - Justificante del envío (correo enviado con fecha y destinatario, o acuse de recibo).',
    ...(d.respuesta === 'partial' ? ['  - Copia de la respuesta recibida.'] : [])
  ].join('\n');

  return { subject: `Reclamación por desatención ${plural ? 'de los derechos' : 'del derecho'} de ${derechos} – ${empresa}`, body };
}


// En Node (la CLI) se exporta; en el navegador quedan como funciones globales.
if (typeof module !== 'undefined') {
  module.exports = { buildRequest, buildComplaint, selectedArticles, plusOneMonth, parseDate, LETTER_DEFAULTS };
}
