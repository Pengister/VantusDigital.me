# Vantus Digitals — Website

Production website for **Vantus Digitals** (a brand of VC Integrated Ventures Limited).

**Live URL:** https://vantusdigital.me

---

## Project Structure

```
vantus-digitals/
├── index.html          # Main homepage
├── privacy.html        # Privacy Policy (required by Meta)
├── terms.html          # Terms & Conditions (required by Meta)
├── css/
│   └── style.css       # All styles
├── js/
│   └── layout.js       # Shared nav + footer injector
└── images/
    └── logo.png        # Vantus Digitals logo (PNG with transparency)
```

---

## Deploying to GitHub Pages

1. Push this repository to GitHub
2. Go to **Settings → Pages**
3. Set source to `main` branch, root `/`
4. Your site will be live at `https://yourusername.github.io/vantus-digitals`

To use your custom domain `vantusdigital.me`:
1. Add a `CNAME` file to the root with content: `vantusdigital.me`
2. In your domain DNS settings, add:
   - `A` records pointing to GitHub Pages IPs:
     ```
     185.199.108.153
     185.199.109.153
     185.199.110.153
     185.199.111.153
     ```
   - Or a `CNAME` record: `www` → `yourusername.github.io`

---

## Deploying to Any Static Host (Netlify, Vercel, cPanel)

This is a pure static site — no build step required.

**Netlify:** Drag and drop the `vantus-digitals/` folder into Netlify Drop.

**cPanel / FTP:** Upload all files to `public_html/` maintaining the folder structure.

**Vercel:** `vercel deploy` from the project root.

---

## Customisation Checklist Before Go-Live

- [ ] Replace `images/logo.png` if you have an updated logo file
- [ ] Update phone number if it changes (search for `+2348117663143`)
- [ ] Update email if it changes (search for `hello@vantusdigital.me`)
- [ ] Add RC Number once confirmed (search for `RC No. on file`)
- [ ] Connect a real contact/booking form (replace mailto links with Calendly embed or Tally form)
- [ ] Add Google Analytics tag inside `<head>` of each page when ready
- [ ] Once Meta Business is approved, add trust badges back to the trust bar in `index.html`

---

## Meta Business Verification Notes

The following pages are required by Meta for Business verification:
- `/privacy.html` — Privacy Policy ✅
- `/terms.html` — Terms & Conditions ✅

Both pages include the independent company disclaimer clarifying no affiliation with Meta Platforms, Inc.

---

## Brand

| Token | Value |
|---|---|
| Deep Navy | `#0B1026` |
| Royal Purple | `#6D5AE6` |
| Amber Orange | `#FF9F1C` |
| Font | Manrope (Google Fonts) |

---

© 2025 VC Integrated Ventures Limited trading as Vantus Digitals
