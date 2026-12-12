# AGENTS.md

Instructions for AI coding agents and contributors working in this repository.

## Scope

Maintain this project as a lightweight, static, trilingual personal website (Kazakh, Russian, English).

- Use only the files in this repository as the project source.
- Keep the seven content pages (Home, Education, Subjects, Interests, Projects, Plans, Contact), the 404 page and the three languages unless the project owner explicitly asks for a change.
- Keep the site deployable as plain static files to the `htdocs` folder of InfinityFree hosting.
- Do not introduce a backend, build system, package manager or framework.
- Do not change the personal content (facts about the author) without the owner's explicit instruction. The owner has declared the content final.

## Commands

There is no installation or build command.

```bash
python -m http.server 8000     # local preview at http://localhost:8000
node --check js/app.js         # JavaScript syntax check
```

## Architecture

- Each page (`index.html`, `education.html`, ...) is a small shell with `<body data-page="NAME">`, an empty `<div id="app">`, `css/style.css` and `js/app.js`.
- `js/app.js` contains one dictionary `T` per language (`en`, `ru`, `kk`) with navigation, page content (`p`), form texts (`f`), theme names (`th`) and footer (`foot`). `render(lang, theme, focusSelector)` rebuilds the whole `#app` element and updates `lang`, `title` and the meta description.
- Preferences are stored in `localStorage` under the keys `lang` and `theme`. Access always goes through `readPref` and `writePref`, which tolerate blocked storage.
- `css/style.css` defines design tokens as CSS variables for the light and dark themes (`data-theme` attribute on `<html>`).
- Diagram sources (Mermaid) are in `docs/`.

## Conventions

- Keep presentation in `css/style.css` and text/content in the dictionaries in `js/app.js`.
- Every user-visible string must exist in `en`, `ru` and `kk`. Keep the same structure and terminology in all three.
- Use semantic HTML, one `h1` per page, labelled form fields, and the existing `aria-*` attributes.
- Keep the skip link, visible `:focus-visible` outline, 44 px minimum touch targets and `prefers-reduced-motion` handling.
- Preserve relative paths; the site is served from the root of the document folder.
- Do not add dependencies for anything the browser platform already provides.

## Privacy and security

- Never add passwords, tokens, API keys, phone numbers, home addresses, grades, student IDs, documents or photographs of other people to any file.
- Do not add analytics, trackers, external scripts, fonts or images.
- The contact form only validates input and opens a `mailto:` link in the visitor's email application. Never describe it as sending data to a server.
- Treat form values as untrusted. Never insert them into the page with `innerHTML`; they may only go through `encodeURIComponent` into the `mailto:` link.
- Do not publish claims about the author that the author has not confirmed.

## Change workflow

1. Read the relevant HTML, CSS and JavaScript before editing.
2. Make the smallest change that satisfies the request.
3. Update all three languages together.
4. Run `node --check js/app.js` after JavaScript changes.
5. Preview the affected pages locally and run the manual checklist in `README.md`, including mobile width, keyboard use, both themes and the contact form.
6. Update `README.md` if behavior, files or commands change.
7. Commit with a short, meaningful message. Report what changed, which checks were actually run and which were not.

## Acceptance criteria

A change is ready when:

- All pages open and the language switcher works on every page in `kk`, `ru` and `en`; the chosen language and theme are remembered.
- Layout works at 360 px width without horizontal scrolling and on desktop.
- Keyboard navigation, focus visibility, labels and text contrast (4.5:1 for normal text) are preserved in both themes.
- The contact form shows an error in the selected language for an empty message or an invalid email, and opens the email application only for valid input.
- The site loads over HTTPS without console errors.
- No secrets, personal identifiers, unnecessary dependencies, placeholder text or unsupported claims were introduced.
- `README.md` accurately describes the current implementation.
