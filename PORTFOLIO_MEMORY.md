# Shivamani — 3D Artist Portfolio Memory

- **Owner:** Shivamani (`3D Artist & 3D Generalist`)
- **Project Root:** `D:\Antigravity\Storage\Shivamani_3D_Portfolio`
- **Resume Source:** `D:\Antigravity\Job_Search\Resume\Shivamani_3D_Artist_Resume.pdf`
- **ArtStation:** `https://www.artstation.com/shivamanimokka`
- **LinkedIn:** `https://www.linkedin.com/in/shivamanimokka36`
- **Email:** `mokkashivamani@gmail.com`
- **Phone:** `+91 8008323196`
- **Hosting:** GitHub Pages (`https://github.com/shivamani6966/Portfolio`)
- **Live URL:** `https://shivamani6966.github.io/Portfolio/`
- **GitHub Repo:** `https://github.com/shivamani6966/Portfolio.git` (`main` branch, auto-deploys on push)
- **Previous Netlify URL:** `https://precious-heliotrope-d57a48.netlify.app`

## Structure
- `index.html` — Main portfolio landing page (vibrant dark theme, category filters, experience, skills, contact)
- `project.html` — Dedicated project detail page (`?id=<project-id>`) with HD Lightbox viewer & Next/Prev navigation
- `assets/css/style.css` — All responsive styles & animations
- `assets/js/projects.js` — Project titles, descriptions, tools, cover & gallery image arrays
- `assets/js/main.js` — Custom cursor, filtering, dynamic detail page rendering, lightbox
- `assets/images/` — Place real exported ArtStation renders here

## Update Workflow
1. Edit the requested HTML/CSS/JS or swap images in `assets/images/`.
2. Update `assets/js/projects.js` if adding/renaming projects or gallery renders.
3. Bump cache-bust query strings (`?v=N`) in `index.html` / `projects.js` so mobile browsers never show stale cached assets.
4. Push `D:\Antigravity\Storage\Shivamani_3D_Portfolio` to GitHub `origin main` (auto-deploys to GitHub Pages).
5. **Mandatory Rule (2026-12-20):** ALWAYS verify every portfolio update works properly on **BOTH Desktop AND Mobile** before confirming done.
6. Record any new user corrections/preferences in this file with the date.
