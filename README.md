# Personal Website: Erbolek Erasyl

A small, responsive, trilingual (Kazakh, Russian, English) personal website built with plain HTML, CSS and JavaScript. It was created for TSIS #01 "Vibe-Coded Personal Website" in AI-driven Software Engineering (KBTU, Fall 2026).

Live site: https://25b032088.freedev.app

## Features

- Seven content pages: Home, Education, Subjects, Interests, Projects, Plans and Contact, plus a 404 page.
- Kazakh (`kk`), Russian (`ru`) and English (`en`) on every page. Navigation, page text, form labels, validation messages, page title, meta description and the `lang` attribute change with the language.
- The chosen language is saved in `localStorage` (key `lang`). Without a saved choice, the browser language is used if it is `kk`, `ru` or `en`; otherwise English.
- Light and Dark theme buttons. The chosen theme is saved in `localStorage` (key `theme`). Without a saved choice, the operating-system color preference is used.
- Responsive layout for phones and desktops (checked from 360 px wide).
- Accessibility: semantic landmarks, skip-to-content link, visible keyboard focus, `aria-pressed` and `aria-current` states, labelled form fields, `role="alert"` form errors, 44 px touch targets and `prefers-reduced-motion` support.
- Contact form: client-side validation, then a `mailto:` link that opens the visitor's own email application. No data is sent to a server.

## How it works

Every `*.html` file is a small shell with `<body data-page="...">` and an empty `<div id="app">`. `js/app.js` holds one dictionary per language (navigation, page content, form messages, footer). The function `render(lang, theme, focusSelector)` builds the header, the page content and the footer, sets the document language, title and description, and keeps keyboard focus on the button that was just used. `css/style.css` holds the design tokens (CSS variables) for the light and dark themes and all responsive rules.

## Project structure

```text
.
├── index.html
├── education.html
├── subjects.html
├── interests.html
├── projects.html
├── future.html
├── contact.html
├── 404.html
├── favicon.svg
├── css/
│   └── style.css
├── js/
│   └── app.js
├── docs/
│   ├── sitemap.mmd
│   ├── language-switch-sequence.mmd
│   └── components.mmd
├── README.md
└── AGENTS.md
```

The files in `docs/` are editable Mermaid sources for the diagrams in the report.

## Run locally

The site is static: there is no build step, package manager or third-party runtime dependency.

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`. Opening `index.html` directly in a browser also works.

## Checks

Check JavaScript syntax:

```bash
node --check js/app.js
```

There is no automated test suite. Use this manual checklist after every change:

1. Open all seven pages from the menu; there must be no 404 and no broken link.
2. Switch to Kazakh, Russian and English on each page; check navigation, content, form labels, tab title and the `lang` attribute.
3. Reload and open another page; the chosen language must be kept.
4. Switch between Light and Dark; reload; the chosen theme must be kept.
5. Test at 360 px wide (browser responsive mode and a real phone): no horizontal scrolling, menu usable.
6. Use only the keyboard: the first `Tab` shows the skip link, focus is always visible.
7. Contact form: empty message and invalid email show an error in the selected language; valid data opens the email application.
8. Enter `<b>test</b>` in the message: it must appear as plain text in the email and never be rendered on the page.
9. Run Lighthouse (Accessibility) and check text contrast of at least 4.5:1 in both themes.
10. Open the public HTTPS address: lock icon present, no errors or mixed-content warnings in the browser console.
11. Check Chrome, Safari and one more browser.

## Deployment

The site is hosted on InfinityFree. Upload all site files and folders, keeping their relative paths, to the `htdocs` folder (File Manager or FTP). `index.html` must be directly inside `htdocs`. Use the HTTPS address of the free subdomain.

Assets are not versioned. If an old version of the site appears after an update (for example, missing theme buttons), reload the page without cache or clear the website data of the browser.

## Privacy

The site does not publish a phone number, home address, grades, student ID or personal documents. It has no analytics, no tracking and no external scripts, fonts or images. Preferences (language and theme) stay in the visitor's own browser.

## Known limitations

- The contact form does not send the message itself. It opens the visitor's own email application with the message prepared, so it needs a configured email application, and the message is sent from the visitor's account. The entered email address is added to the message text.
- The form checks only the format of the email address (`name@domain.tld`), not whether the mailbox exists.
- The message field is limited to 1000 characters to keep the `mailto:` link usable.
- The page content is created by JavaScript. Without JavaScript only a notice is shown.
- If browser storage is blocked (for example in a private window), language and theme are not remembered between pages.
- There is no automated test suite.

## AI-assisted development

The first version was generated from a written requirements baseline and design. The tools were Bolt.new (first generation attempt), ChatGPT (main implementation), Claude, Gemini and DeepSeek, all on their free base models. The author wrote the prompts in Russian, tested the site and checked the result. The exact prompts, complete responses and evaluations are in the submitted `03_AI_Evidence.pdf`. A code review by an AI assistant (Gemini) and the manual test results are described in `01_Report.pdf`.

## License and third-party components

The site uses no third-party libraries, frameworks, fonts, icons or images. Text uses the system font stack. The code is © 2026 Erbolek Erasyl, all rights reserved; no license file is included.
