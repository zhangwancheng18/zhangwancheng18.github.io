# Wancheng Zhang — Academic Homepage

Source code for my personal academic website, built as a fast, zero-dependency **Editorial Serif** single-page site hosted on GitHub Pages.

- **Live Site:** [https://zhangwancheng18.github.io/](https://zhangwancheng18.github.io/)

## Features

- **Single-Page Editorial Design**: Unified layout combining About, Research Interests, Education, Publications, and Honors & Awards with ScrollSpy navigation.
- **Zero-Build Static Architecture**: Pure HTML, CSS, and vanilla JavaScript with no build tools or external CDN dependencies.
- **Bilingual Support (`EN` / `中文`)**: Instant client-side language switching managed in `assets/js/lang.js` and persisted via `localStorage`.
- **Light & Dark Themes**: Warm paper light mode and charcoal dark mode with automatic system preference detection and flicker-free loading.
- **Legacy Route Compatibility**: `publications.html` and `awards.html` redirect cleanly to their corresponding homepage anchors (`#publications`, `#awards`).

## Repository Structure

```text
zhangwancheng18.github.io/
├── assets/
│   ├── css/
│   │   └── style.css          # Editorial Serif design system & light/dark themes
│   ├── img/
│   │   ├── favicon.png        # Rounded sketch avatar favicon
│   │   └── zwc_sketch.jpg     # Profile sketch avatar
│   └── js/
│       ├── lang.js            # EN / ZH bilingual dictionary
│       └── main.js            # Theme toggle, i18n, email copy toast, ScrollSpy
├── index.html                 # Main single-page academic homepage
├── publications.html          # Redirects to index.html#publications
├── awards.html                # Redirects to index.html#awards
├── git-tutorial.md            # Personal Git quick-reference notes
├── LICENSE                    # MIT License
└── README.md                  # This file
```

## Updating Content

1. Edit bilingual text in `assets/js/lang.js` (`en` and `zh` objects) and keep default English fallback text in `index.html` in sync.
2. When changing `style.css` or JS files, bump the `?v=...` query parameter in `index.html` to bust browser caches immediately.
3. Commit and push to `main` to deploy automatically via GitHub Pages.

## License

MIT License © 2026 Wancheng Zhang.
