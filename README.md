# Cryptography and Network Security (CNS) Academic Portfolio

**Student:** Subramanya S Kaktikar  
**SRN:** 02FE24BCI023  
**Department:** Computer Science and Engineering  
**University:** KLE Technological University, Dr. M. S. Sheshgiri Campus, Belagavi  
**Subject:** Cryptography and Network Security (Semester 05)  

## Overview

This multi-page academic portfolio preserves all 15 original Cryptography and Network Security laboratory experiments, procedures, Python programs, shell/OpenSSL/Snort commands, observations, and 26 original lab captures (`image1.jpeg` and `image2.png`–`image26.png`), styled with the **Midnight Cyber** theme.

- **Experiments 01–10:** Include an interactive in-browser Python runner powered by Pyodide (`js/run.js` Web Worker) so each cipher/algorithm can be tested directly on the page.
- **Experiments 11–15:** Include interactive recorded walkthroughs, checkpoint selectors, and prediction quizzes alongside the original lab captures.
- **Lab Report:** Full printable report (`lab-report.html`) with print-optimized CSS (`Print / Save PDF`).

## Project Structure

```text
portfolio/
├── index.html                  # Home page
├── experiments.html            # Experiment Index with category filter & search
├── lab-report.html             # Complete printable Lab Report (all 15 experiments)
├── about.html                  # Student & portfolio overview
├── experiments/
│   └── exp-01.html .. exp-15.html
├── css/
│   └── styles.css              # Midnight Cyber theme, responsive & print styles
├── js/
│   ├── data.js                 # Original 15 experiments dataset
│   ├── app.js                  # Shared navigation, hydration, runners & lightbox
│   └── run.js                  # Pyodide Web Worker for Experiments 01–10
├── assets/
│   └── images/
│       ├── image1.jpeg         # Campus photo
│       └── image2.png .. image26.png
└── README.md
```

## Running Locally

> **Note:** Serve the site over HTTP (rather than opening `file://` directly) so the `js/run.js` Web Worker for live Python execution works in all browsers.

Using Python 3:

```powershell
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

## Deployment Instructions (When Ready to Publish)

This is a 100% static website with no build step required:

1. **GitHub Pages:**
   - Push this folder to a GitHub repository.
   - Go to **Settings → Pages → Build and deployment**.
   - Select **Deploy from a branch** (`main`, `/ (root)`) and save.
2. **Netlify / Vercel / Cloudflare Pages:**
   - Connect the repository or drag-and-drop the project folder.
   - Leave the build command empty and set the publish/output directory to `.` (root).
"# cns-academic-portfolio" 
