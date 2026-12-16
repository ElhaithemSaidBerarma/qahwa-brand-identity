# Qahwa & Co. — Brand Identity

> An interactive brand guidelines site for a fictional specialty café in Algiers: logo system, colour, type, packaging and voice, presented like a premium brand case study.

**Live demo:** https://elhaithemsaidberarma.github.io/qahwa-brand-identity/

![Qahwa & Co. brand guidelines](docs/screenshot.png)

## The idea

The arch is the door of the Kasbah; the cup is what waits inside. The mark pairs a Maghrebi horseshoe arch with a zellige eight-point star and two lines of steam, set beside a warm serif wordmark and the Arabic word **قهوة**.

## Features

- **Logo system**: primary lock-up, circular badge and icon, all hand-built SVG, with a construction grid and approved colourways
- **Clear space and minimum sizes**, plus six misuse examples
- **Colour palette** of 7 colours with HEX, RGB and CMYK values (click to copy), a proportion bar and WCAG contrast pairings
- **Typography**: Fraunces, Manrope and Reem Kufi specimens, a type scale and a live type tester (your text is remembered)
- **12-icon set** drawn to the logo's line quality (click to copy SVG) and a zellige pattern in three colourways
- **Business card** mockup that flips in 3D, plus a take-away cup and a retail coffee bag built in SVG
- **Tone of voice**: principles, "we say / we avoid", and the tagline in French, English and Arabic (RTL)
- **Downloads**: SVG and PNG (2048 px, fonts embedded) for every logo, CSS and JSON design tokens, and a single zip with everything
- Dark mode, keyboard-accessible controls, `prefers-reduced-motion` support, responsive from 360 px

## Tech stack

Vite · React · TypeScript · Tailwind CSS v4 · Framer Motion · JSZip · GitHub Pages (Actions)

## Run locally

```bash
git clone https://github.com/ElhaithemSaidBerarma/qahwa-brand-identity.git
cd qahwa-brand-identity
npm install
npm run dev
```

`npm run build` makes the production bundle in `dist/`.

## Data

Data is stored locally in your browser: only your theme choice and type-tester text, in `localStorage`. There is no backend.

---

Qahwa & Co. is a fictional brand created for a portfolio case study. Design and code by **El haithem Said Berarma**. Released under the MIT License.
