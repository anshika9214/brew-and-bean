# Brew & Bean — Artisan Café Website

A responsive, single-page website for **Brew & Bean**, a neighborhood café serving small-batch coffee, loose-leaf teas, morning pastries, and toasted sandwiches. Built with clean **HTML, CSS, and JavaScript**.

## Features

- **Home & Navigation** — Custom SVG logo crest, sticky frosted header with active scroll tracking, responsive mobile hamburger drawer, sunlit hero banner, and **"Explore Our Menu"** CTA.
- **Interactive Menu (10 Items)** — Filterable across **Coffee**, **Tea**, **Pastries**, and **Sandwiches** with live item counts, dietary tags, and a **Product Detail Modal** (tasting notes, serving size, allergens, and a one-click **"Ask About This Item"** shortcut that pre-fills the contact form).
- **About Section & Gallery** — Café introduction, story, key highlights, and a 3-photo gallery with a keyboard-accessible **Lightbox**.
- **Contact Section** — Clickable phone, email, and address cards with one-click **Copy** buttons and toast feedback, a stylized neighborhood map preview, and a validated **Contact Form** (`Name`, `Email`, `Message`) with confirmation state.
- **Responsive & Accessible** — Tested across desktop (`1440×900`), tablet (`768×1024`), and mobile (`390×844`) with zero horizontal overflow, `44px+` mobile tap targets, semantic landmarks, and reduced-motion support.

## Project Structure

```text
brew-and-bean/
├── index.html   # Page markup, SVG logo, sections, and modals
├── styles.css   # Warm editorial design system and responsive layout
├── script.js    # Menu filtering, modals, lightbox, nav, and form validation
└── images/      # Local café and menu photography
```

## Getting Started

Open `index.html` directly in any modern browser, or serve locally:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Connect the Contact Form (Web3Forms)

The contact form is wired to [Web3Forms](https://web3forms.com/) and configured to display `hello@brewandbean.in` as the café contact email.

1. Visit <https://web3forms.com/#start>, enter `hello@brewandbean.in`, and request a free Access Key.
2. Open the email sent to `hello@brewandbean.in` and copy your Access Key.
3. Open `script.js` and replace `"YOUR_WEB3FORMS_ACCESS_KEY"` on the line below with your real key:

```js
const WEB3FORMS_ACCESS_KEY = "YOUR_WEB3FORMS_ACCESS_KEY";
```

4. Commit and push the change so GitHub Pages redeploys.
5. Submit a test enquiry on the live site and confirm it arrives in `hello@brewandbean.in`.

## Before Publishing Live

- Replace the remaining sample phone number, street address, and hours in `index.html` if needed.
- Confirm your Web3Forms Access Key is saved in `script.js` (until configured, the form shows an honest warning notice instead of a fake success message).
