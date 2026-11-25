/* ===== Cover Letter Generator — Core Logic ===== */

// ---- Form references ----
const formFields = {
  fullName:       () => document.getElementById('full-name'),
  email:          () => document.getElementById('email'),
  phone:          () => document.getElementById('phone'),
  company:        () => document.getElementById('company'),
  hiringManager:  () => document.getElementById('hiring-manager'),
  position:       () => document.getElementById('position'),
  skills:         () => document.getElementById('skills'),
  why:            () => document.getElementById('why'),
  achievements:   () => document.getElementById('achievements'),
};

let currentTemplate = 'professional';

// ---- Template structures ----
function getTemplate(type) {
  const lang = typeof currentLang !== 'undefined' ? currentLang : 'en';
  const prefix = `template.${type}`;

  // Helper to grab a translated string, falling back to English text
  const tr = (key, fallbackEn) => {
    const fullKey = `${prefix}.${key}`;
    if (typeof t === 'function') {
      const val = t(fullKey);
      // If translator returned the key itself (not found), use fallback
      if (val !== fullKey) return val;
    }
    return fallbackEn;
  };

  if (type === 'professional') {
    return {
      subject:        (d) => tr('subject', `Application for ${d.position}`).replace('{position}', d.position),
      salutation:     (d) => tr('salutation', `Dear ${d.manager},`).replace('{manager}', d.manager || 'Hiring Manager'),
      intro:          (d) => tr('intro', '').replace('{position}', d.position).replace('{company}', d.company).replace('{skills}', d.skills),
      skills:         (d) => tr('skills', '').replace('{skills}', d.skills).replace('{company}', d.company),
      why:            (d) => tr('why', '').replace('{company}', d.company).replace('{why}', d.why),
      achievements:   (d) => tr('achievements', '').replace('{achievements}', d.achievements).replace('{company}', d.company),
      closing:        (d) => tr('closing', '').replace('{company}', d.company),
      signoff:        (d) => tr('signoff', 'Sincerely,'),
      name:           (d) => tr('name', d.fullName).replace('{full_name}', d.fullName),
      contact:        (d) => tr('contact', `${d.email} | ${d.phone}`).replace('{email}', d.email).replace('{phone}', d.phone),
    };
  }

  if (type === 'modern') {
    return {
      subject:        (d) => tr('subject', `Application — ${d.position} at ${d.company}`).replace('{position}', d.position).replace('{company}', d.company),
      salutation:     (d) => tr('salutation', `Hi ${d.manager},`).replace('{manager}', d.manager || 'Hiring Manager'),
      intro:          (d) => tr('intro', '').replace('{position}', d.position).replace('{company}', d.company),
      skills:         (d) => tr('skills', '').replace('{skills}', d.skills),
      achievements:   (d) => tr('achievements', '').replace('{achievements}', d.achievements).replace('{company}', d.company),
      why:            (d) => tr('why', '').replace('{company}', d.company).replace('{why}', d.why),
      closing:        (d) => tr('closing', ''),
      signoff:        (d) => tr('signoff', 'Best regards,'),
      name:           (d) => tr('name', d.fullName).replace('{full_name}', d.fullName),
      contact:        (d) => tr('contact', `${d.email} | ${d.phone}`).replace('{email}', d.email).replace('{phone}', d.phone),
    };
  }

  if (type === 'creative') {
    return {
      subject:        (d) => tr('subject', `Let's Build Something Great — ${d.position} at ${d.company}`).replace('{position}', d.position).replace('{company}', d.company),
      salutation:     (d) => tr('salutation', `Dear ${d.manager},`).replace('{manager}', d.manager || 'Hiring Manager'),
      intro:          (d) => tr('intro', '').replace('{full_name}', d.fullName).replace('{position}', d.position).replace('{company}', d.company),
      skills:         (d) => tr('skills', '').replace('{skills}', d.skills).replace('{company}', d.company),
      achievements:   (d) => tr('achievements', '').replace('{achievements}', d.achievements).replace('{company}', d.company),
      why:            (d) => tr('why', '').replace('{company}', d.company).replace('{why}', d.why),
      closing:        (d) => tr('closing', '').replace('{company}', d.company),
      signoff:        (d) => tr('signoff', 'With enthusiasm,'),
      name:           (d) => tr('name', d.fullName).replace('{full_name}', d.fullName),
      contact:        (d) => tr('contact', `${d.email} | ${d.phone}`).replace('{email}', d.email).replace('{phone}', d.phone),
    };
  }

  return getTemplate('professional');
}

