# ChainValue Company — website

Marketing site for **ChainValue Company**: defensible valuations of Latin American companies for U.S. private equity and venture funds. Tagline: *Valuations you can defend.*

Static HTML and CSS, no build step and no dependencies. Open `index.html` in a browser, or serve the folder with any static host (GitHub Pages, Vercel, Netlify, Hostinger).

```
python3 -m http.server 8000   # then open http://localhost:8000
```

## Pages

| File | Purpose |
|---|---|
| `index.html` | Home: who it is for, the interactive entry-price instrument, the three services |
| `services.html` | ChainValue Indicative, Comprehensive and Attested, side by side |
| `how-it-works.html` | What the fund sends, what we calculate, what it receives, boundaries |
| `sample-memo.html` | Illustrative memo (fictitious company Frio Sul Logística) |
| `methodology.html` | Basis of value, source rules, comparables, country risk, currency, coverage |
| `insights.html` | First article: "Only 24 of 109" |
| `about.html` | Why ChainValue exists and how it stays accountable |
| `faq.html` | Objections: coverage, signatures, confidentiality, limits |
| `contact.html` | Scoping-call request form |

Shared files: `assets/site.css`, `assets/site.js`, `assets/favicon.svg`.

## Before going live

- **Contact inbox.** The form opens the visitor's email client addressed to `CONTACT_EMAIL` in `assets/site.js` (currently `contact@chainvaluecompany.com`). Register the domain and the inbox, or replace the form with a form service endpoint.
- **Domain.** `chainvaluecompany.com` was free on 12-Dec-2026; not yet registered.
- **Trademark.** Exact-name searches in USPTO and INPI found no conflict on 12-Dec-2026. A trademark lawyer should clear classes 35 and 36 before filing.
- **Attested signatories.** The site promises a regulated adviser or specialist lawyer signs Attested reports, named in each report. Have at least one signatory engaged before selling that service.
- **Data protection.** The FAQ says documents move only after an NDA. Add storage, retention and DPA terms once they are decided.

## Content rules

- No invented clients, testimonials, credentials or signatories.
- The sample memo and every case figure are labelled as a fictitious company; market inputs (Damodaran Jan-2026, Selic Dec-2026, TTR/Datasite Q3-2026) are real and dated.
- No published prices or delivery times until they are decided.
