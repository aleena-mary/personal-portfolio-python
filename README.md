# personal-portfolio-python

A clean, responsive personal portfolio website with a Python 3.14–inspired console theme (black/green), built using only HTML, CSS, and JavaScript. No backend required — perfect for GitHub Pages.

Live-ready structure:

- `index.html` – semantic layout and sections
- `style.css` – responsive styles, dark/light mode
- `script.js` – smooth scroll, scroll animations, theme toggle, typewriter, skill bars
- `LICENSE` – MIT

## Features

- Professional minimalist design with subtle, smooth animations
- Python 3.14 console-inspired theme (neon green on dark) with light mode option
- Sections: Home, About, Skills, Projects, Contact
- Animated typewriter effect in the hero
- Scroll reveal animations
- Dark/Light mode with preference saved to localStorage
- Responsive grid for projects; mobile-first layout
- Accessible markup (semantic HTML, focus states, reduced-motion support)
- Contact form UI (non-functional, no backend)

## Quick start

You can open `index.html` directly in your browser, or use a static server for best results.

Optional (recommended) with VS Code:

1. Install the Live Server extension.
2. Right-click `index.html` → “Open with Live Server”.

## Customize

- Update your name, bio, education, and interests in `index.html` (About section).
- Edit the Skills list in `index.html` by changing each bar’s `data-level` value (0–100).
- Replace project cards in `index.html` with your own titles, descriptions, and links.
- Change the typewriter phrases in `script.js` (`phrases` array).
- Adjust theme colors in `style.css` under the `:root` variables and `[data-theme="light"]` overrides.

## Deploy to GitHub Pages (Windows)

1. Create a GitHub repository and push this folder’s contents (including `index.html`, `style.css`, `script.js`).
2. In GitHub: go to Settings → Pages.
3. Under “Build and deployment”, choose “Deploy from a branch”.
4. Select branch: `main`, folder: `/root`.
5. Save. Wait for Pages to build; your site will be published at `https://<your-username>.github.io/<repo-name>/`.

Tip: When you update files on `main`, Pages redeploys automatically.

## Tech notes

- No frameworks, no build step, no backend — just static assets.
- Smooth scrolling uses native CSS with JS enhancement for anchor links.
- Animations are disabled if the user prefers reduced motion.
- Theme preference is read from `localStorage` or system settings.

## License

MIT © 2025 Aleena Mary Joseph