// ---- Get form data ----
function getFormData() {
  const val = (id) => {
    const el = document.getElementById(id);
    return el ? el.value.trim() : '';
  };
  return {
    fullName:    val('full-name'),
    email:       val('email'),
    phone:       val('phone'),
    company:     val('company'),
    manager:     val('hiring-manager'),
    position:    val('position'),
    skills:      val('skills'),
    why:         val('why'),
    achievements: val('achievements'),
  };
}

// ---- Generate & preview ----
function generateCoverLetter() {
  const data = getFormData();
  const tmpl = getTemplate(currentTemplate);

  let subject = tmpl.subject(data) || '';
  let salutation = tmpl.salutation(data) || '';
  let intro = tmpl.intro(data) || '';
  let skillsPara = tmpl.skills(data) || '';
  let achievementsPara = tmpl.achievements(data) || '';
  let whyPara = tmpl.why(data) || '';
  let closing = tmpl.closing(data) || '';
  let signoff = tmpl.signoff(data) || '';
  let name = tmpl.name(data) || '';
  let contact = tmpl.contact(data) || '';

  // Build lines — skip empty paragraphs
  const lines = [];
  if (subject) lines.push(subject, '');
  if (salutation) lines.push(salutation, '');
  if (intro) lines.push(intro, '');
  if (skillsPara) lines.push(skillsPara, '');
  if (achievementsPara) lines.push(achievementsPara, '');
  if (whyPara) lines.push(whyPara, '');
  if (closing) lines.push(closing, '');
  if (signoff) lines.push(signoff, '');
  if (name) lines.push(name);
  if (contact) lines.push(contact);

  return lines.join('\n');
}

function updatePreview() {
  const preview = document.getElementById('preview-area');
  const data = getFormData();
  const hasData = data.fullName || data.position || data.company;

  if (!hasData) {
    const placeholderKey = 'preview.placeholder';
    const placeholder = typeof t === 'function'
      ? t(placeholderKey)
      : 'Fill in the form on the left to see your cover letter preview here.';
    preview.textContent = placeholder;
    preview.className = 'placeholder-text';
    return;
  }

  preview.className = '';
  preview.textContent = generateCoverLetter();
}

// ---- Copy to clipboard ----
function copyToClipboard() {
  const preview = document.getElementById('preview-area');
  const text = preview.textContent;
  const data = getFormData();

  if (!data.fullName && !data.position && !data.company) return;

  navigator.clipboard.writeText(text).then(() => {
    showToast(
      typeof t === 'function' ? t('preview.copied') : 'Copied to clipboard!'
    );
  }).catch(() => {
    // Fallback
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    ta.remove();
    showToast(
      typeof t === 'function' ? t('preview.copied') : 'Copied to clipboard!'
    );
  });
}

// ---- Print ----
function printLetter() {
  const preview = document.getElementById('preview-area');
  const data = getFormData();
  if (!data.fullName && !data.position && !data.company) return;
  window.print();
}

// ---- Export as text ----
function exportText() {
  const preview = document.getElementById('preview-area');
  const text = preview.textContent;
  const data = getFormData();
  if (!data.fullName && !data.position && !data.company) return;

  const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  const filename = `cover-letter-${data.fullName.replace(/\s+/g, '-').toLowerCase() || 'letter'}.txt`;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

// ---- Toast ----
function showToast(msg) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2500);
}

// ---- Template switching ----
function selectTemplate(type) {
  currentTemplate = type;
  document.querySelectorAll('.template-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.template === type);
  });
  updatePreview();
}

// ---- Init ----
document.addEventListener('DOMContentLoaded', () => {
  // Attach input listeners to all form fields
  const fields = ['full-name', 'email', 'phone', 'company', 'hiring-manager',
                  'position', 'skills', 'why', 'achievements'];
  fields.forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('input', updatePreview);
    }
  });

  // Template buttons
  document.querySelectorAll('.template-btn').forEach(btn => {
    btn.addEventListener('click', () => selectTemplate(btn.dataset.template));
  });

  // Action buttons
  const copyBtn = document.getElementById('copy-btn');
  const printBtn = document.getElementById('print-btn');
  const exportBtn = document.getElementById('export-btn');

  if (copyBtn) copyBtn.addEventListener('click', copyToClipboard);
  if (printBtn) printBtn.addEventListener('click', printLetter);
  if (exportBtn) exportBtn.addEventListener('click', exportText);

  // Initial preview
  updatePreview();
});

// Make updatePreview globally accessible for translator.js
window.updatePreview = updatePreview;
window.selectTemplate = selectTemplate;
window.copyToClipboard = copyToClipboard;
window.printLetter = printLetter;
window.exportText = exportText;