# Stazy Concept Website

Static 3-page global event services website for **Stazy Concept** (registered November 1, 2012), hosted at `https://stazyevents.dpdns.org/` (with permanent redirect from `stazy-events.vercel.app` via `vercel.json`).

- `index.html`: Home (hero, global positioning, stats since 2012, 6 static service cards with photos & quote links, service area, testimonials, founder profile, static header/footer)
- `gallery.html`: Portfolio grouped by event type with category filters, social links, and an accessible `<dialog>` lightbox
- `contact.html`: Global booking & quote enquiry form (WhatsApp primary `+2348031813348` or email `stazyconcept@gmail.com`) and contact details

## Adding 20–40 Real Event Photos
1. Place optimized photos inside `images/` (e.g., `images/wedding-vi-01.jpg`).
2. Open `gallery.html`, find the matching `<div class="gallery-group" data-category="...">` section, and duplicate an `<article>` card with your image path, title, and description.

## Updating Contact Details or Social Links
- Update the visible links in the static `<nav>`, `<footer>`, and floating WhatsApp button in `index.html`, `gallery.html`, and `contact.html`, plus the `STAZY` object at the top of `assets/site.js`.

## Hosting & Domain on Vercel
- `vercel.json` redirects `stazy-events.vercel.app` permanently to `https://stazyevents.dpdns.org/`.
- Also ensure `stazyevents.dpdns.org` is added and set as the primary domain in your Vercel project settings.
