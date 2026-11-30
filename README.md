# Viswire Official Website (Static Multi-Page Build)

Zero-build-step static website built with **HTML5, Tailwind CSS (CDN), and Vanilla JavaScript**, ready for immediate deployment on **GitHub Pages, Netlify, Vercel, or cPanel/Apache**.

## Directory Structure
- `index.html` — Landing page (Hero, IIT Trust Strip, Dual Hardware + Software Pillars, Differentiators)
- `simulators.html` — Detailed hardware specs for Car, Motorbike, Bicycle, and Pedestrian VR simulators + Comparison Table
- `software.html` — Viswire SimX Core Engine, Viswire AD (Autoware/ROS 2), and Viswire ADAS Learning Suite (10 plugins)
- `connected-mobility.html` — Synchronized multi-modal V2V/V2I/V2P Connected Simulators & Indian Urban Emergency Braking benchmark
- `research.html` — IIT deployments, 9 R&D focus areas, and searchable/filterable peer-reviewed journal publications
- `about.html` — Company overview (Est. 2008, Chennai headquarters) & target sectors
- `contact.html` — Direct contact channels, social links, and interactive Request a Demo / Lab Quote form
- `assets/css/styles.css` — Custom dark-mode charcoal/amber theme tokens, blueprint grids, and typography
- `assets/js/main.js` — Mobile nav, active link highlighting, interactive tabs, publication search/filter, and form handling
- `assets/images/` — Official SVG logo and 16:9 media placeholders ready to swap with real photos/videos

## How to Customize Media & Contact Info
1. **Replace Media Placeholders:** Swap the `.svg` placeholders in `assets/images/` (`car-simulator.svg`, `motorbike-simulator.svg`, `bicycle-simulator.svg`, `pedestrian-simulator.svg`, `connected-lab.svg`, `viswire-simx.svg`, `viswire-ad.svg`, `adas-suite.svg`) with your high-resolution `.jpg`/`.png`/`.webp` photos (and update the filenames in the HTML if changing extensions).
2. **Update Contact & Social Links:** Search and replace `info@viswire-placeholder.com`, `labs@viswire-placeholder.com`, `+91 (000) 000-0000`, and `viswire-placeholder` social URLs across the HTML files.
3. **Connect Form Backend:** In `assets/js/main.js` (line 86), connect `#viswire-quote-form` to Formspree, Web3Forms, EmailJS, or your own API endpoint.
