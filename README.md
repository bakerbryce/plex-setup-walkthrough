# Friendly Interactive Setup Walkthrough for Plex

A lightweight, mobile-responsive static website designed for hosting on **GitHub Pages**. It guides non-technical users and seniors one tap at a time through accepting a Plex invitation, signing in with Google or Apple ID, installing the Plex app on their TV/streaming device, and linking their TV via `plex.tv/link`.

## Included Files

* `index.html` — Main webpage structure and sticky sequence tracker.
* `styles.css` — High-contrast, large-text, mobile-responsive styling.
* `app.js` — Step-by-step navigation logic, visual UI mockups, and interactive TV/streaming device tabs (Amazon Fire Stick, Roku, Apple TV, Samsung/LG Smart TV, and Google TV).

## How to Publish on GitHub Pages

1. Create a new public repository on GitHub (for example, `plex-setup-guide`).
2. Upload `index.html`, `styles.css`, and `app.js` to the root of the repository.
3. Open your repository **Settings** → **Pages**.
4. Under **Build and deployment**, set **Source** to **Deploy from a branch**, select `main` and `/ (root)`, and click **Save**.
5. Share the resulting `https://<your-username>.github.io/plex-setup-guide/` link with your recipients.
