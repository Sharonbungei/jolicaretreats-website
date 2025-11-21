Jolicare Treats — Demo storefront
================================

What you received
- Plain HTML/CSS/JS split version:
  - index.html
  - styles.css
  - app.js
- React starter (minimal files) in `/react_starter/` (App.jsx, index.jsx, styles)
- Documentation:
  - README.md (this file)
  - sheetdb_integration.md
  - image_suggestions.md

How to run (plain)
1. Open `index.html` in your browser (double-click or serve with a static server).
2. The app is a single-page app (hash routing). All state (cart, orders, feedback) is saved to `localStorage` for demo purposes.

How to run (React starter)
1. `cd react_starter`
2. `npm install` (or `yarn`)
3. `npm start`

SheetDB integration
-------------------
See sheetdb_integration.md for step-by-step instructions and code snippets to send feedback to a Google Sheet using SheetDB. The app includes a placeholder in `app.js` where you can add your SheetDB URL.

Images
------
The app uses placeholder images (via.placeholder). See `image_suggestions.md` for hand-picked image searches and free resources you can use.

Files you may want to customize
- styles.css — theming & spacing
- app.js — product data, SheetDB URL, and behavior
- index.html — meta tags, favicon, and hosting configuration

If you'd like, I can:
- Prepare a deployable ZIP for a static host (Netlify / Vercel) with a single click.
- Fully wire SheetDB and test the Google Sheet feed for you (you'll need to provide the Google Sheet or grant access).
- Convert the React starter into a full CRA/Vite project ready to deploy.

