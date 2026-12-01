// =============================================
// FORMULARIOS DEL GENERADOR (web)
// Todo se genera en el navegador: no se guarda ni se envía nada.
// Los textos de las cartas están en letters.js.
// =============================================

// Lo que la persona escribe en los formularios. Solo en memoria: al recargar, desaparece.
const toolData = {
  nombre: '', email: '', servicio: '', empresa: '', usuario: '', emailEmpresa: '',
  art15: true, art17: true, art21: false, ai: true, letterLang: 'es',
  enviada: '', contacto: '', respuesta: 'none', respondida: '',
  // Qué se prepara: la carta a la empresa ('rgpd') o la reclamación ante la AEPD ('aepd').
  mode: 'rgpd'
};

const escAttr = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

// =============================================
// FORMULARIOS
// =============================================
function toolHtml() {
  const kind = toolData.mode;
  const T = t().tool;
  const v = k => escAttr(toolData[k]);
  const field = (name, label, attrs = '') =>
    `<label class="field"><span>${label}</span><input name="${name}" value="${v(name)}" ${attrs}></label>`;
  const check = (name, label) =>
    `<label class="opt"><input type="checkbox" name="${name}"${toolData[name] ? ' checked' : ''}><span>${label}</span></label>`;
  const radio = (name, value, label) =>
    `<label class="opt"><input type="radio" name="${name}" value="${value}"${toolData[name] === value ? ' checked' : ''}><span>${label}</span></label>`;

  return `
  <div class="tool" data-tool="${kind}">
    <fieldset class="opts mode">
      <legend>${T.mode}</legend>
      ${radio('mode', 'rgpd', T.modeLetter)}
      ${radio('mode', 'aepd', T.modeComplaint)}
    </fieldset>
    <div class="tool-grid">
      ${field('nombre', T.nombre, 'autocomplete="name"')}
      ${field('email', T.email, 'type="email" autocomplete="email"')}
      ${field('servicio', T.servicio, `placeholder="${T.servicioPh}"`)}
      ${field('empresa', T.empresa, `placeholder="${T.empresaPh}"`)}
      ${kind === 'rgpd'
        ? field('usuario', T.usuario) + field('emailEmpresa', T.emailEmpresa, 'type="email"')
        : field('contacto', T.contacto, `placeholder="${T.contactoPh}"`) + field('enviada', T.enviada, 'type="date"')}
    </div>
    <fieldset class="opts">
      <legend>${kind === 'rgpd' ? T.what : T.whatSent}</legend>
      ${check('art15', T.art15)}
      ${check('art17', T.art17)}
      ${check('art21', T.art21)}
      ${kind === 'rgpd' ? check('ai', T.ai) : ''}
    </fieldset>
    ${kind === 'rgpd' ? `
    <fieldset class="opts">
      <legend>${T.letterLang}</legend>
      ${radio('letterLang', 'es', 'Castellano')}
      ${radio('letterLang', 'en', 'English')}
    </fieldset>` : `
    <fieldset class="opts">
      <legend>${T.answer}</legend>
      ${radio('respuesta', 'none', T.answerNone)}
      ${radio('respuesta', 'partial', T.answerPartial)}
      ${toolData.respuesta === 'partial' ? field('respondida', T.respondida, 'type="date"') : ''}
    </fieldset>`}
    <div class="out">
      <label class="field"><span>${T.subject}</span><input class="out-subject" readonly></label>
      <label class="field"><span>${T.body}</span><textarea class="out-body" rows="14" readonly></textarea></label>
    </div>
    <div class="tool-actions">
      <button class="btn-primary copy-btn">${T.copy}</button>
      ${kind === 'rgpd' ? `<a class="btn-ghost mail-btn" href="#">${T.mail}</a>` : `<a class="btn-ghost" href="https://sedeagpd.gob.es/sede-electronica-web/" target="_blank" rel="noopener noreferrer">${T.sede}</a>`}
      <span class="copied" aria-live="polite"></span>
    </div>
    <p class="tool-note">${kind === 'rgpd' ? T.noteRgpd : T.noteAepd}</p>
  </div>`;
}

function updateToolOutput(tool) {
  const kind = tool.dataset.tool;
  const ok = selectedArticles(toolData).length > 0;
  const out = ok ? (kind === 'rgpd' ? buildRequest(toolData) : buildComplaint(toolData)) : { subject: '', body: t().tool.pickOne };
  tool.querySelector('.out-subject').value = out.subject;
  tool.querySelector('.out-body').value = out.body;
  tool.querySelector('.copy-btn').disabled = !ok;
  const mail = tool.querySelector('.mail-btn');
  if (mail) {
    mail.href = ok
      ? `mailto:${encodeURIComponent(toolData.emailEmpresa.trim()).replace('%40', '@')}?subject=${encodeURIComponent(out.subject)}&body=${encodeURIComponent(out.body)}`
      : '#';
  }
}

// Escucha los cambios de los formularios dentro de un contenedor.
function wireTools(root) {
  root.addEventListener('input', e => {
    const tool = e.target.closest('.tool');
    if (!tool || !e.target.name) return;
    const el = e.target;
    toolData[el.name] = el.type === 'checkbox' ? el.checked : el.value;
    // Cambiar entre carta y reclamación, o «¿respondieron?», cambia los campos: se repinta el formulario.
    if (el.name === 'mode' || el.name === 'respuesta') {
      const fresh = document.createElement('div');
      fresh.innerHTML = toolHtml();
      const next = fresh.firstElementChild;
      tool.replaceWith(next);
      updateToolOutput(next);
      next.querySelector(`input[name="${el.name}"][value="${el.value}"]`).focus();
      return;
    }
    updateToolOutput(tool);
  });

  root.addEventListener('click', async e => {
    const copy = e.target.closest('.copy-btn');
    if (!copy) return;
    const tool = copy.closest('.tool');
    const subject = tool.querySelector('.out-subject').value;
    const body = tool.querySelector('.out-body').value;
    await navigator.clipboard.writeText(`${t().tool.subject}: ${subject}\n\n${body}`);
    tool.querySelector('.copied').textContent = t().tool.copied;
    setTimeout(() => { tool.querySelector('.copied').textContent = ''; }, 2000);
  });
}
