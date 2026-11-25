/* ===== Translator — EN/FR Bilingual for Cover Letter Generator ===== */

const TRANSLATIONS = {
  // Language bar
  'lang.en': 'English',
  'lang.fr': 'Français',

  // Header
  'header.title': 'Cover Letter Generator',
  'header.home': 'Home',
  'header.privacy': 'Privacy',
  'header.terms': 'Terms',

  // Hero
  'hero.h1': 'Cover Letter Generator',
  'hero.p': 'Create professional, modern, or creative cover letters in seconds. Fill in your details and get a ready-to-use cover letter.',

  // Form panel
  'form.title': 'Your Details',
  'form.full_name': 'Full Name',
  'form.email': 'Email',
  'form.phone': 'Phone',
  'form.company': 'Company Name',
  'form.hiring_manager': 'Hiring Manager Name',
  'form.position': 'Position',
  'form.skills': 'Your Skills / Experience',
  'form.why': 'Why You Want This Job',
  'form.achievements': 'Achievements',
  'form.template': 'Template Style',
  'form.template_professional': 'Professional',
  'form.template_modern': 'Modern',
  'form.template_creative': 'Creative',

  // Preview panel
  'preview.title': 'Your Cover Letter',
  'preview.placeholder': 'Fill in the form on the left to see your cover letter preview here.',
  'preview.copy': '📋 Copy to Clipboard',
  'preview.print': '🖨️ Print',
  'preview.export': '⬇️ Export as Text',
  'preview.copied': 'Copied to clipboard!',

  // Templates - Professional
  'template.professional.subject': 'Application for {position}',
  'template.professional.salutation': 'Dear {manager},',
  'template.professional.intro': 'I am writing to formally apply for the position of {position} at {company}. With my background and skills, I am confident that I would be a valuable addition to your team.',
  'template.professional.skills': 'Throughout my career, I have developed strong skills in {skills}. My experience has prepared me well to contribute effectively at {company} from day one.',
  'template.professional.why': 'I am particularly drawn to {company} because {why}. I admire the organization\'s reputation and would be honored to contribute to its continued success.',
  'template.professional.achievements': 'Among my key accomplishments are {achievements}. I am eager to bring this track record of success to {company}.',
  'template.professional.closing': 'Thank you for considering my application. I look forward to the opportunity to discuss how my skills and experience align with the needs of your team.',
  'template.professional.signoff': 'Sincerely,',
  'template.professional.name': '{full_name}',
  'template.professional.contact': '{email} | {phone}',

  // Templates - Modern
  'template.modern.subject': 'Application — {position} at {company}',
  'template.modern.salutation': 'Hi {manager},',
  'template.modern.intro': 'I\'m excited to apply for the {position} role at {company}. I\'ve been following {company}\'s work and I\'m thrilled at the prospect of contributing to your team.',
  'template.modern.skills': 'I bring hands-on experience in {skills} — skills that I believe directly align with what you\'re looking for in this role.',
  'template.modern.achievements': 'Some highlights from my experience: {achievements}. I\'m proud of what I\'ve accomplished and excited about what I could achieve at {company}.',
  'template.modern.why': 'What draws me to {company} is {why}. I\'m looking for a role where I can make an impact, and I see that opportunity here.',
  'template.modern.closing': 'I\'d love the chance to chat more about how I can contribute. Thanks for your time and consideration!',
  'template.modern.signoff': 'Best regards,',
  'template.modern.name': '{full_name}',
  'template.modern.contact': '{email} | {phone}',

  // Templates - Creative
  'template.creative.subject': 'Let\'s Build Something Great — {position} at {company}',
  'template.creative.salutation': 'Dear {manager},',
  'template.creative.intro': 'Great teams are built on great stories. Here\'s mine: I\'m {full_name}, and I believe the {position} role at {company} is where my next chapter begins.',
  'template.creative.skills': 'My journey has taken me through {skills}. Each step has equipped me with unique perspectives and capabilities that I\'m eager to apply at {company}.',
  'template.creative.achievements': 'Along the way, I\'ve achieved {achievements}. But numbers and titles only tell part of the story — what drives me is the impact behind them.',
  'template.creative.why': 'Why {company}? Because {why}. Your mission resonates with me, and I want to help write the next chapter of that story.',
  'template.creative.closing': 'I would love the opportunity to bring my energy, creativity, and dedication to {company}. Let\'s talk soon.',
  'template.creative.signoff': 'With enthusiasm,',
  'template.creative.name': '{full_name}',
  'template.creative.contact': '{email} | {phone}',

  // Footer
  'footer.tools': 'Our Tools',
  'footer.legal': 'Legal',
  'footer.privacy': 'Privacy Policy',
  'footer.terms': 'Terms of Service',
  'footer.contact_label': 'Contact',
  'footer.contact': 'contact@conan-nexus.com',
  'footer.company': 'Conan Holding — SIREN 978316909 — Parempuyre, France',
  'footer.copyright': '© 2026 Conan Holding. All rights reserved.',
  'footer.pseudo': 'Pseudo Generator',
  'footer.maze': 'Maze Creator',
  'footer.deadline': 'Deadline Calculator',
  'footer.tap': 'Tap Tempo',
  'footer.ruler': 'Actual Ruler',
  'footer.stylish': 'Stylish Text',
  'footer.password': 'Password Check',
  'footer.palette': 'Color Palette',

  // Legal
  'legal.privacy.title': 'Privacy Policy',
  'legal.terms.title': 'Terms of Service',
};

let currentLang = 'en';

function getText(key) {
  return TRANSLATIONS[key] || key;
}

function t(key) {
  return getText(key);
}

function replacePlaceholders(str, data) {
  for (const [k, v] of Object.entries(data)) {
    str = str.replace(new RegExp(`\\{${k}\\}`, 'g'), v || '');
  }
  return str;
}

function setLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });
  translatePage();
}

function translatePage() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    el.textContent = t(key);
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.dataset.i18nPlaceholder;
    el.placeholder = t(key);
  });

  // Re-translate the preview if the cover letter generator is loaded
  if (window.updatePreview) {
    window.updatePreview();
  }
}

document.addEventListener('DOMContentLoaded', () => {
  // Set up language switcher buttons
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
  });

  // Check browser language
  const browserLang = (navigator.language || '').substring(0, 2);
  if (browserLang === 'fr') {
    setLanguage('fr');
  }
});