# Don Bosco Matric. Hr. Sec. School, Peravallur — Redesigned Static Website

Fast, mobile-first, 100% static 5-page public frontend replacing the old text-as-image pages while keeping the existing **Smart School ERP** intact for Student Login, Teacher Login, and Online Admission.

## Files Included
- `index.html` — Home (hero carousel, quick stats, welcome overview, facilities preview, latest news, admission CTA)
- `about.html` — School history (est. 1976, 50 years), Vision/Mission/Values, Correspondent (`Rev. Fr. M. Arulraj`) & Principal (`Rev. Sr. Savariammal, M.Sc., B.Ed.`) messages
- `facilities.html` — Academic pathway (`LKG – XII`), filterable cards for all 7 facilities, and Mobile App spotlight
- `gallery.html` — 9 real 2025–2026 albums with working lightbox (`×`, arrows, `Esc`, backdrop close, spinner) + updated News & Announcements
- `contact.html` — Address (`PIN 600082`), embedded Google Map, clickable `tel:` link, `donboscomatric@yahoo.com` + Copy Email button, tabbed Contact/Complain form (Web3Forms ready)
- `styles.css` & `script.js` — Shared design system and interactivity
- `robots.txt` & `sitemap.xml` — Basic SEO setup

## Quick Launch Steps (Owner Only)
1. **Web3Forms Key:** Get a free key at [web3forms.com](https://web3forms.com/) using `donboscomatric@yahoo.com`, then replace `YOUR_WEB3FORMS_ACCESS_KEY` in `contact.html`.
2. **Real Lab Photos (optional):** Replace the 6 Stitch facility photos in `assets/images/facility-*.png` if the school provides real photos of Smart Class, Computer Lab, Science Labs, Math Lab, Communication Lab, and Activities.
3. **Mobile App Store Links:** Replace the placeholder store buttons in `facilities.html` with the school's confirmed active download link (Android package detected: `com.boscosoft.donBoscoMatricPeravallur`).
4. **Deploy Free:** Push to GitHub / Vercel / Netlify (`.gitignore` already excludes `_stitch_export/` and the audit PDF).

## Separate ERP Bugs to Flag to NuraV Tech
These live inside the Smart School CMS backend (outside this static frontend):
1. `/online_admission`: Mandatory **Date Of Birth \*** field is disabled (`disabled`) and uneditable.
2. `/online_admission`: **"Check Your Form Status"** modal renders behind the sticky header/backdrop (`z-index` conflict).
3. `/site/userlogin` & `/site/login`: School logo has no link back to the homepage; Teacher Login opens a page titled **"Admin Login"**.
4. `/online_admission`: Add server-side spam/rate-limit protection or CAPTCHA.
