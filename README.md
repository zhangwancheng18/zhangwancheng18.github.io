# Wancheng Zhang's Personal Website

## Introduction

Welcome to the source code of my personal academic website.

This website has been entirely redesigned with a focus on modern web aesthetics, minimalism, and high performance. It operates as a pure frontend mult-page application (MPA) built without complex build steps or heavy frameworks.

:milky_way: **Demo:** [https://zhangwancheng18.github.io/](https://zhangwancheng18.github.io/)

## Key Features

- **Multi-Page Architecture**: Divided into distinct logical sections (`index.html`, `publications.html`, `awards.html`) for cleaner navigation and SEO optimization.
- **Zero-Build Step**: Directly uses raw HTML, CSS, and JS. No Webpack, Vite, Node.js or static site generators required.
- **Client-Side i18n (Internationalization)**: Real-time, flicker-free switching between English (`en`) and Chinese (`zh`) managed natively through JavaScript objects and `localStorage`.
- **Dark/Light Mode**: Smooth transitions between theme modes utilizing CSS variables and `data-theme` attributes.
- **Premium Aesthetics**: Incorporates modern design practices like Glassmorphism, smooth `cubic-bezier` hover micro-animations, and rich typography using the `Inter` font family.

## Repository Structure

```text
📦 zhangwancheng18.github.io
 ┣ 📂 assets
 ┃ ┣ 📂 css
 ┃ ┃ ┗ 📜 style.css         # Core design system and theme variables
 ┃ ┣ 📂 img
 ┃ ┃ ┗ 📜 photo.jpg         # Profile avatar
 ┃ ┗ 📂 js
 ┃   ┣ 📜 lang.js           # Comprehensive i18n dictionary for both languages
 ┃   ┗ 📜 main.js           # Logic handling theme toggles and language updates
 ┣ 📜 index.html            # Home & Biography Page
 ┣ 📜 publications.html     # Publications & Research Page
 ┣ 📜 awards.html           # Honors & Awards Page
 ┣ 📜 git-tutorial.md       # A personal learning guide on Git basics
 ┗ 📜 README.md             # This file
```

## How to Edit Content

To update the textual information on the website (e.g., adding a new publication or award):
1. Open `assets/js/lang.js`.
2. Locate the respective language object (`en` or `zh`).
3. Modify the existing string or add a new key-value pair.
4. If adding a new element, insert the corresponding `data-i18n="your.new.key"` attribute in the target `.html` file.

## License

Copyright 2025, Wancheng Zhang. All Rights Reserved.
