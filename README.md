# Nicco & Associates — Chartered Accountants & Business Advisors

A modern, responsive multi-view web application for **Nicco & Associates**, a peer-reviewed Chartered Accountancy firm, featuring smooth page-to-page transitions, bespoke inline SVG vector graphics, an above-the-fold enquiry form, dedicated pages with separate enquiry forms for all 8 services, and an interactive FY 2025–26 Indian Tax & Financial Calculator suite.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-006C4E?style=for-the-badge&logo=github)](https://piyushgpt2908.github.io/nicco-associates-ca-firm/)
[![Typography](https://img.shields.io/badge/Fonts-League%20Spartan%20%2B%20Manrope-001428?style=for-the-badge)](https://fonts.google.com/)
[![Pages](https://img.shields.io/badge/Routes-15%20Views-0F2942?style=for-the-badge)](#-features)

---

## Live Preview

- **Live Demo URL:** https://piyushgpt2908.github.io/nicco-associates-ca-firm/
- **Repository:** https://github.com/Piyushgpt2908/nicco-associates-ca-firm

---

## Demo Video

Animated walkthrough showing the Home Enquiry Form, smooth page-to-page transitions, category filtering, individual service page with interactive document checklist, and live tax calculators:

![Nicco & Associates Website Demo Walkthrough](docs/media/demo.gif)

- [Download / Watch Full HD Demo Video (MP4, 1280×720)](docs/media/demo.mp4)

---

## Screenshots

| Home Hero & Instant Enquiry Form | Services Catalog & Filters |
| :---: | :---: |
| ![Home Hero and Enquiry Form](docs/media/home-hero.png) | ![Services Catalog](docs/media/services-catalog.png) |

| Dedicated Service Page (ROC Compliance) | Interactive FY 2025–26 Tax Calculators |
| :---: | :---: |
| ![Individual Service Page with Separate Enquiry Form](docs/media/service-detail.png) | ![Tax and Financial Calculators](docs/media/calculators.png) |

---

## Architecture Diagram

```mermaid
flowchart TD
    Host["Static Hosting<br/>GitHub Pages / server.js (Node HTTP)"] --> Entry["index.html<br/>App Shell, Sticky Nav, Mobile Drawer & Blog Modal"]

    Entry --> Styles["Styling & Motion<br/>Tailwind Config + css/styles.css<br/>(League Spartan + Manrope, Keyframes, Scroll Reveal)"]
    Entry --> Router["SPA Router & Transition Engine<br/>js/app.js<br/>(#route-progress, .page-stage enter/leave, #nav-active-pill)"]

    Router --> Pages["Page Templates<br/>js/pages-data.js<br/>(Home, Services, About, Calculator, Blog, Insights, Contact)"]
    Router --> Services["Service Detail Builder<br/>js/services-data.js<br/>(8 Individual Service Pages + Separate Enquiry Forms)"]
    Router --> Calc["Interactive Calculators<br/>js/calculators.js<br/>(Tax Regime, GST Split, Loan EMI SVG Donut, CTC, Capital Gains)"]

    Pages --> Vectors["Bespoke Inline SVG Library<br/>js/svg-assets.js<br/>(Brand Emblem, Category Vectors, Office Maps, Avatar Fallbacks)"]
    Services --> Vectors

    Services --> ServiceRoutes["8 Dedicated Service Routes<br/>#income-tax-filing • #gst-registration-filing<br/>#company-registration • #roc-compliance<br/>#audit-assurance • #accounting-bookkeeping<br/>#startup-advisory • #business-compliance"]
```

---

## Features

- **Landing Page Starts with Enquiry Form**: Immediately accessible consultation form on the right column of the Home Hero alongside firm credentials and call/WhatsApp actions.
- **Smooth Animated Page Transitions**: Hash-based SPA routing (`#home`, `#services`, `#about`, `#calculator`, `#blog`, `#insights`, `#contact`) with a top route progress sweep, exit/enter stage transitions, gliding emerald active-tab indicator, and `IntersectionObserver` scroll reveals.
- **8 Individual Service Pages with Separate Enquiry Forms**:
  - [Income Tax Filing](https://piyushgpt2908.github.io/nicco-associates-ca-firm/#income-tax-filing)
  - [GST Registration & Filing](https://piyushgpt2908.github.io/nicco-associates-ca-firm/#gst-registration-filing)
  - [Company Registration](https://piyushgpt2908.github.io/nicco-associates-ca-firm/#company-registration)
  - [ROC Compliance](https://piyushgpt2908.github.io/nicco-associates-ca-firm/#roc-compliance)
  - [Audit & Assurance](https://piyushgpt2908.github.io/nicco-associates-ca-firm/#audit-assurance)
  - [Accounting & Bookkeeping](https://piyushgpt2908.github.io/nicco-associates-ca-firm/#accounting-bookkeeping)
  - [Startup Advisory (Virtual CFO)](https://piyushgpt2908.github.io/nicco-associates-ca-firm/#startup-advisory)
  - [Business Compliance](https://piyushgpt2908.github.io/nicco-associates-ca-firm/#business-compliance)
- **Interactive Document Checklist**: Every service page includes a clickable document readiness checklist with a live progress bar alongside its dedicated enquiry form.
- **FY 2025–26 Tax & Financial Calculators**: Old vs. New Tax Regime comparator, GST Inclusive/Exclusive split bar, Loan EMI calculator with live SVG donut chart, CTC to Take-Home breakdown, and Capital Gains & Advance Tax estimator.
- **Bespoke Vector Graphics & Typography**: Inline SVG category illustrations, stylized Mumbai & Bengaluru office maps, `Material Symbols Outlined` icons, and `League Spartan` + `Manrope` typography.

---

## Project Structure

```text
CA-FIRM/
├── index.html             # Application shell, Tailwind config, shared header/footer & modal
├── server.js              # Lightweight Node.js static file server for local preview
├── css/
│   └── styles.css         # Page transitions, scroll-reveal animations, vector grids & keyframes
├── js/
│   ├── svg-assets.js      # Inline SVG logo, category vectors, office maps & avatar fallbacks
│   ├── calculators.js     # FY 2025-26 Tax, GST, EMI, CTC & Capital Gains calculators
│   ├── services-data.js   # 8 service definitions + individual service page & enquiry form builder
│   ├── pages-data.js      # Core 7 page templates & blog briefing data
│   └── app.js             # Hash router, smooth transitions, filters, checklists & form handlers
└── docs/
    └── media/             # Screenshots (PNG) & walkthrough demo video (GIF / MP4)
```

---

## Run Locally

```bash
git clone https://github.com/Piyushgpt2908/nicco-associates-ca-firm.git
cd nicco-associates-ca-firm
node server.js
```

Then open **http://localhost:3000** in your browser (or open `index.html` directly).
