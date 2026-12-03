# Cover Letter Generator

> Write professional cover letters in 2 minutes. No account needed.

[![Website](https://img.shields.io/website?url=https%3A%2F%2Fcover-letter-generator.com&label=cover-letter-generator.com&logo=google-chrome&style=flat-square)](https://cover-letter-generator.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](LICENSE)
[![Product Hunt](https://img.shields.io/badge/Product_Hunt-View_on-FF6154?style=flat-square&logo=producthunt&logoColor=white)](https://www.producthunt.com/posts/cover-letter-generator)
[![GitHub stars](https://img.shields.io/github/stars/Conan-Holding/cover-letter-generator?style=flat-square)](https://github.com/Conan-Holding/cover-letter-generator)
[![GitHub last commit](https://img.shields.io/github/last-commit/Conan-Holding/cover-letter-generator?style=flat-square)](https://github.com/Conan-Holding/cover-letter-generator)

---

Create a professional, modern, or creative cover letter in seconds. Fill in your details, pick a template, and export your letter — no registration, no login, no hidden fees.

**🌐 Live: [cover-letter-generator.com](https://cover-letter-generator.com)**

---

## Features

- **3 Professional Templates** — Choose from *Professional*, *Modern*, or *Creative* designs to match the company culture.
- **Real-Time Preview** — See your cover letter rendered instantly as you type.
- **Export & Print** — Copy to clipboard, print directly, or export as plain text.
- **Bilingual (EN/FR)** — Switch between English and French with one click. All labels, placeholders, and content translate instantly.
- **No Account Required** — Zero sign-up. Just open the site and write.
- **SEO Optimized** — Schema.org FAQ and Article markup, canonical URLs, bilingual guide pages for organic traffic.
- **Print-Ready Layout** — Clean, A4-friendly formatting with consistent typography and spacing.
- **Ad-Supported & Free** — Completely free to use; monetized through non-intrusive AdSense placements.

## How It Works

| Step | Action |
|------|--------|
| 1 | Choose a template — Professional, Modern, or Creative |
| 2 | Fill in your name, company, position, skills, and achievements |
| 3 | Watch your cover letter appear in real-time on the preview panel |
| 4 | Copy, print, or export your finished letter |

## Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | Vanilla HTML5, CSS3 (custom properties), JavaScript (ES6+) |
| **Styling** | CSS custom properties — light footprint, no framework |
| **i18n** | Client-side JavaScript translator — no backend, no build step |
| **Print** | Native `window.print()` with print-specific CSS |
| **Hosting** | Static-first (Cloudflare Pages / any static host) |
| **Monetization** | Google AdSense |
| **SEO** | Schema.org structured data (FAQPage, Article), canonical URLs, multilingual guides |

Zero frameworks, zero dependencies, zero build step. Open `index.html` in a browser and it works.

## Getting Started

```bash
# Clone the repository
git clone https://github.com/Conan-Holding/cover-letter-generator.git
cd cover-letter-generator

# Open in your browser — no build required
open index.html
# or just double-click index.html
```

### Local Development

Since the project is pure static HTML/CSS/JS, any web server works:

```bash
# Using Python (built-in)
python3 -m http.server 8000

# Using Node.js (with serve)
npx serve .

# Using PHP
php -S localhost:8000
```

Then open `http://localhost:8000` in your browser.

## Project Structure

```
cover-letter-generator.com/
├── index.html                 # Main application page
├── 404.html                   # Custom 404 page
├── _redirects                 # Cloudflare redirect rules
├── css/
│   └── style.css              # All styles (CSS custom properties)
├── js/
│   ├── cover-letter.js        # Cover letter generation logic
│   └── translator.js          # EN/FR bilingual translator
├── img/
│   └── logo.png               # Site logo
├── guide/
│   ├── how-to-write-cover-letter           # English SEO guide
│   └── comment-rediger-lettre-motivation   # French SEO guide
└── legal/
    ├── privacy.html            # Privacy policy (EN)
    ├── terms.html              # Terms of service (EN)
    └── mentions-legales.html   # Legal notices (FR)
```

## Translation

The app is fully bilingual. To add a new language, open `js/translator.js` and extend the language object with the corresponding keys. All visible strings use `data-i18n` attributes — no HTML changes needed.

## Product Hunt

Cover Letter Generator is featured on Product Hunt! 🚀

[![Product Hunt](https://api.producthunt.com/widgets/embed-image/v1/featured.svg?post_id=cover-letter-generator&theme=light)](https://www.producthunt.com/posts/cover-letter-generator)

If you find the tool useful, consider dropping a 💬 comment or ⭐ upvote — it helps others discover it too.

## License

```
MIT License

Copyright (c) 2026 Conan Holding

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

**Built with ❤️ by [Conan Holding](https://cover-letter-generator.com)** — Free tools for everyone.