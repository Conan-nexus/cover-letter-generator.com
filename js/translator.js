/* ===== Translator — EN/FR Bilingual for Cover Letter Generator ===== */

const LANG = {
  en: {
    "site.title": "Cover Letter Generator & Builder — Free Online Creator No Sign Up",
    "site.desc": "Create a professional cover letter for free with our cover letter generator and builder. Choose from modern templates and get your job-winning letter in seconds — no sign up.",
    "lang.en": "English",
    "lang.fr": "Fran\u00e7ais",
    "header.title": "Cover Letter Generator",
    "header.home": "Home",
    "header.blog": "Blog",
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
    "howto.title": "How to Write a Cover Letter",
    "howto.desc": "Our free <strong>cover letter generator</strong> helps you create professional, modern, or creative letters in seconds. Here\u2019s how:",
    "howto.step1": "Choose a template \u2014 Professional, Modern, or Creative.",
    "howto.step2": "Fill in your details \u2014 name, company, position, skills, achievements.",
    "howto.step3": "Preview your letter in real time on the right panel.",
    "howto.step4": "Copy, print, or export your final cover letter.",
    "blog_link": "Blog",
    "blog.title": "Cover Letter Blog",
    "blog.desc": "Expert tips, proven templates, and career advice to help you write cover letters that land interviews.",
    "blog.published": "Published",
    "blog.back": "← Back to Cover Letter Generator",
    "blog.en1_desc": "Discover the key strategies, formatting tips, and AI best practices to craft a cover letter that stands out to recruiters and hiring managers in 2026.",
    "blog.en2_desc": "Not all cover letters are the same. Learn which template style — professional, modern, or creative — works best for corporate roles, startups, and creative positions.",
    "faq.title": "Frequently Asked Questions",
    "faq.q1": "Is the cover letter generator free?",
    "faq.a1": "Yes, it is completely free to use with no registration, hidden fees, or limits on how many letters you create.",
    "faq.q2": "What templates are available?",
    "faq.a2": "Three templates: Professional (traditional), Modern (clean), and Creative (stylish). Choose the one that matches the company culture.",
    "faq.q3": "Can I print or download my cover letter?",
    "faq.a3": "Yes. The generator includes Copy to Clipboard, Print, and Export as Text buttons.",
    "faq.q4": "Do I need an account to use it?",
    "faq.a4": "No account or registration is required. Just fill in the form and generate your letter instantly.",
    "geo_def": "<strong>Cover Letter Generator</strong> is a free online tool that helps you create professional cover letters in minutes. Choose from customizable templates and download your letter as PDF or DOCX.",
    "header.resign": "Resignation Letter",
    "resign.title": "Resignation Letter Generator — Free Online Tool | Cover Letter Generator",
    "resign.desc": "Generate a professional resignation letter in seconds. Choose from standard, grateful, or short templates. Free online resignation letter generator, no sign up.",
    "resign.h1": "Resignation Letter Generator",
    "resign.subtitle": "Create a professional resignation letter in seconds — no sign up required",
    "resign.form_title": "Your Details",
    "resign.name": "Full Name",
    "resign.position": "Your Position",
    "resign.company": "Company Name",
    "resign.manager": "Manager Name",
    "resign.last_day": "Last Working Day",
    "resign.template": "Template Style",
    "resign.template_standard": "Standard",
    "resign.template_grateful": "Grateful & Appreciative",
    "resign.template_short": "Short & Direct",
    "resign.generate": "Generate Letter",
    "resign.preview": "Your Resignation Letter",
    "resign.copy": "📋 Copy to Clipboard",
    "resign.print": "🖨️ Print"
  },
  fr: {
    "lang.en": "Anglais",
    "lang.fr": "Fran\u00e7ais",
    "header.title": "G\u00e9n\u00e9rateur de Lettre de Motivation",
    "header.home": "Accueil",
        "header.blog": "Blog",
        "header.privacy": "Confidentialité",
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
    "template.creative.signoff": "Avec enthousiasme",
    "howto.title": "Comment rédiger une lettre de motivation",
    "howto.desc": "Notre <strong>générateur de lettre de motivation</strong> gratuit vous aide à créer des lettres professionnelles, modernes ou créatives en quelques secondes. Voici comment :",
    "howto.step1": "Choisissez un modèle — Professionnel, Moderne ou Créatif.",
    "howto.step2": "Remplissez vos informations — nom, entreprise, poste, compétences, réalisations.",
    "howto.step3": "Aperçu en temps réel de votre lettre dans le panneau de droite.",
    "howto.step4": "Copiez, imprimez ou exportez votre lettre de motivation finale.",
    "blog_link": "Blog",
    "blog.title": "Blog — Lettre de Motivation",
    "blog.desc": "Conseils d'experts, modèles éprouvés et astuces carrière pour rédiger des lettres de motivation qui décrochent des entretiens.",
    "blog.published": "Publié",
    "blog.back": "← Retour au Générateur de Lettre de Motivation",
    "blog.en1_desc": "Découvrez les stratégies clés, les conseils de formatage et les bonnes pratiques IA pour rédiger une lettre de motivation qui attire l'attention des recruteurs en 2026.",
    "blog.en2_desc": "Toutes les lettres de motivation ne se ressemblent pas. Découvrez quel style de modèle — professionnel, moderne ou créatif — convient le mieux aux postes en entreprise, startups et métiers créatifs.",
    "faq.title": "Questions fréquentes",
    "faq.q1": "Le générateur de lettre de motivation est-il gratuit ?",
    "faq.a1": "Oui, il est totalement gratuit, sans inscription, frais cachés ni limite sur le nombre de lettres créées.",
    "faq.q2": "Quels modèles sont disponibles ?",
    "faq.a2": "Trois modèles : Professionnel (traditionnel), Moderne (épuré) et Créatif (stylisé). Choisissez celui qui correspond à la culture de l'entreprise.",
    "faq.q3": "Puis-je imprimer ou télécharger ma lettre de motivation ?",
    "faq.a3": "Oui. Le générateur inclut les boutons Copier, Imprimer et Exporter en texte.",
    "faq.q4": "Dois-je créer un compte pour l'utiliser ?",
    "faq.a4": "Aucun compte ni inscription n'est nécessaire. Remplissez simplement le formulaire et générez votre lettre instantanément.",
    "geo_def": "<strong>Générateur de lettre de motivation</strong> est un outil en ligne gratuit qui vous aide à créer des lettres de motivation professionnelles en quelques minutes. Choisissez parmi des modèles personnalisables et téléchargez votre lettre au format PDF ou DOCX.",
    "header.resign": "Lettre de Démission",
    "resign.title": "Générateur de Lettre de Démission — Outil Gratuit en Ligne",
    "resign.desc": "Générez une lettre de démission professionnelle en quelques secondes. Choisissez parmi des modèles standard, reconnaissant ou court.",
    "resign.h1": "Générateur de Lettre de Démission",
    "resign.subtitle": "Créez une lettre de démission professionnelle en quelques secondes — sans inscription",
    "resign.form_title": "Vos Informations",
    "resign.name": "Nom Complet",
    "resign.position": "Votre Poste",
    "resign.company": "Nom de l'Entreprise",
    "resign.manager": "Nom du Responsable",
    "resign.last_day": "Dernier Jour de Travail",
    "resign.template": "Style de Modèle",
    "resign.template_standard": "Standard",
    "resign.template_grateful": "Reconnaissant",
    "resign.template_short": "Court & Direct",
    "resign.generate": "Générer la Lettre",
    "resign.preview": "Votre Lettre de Démission",
    "resign.copy": "📋 Copier dans le presse-papier",
    "resign.print": "🖨️ Imprimer"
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