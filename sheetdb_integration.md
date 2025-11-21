SheetDB integration (send feedback to Google Sheets)
----------------------------------------------------

1) Create a Google Sheet with column headers matching the fields you plan to send. Example headers:
   productId, name, rating, comment, date

2) Go to https://sheetdb.io and create a new SheetDB API for your sheet (they will give you an endpoint URL).

3) In the plain app (app.js) find the placeholder:
   const SHEETDB_URL = '';
   Replace '' with your SheetDB endpoint URL.

4) The app sends payload as JSON:
   { productId, name, rating, comment, date }

5) Test the form by submitting feedback. Verify that the row appears in your Google Sheet.

Notes:
- SheetDB has a free tier. Follow their docs for rate limits and authorization options.
- If you prefer not to use SheetDB, the demo already saves feedback to localStorage (key: jolicare_feedback).
