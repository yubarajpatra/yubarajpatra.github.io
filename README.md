# Yubaraj Patra – Portfolio

Static site (HTML, CSS, vanilla JS). No build step, no backend, free on GitHub Pages.

## Files
```
index.html  style.css  script.js  favicon.ico  favicon.svg
assets/profile.jpg  assets/resume.pdf  
```

## Before you publish
1. **Check `assets/resume.pdf`.** It is your CV and includes your phone number. If you do not want that public, replace it with a version without the number (keep the file name).

## Publish on GitHub Pages
1. Sign in at github.com and click **New repository**. Name it `yubaraj-patra-portfolio` (or `yubarajpatra.github.io`-style `<username>.github.io` for a root URL). Choose **Public**, then **Create repository**.
2. Click **uploading an existing file**. Drag in everything inside this folder (the files and the `assets` folder, not the zip itself). Click **Commit changes**.
3. Open **Settings > Pages**. Under **Build and deployment**, set Source to **Deploy from a branch**, Branch to **main**, folder **/ (root)**, then **Save**.
4. Wait 1–2 minutes and refresh. Your URL appears at the top of the Pages screen:
   - `https://<your-username>.github.io/<repository-name>/`
   - or `https://<your-username>.github.io/` if the repository is named `<your-username>.github.io`.
5. Add that URL to your LinkedIn profile.

To update later: open the repository, upload the changed file, commit. The site refreshes in a minute or two.

## Test locally
Open `index.html` in a browser, or run `python3 -m http.server` in this folder and visit http://localhost:8000.
