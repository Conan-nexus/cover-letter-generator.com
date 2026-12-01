/* ===== Translator — EN/FR Bilingual for Cover Letter Generator ===== */

const LANG = {
  en: {
    "lang.en": "English",
    "lang.fr": "Fran\u00e7ais",
    "header.title": "Cover Letter Generator",
    "header.home": "Home",
    "header.privacy": "Privacy",
    "header.terms": "Terms",
    "hero.h1": "Cover Letter Generator",
    "hero.p": "Create professional, modern, or creative cover letters in seconds.",
    "form.title": "Your Details",
    "form.full_name": "Full Name",
    "form.email": "Email",
    "form.phone": "Phone",
    "form.company": "Company Name",
    "form.hiring_manager": "Hiring Manager Name",
    "form.position": "Position",
    "form.skills": "Your Skills / Experience",
    "form.why": "Why You Want This Job",
    "form.achievements": "Achievements",
    "form.template": "Template Style",
    "form.template_professional": "Professional",
    "form.template_modern": "Modern",
    "form.template_creative": "Creative",
    "preview.title": "Your Cover Letter",
    "preview.copy": "📋 Copy to Clipboard",
    "preview.copied": "Copied!",
    "preview.copied_msg": "Copied to clipboard!",
    "preview.placeholder": "Fill in the form on the left to see your cover letter preview here.",
    "preview.print": "Print",
    "preview.export": "Export as Text",
    "preview.select_template": "Select a template",
    "footer.tools": "Our Tools",
    "footer.cross-title": "Tools:",
    "footer.legal": "Informations L\u00e9gales",
    "footer.privacy": "Privacy",
    "footer.terms": "Terms",
    "footer.copyright": "\u00a9 2026. All rights reserved.",
    "template.professional.subject": "Application for {position}",
    "template.professional.salutation": "Dear {manager},",
    "template.professional.intro": "I am writing to apply for the {position} role at {company}. With my background in {skills}, I am confident I can contribute to your team.",
    "template.professional.skills": "My experience includes {skills}. I believe my expertise aligns perfectly with what you are looking for.",
    "template.professional.why": "I am drawn to {company} because {why}. I would be honored to contribute to your success.",
    "template.professional.achievements": "Key achievements: {achievements}.",
    "template.professional.closing": "I look forward to hearing from you. Thank you for your consideration.",
    "template.professional.signoff": "Sincerely,",
    "template.modern.subject": "Application \u2014 {position} at {company}",
    "template.modern.salutation": "Hi {manager},",
    "template.modern.intro": "I am excited to apply for the {position} role at {company}.",
    "template.modern.skills": "I bring hands-on experience in {skills} that directly aligns with this role.",
    "template.modern.achievements": "Highlights: {achievements}.",
    "template.modern.why": "What draws me to {company} is {why}.",
    "template.modern.closing": "I would love to chat more about how I can contribute.",
    "template.modern.signoff": "Best regards,",
    "template.creative.subject": "Let\u2019s Build Something Great \u2014 {position} at {company}",
    "template.creative.salutation": "Dear Hiring Team,",
    "template.creative.intro": "Great teams are built on great stories. I am {full_name}, and I believe the {position} role at {company} is my next chapter.",
    "template.creative.skills": "My journey through {skills} has prepared me for this moment.",
    "template.creative.achievements": "Along the way I achieved {achievements}.",
    "template.creative.why": "I choose {company} because {why}.",
    "template.creative.closing": "I would love to meet and share my vision.",
    "template.creative.signoff": "With enthusiasm,",
  },
  fr: {
    "lang.en": "Anglais",
    "lang.fr": "Fran\u00e7ais",
    "header.title": "G\u00e9n\u00e9rateur de Lettre de Motivation",
    "header.home": "Accueil",
    "header.privacy": "Confidentialit\u00e9",
    "header.terms": "CGU",
    "hero.h1": "G\u00e9n\u00e9rateur de Lettre de Motivation",
    "hero.p": "Cr\u00e9ez des lettres de motivation en quelques secondes.",
    "form.title": "Vos Informations",
    "form.full_name": "Nom Complet",
    "form.email": "Email",
    "form.phone": "T\u00e9l\u00e9phone",
    "form.company": "Nom de l\u2019Entreprise",
    "form.hiring_manager": "Nom du Responsable",
    "form.position": "Poste",
    "form.skills": "Comp\u00e9tences",
    "form.why": "Pourquoi ce poste",
    "form.achievements": "R\u00e9alisations",
    "form.template": "Style de Mod\u00e8le",
    "form.template_professional": "Professionnel",
    "form.template_modern": "Moderne",
    "form.template_creative": "Cr\u00e9atif",
    "preview.title": "Aper\u00e7u",
    "preview.copy": "📋 Copier dans le presse-papier",
    "preview.copied": "Copi\u00e9",
    "preview.copied_msg": "Copi\u00e9 dans le presse-papier !",
    "preview.placeholder": "Remplissez le formulaire \u00e0 gauche pour voir un aper\u00e7u de votre lettre.",
    "preview.print": "Imprimer",
    "preview.export": "Exporter",
    "preview.select_template": "Choisir un mod\u00e8le",
    "footer.tools": "Nos Outils",
    "footer.cross-title": "Outils :",
    "footer.legal": "Informations L\u00e9gales",
    "footer.privacy": "Confidentialit\u00e9",
    "footer.terms": "Conditions",
    "footer.copyright": "\u00a9 2026. Tous droits r\u00e9serv\u00e9s.",
    "template.professional.subject": "Candidature \u2014 {position}",
    "template.professional.salutation": "Cher {manager},",
    "template.professional.intro": "Je postule au poste de {position} chez {company}. Mes comp\u00e9tences en {skills} correspondent \u00e0 vos besoins.",
    "template.professional.skills": "Mon parcours en {skills} me permet d\u2019\u00eatre op\u00e9rationnel rapidement.",
    "template.professional.why": "Je souhaite rejoindre {company} car {why}.",
    "template.professional.achievements": "R\u00e9alisations cl\u00e9s : {achievements}.",
    "template.professional.closing": "Dans l\u2019attente de votre retour, cordialement.",
    "template.professional.signoff": "Cordialement,",
    "template.modern.subject": "Candidature \u2014 {position} chez {company}",
    "template.modern.salutation": "Bonjour {manager},",
    "template.modern.intro": "Passionn\u00e9 par le poste de {position}, je postule chez {company}.",
    "template.modern.skills": "Mes comp\u00e9tences en {skills} me rendent imm\u00e9diatement op\u00e9rationnel.",
    "template.modern.achievements": "R\u00e9sultats : {achievements}.",
    "template.modern.why": "Je veux rejoindre {company} car {why}.",
    "template.modern.closing": "Au plaisir d\u2019\u00e9changer !",
    "template.modern.signoff": "Bien cordialement,",
    "template.creative.subject": "Construisons Ensemble \u2014 {position} chez {company}",
    "template.creative.salutation": "Bonjour,",
    "template.creative.intro": "Je m\u2019appelle {full_name} et je veux rejoindre {company}.",
    "template.creative.skills": "Mes comp\u00e9tences : {skills}.",
    "template.creative.achievements": "Mes fiert\u00e9s : {achievements}.",
    "template.creative.why": "Je choisis {company} car {why}.",
    "template.creative.closing": "Au plaisir de vous rencontrer !",
    "template.creative.signoff": "Avec enthousiasme,",
  }
};

let currentLang = "en";

function t(key) {
  if (LANG[currentLang] && LANG[currentLang][key] !== undefined) {
    return LANG[currentLang][key];
  }
  if (LANG["en"] && LANG["en"][key] !== undefined) {
    return LANG["en"][key];
  }
  return key;
}

function setLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  document.querySelectorAll(".lang-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });
  translatePage();
}

function translatePage() {
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    const txt = t(key);
    if (txt !== key) el.textContent = txt;
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    const key = el.dataset.i18nPlaceholder;
    const txt = t(key);
    if (txt !== key) el.placeholder = txt;
  });
  if (window.updatePreview) {
    window.updatePreview();
  }
}

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".lang-btn").forEach(btn => {
    btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
  });
  const browserLang = (navigator.language || "").substring(0, 2);
  if (browserLang === "fr") {
    setLanguage("fr");
  }
});