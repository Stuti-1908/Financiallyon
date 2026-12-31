# The Financial Lyon website

Plain HTML, CSS and JavaScript. There is no build step: the files here are the website.

- Each page is a folder with an `index.html`. The homepage is the `index.html` at the top level.
- `style.css` and `app.js` are shared by every page. The header and footer are repeated in each page, so a change to them must be made in all pages, including `404.html`.
- The dated promotion on the Rock Star Life Academy page turns into its evergreen version by itself. The dates are in the `data-until` and `data-from` attributes on that page.
- To use a GoHighLevel form in place of a page's own form, add its form ID to the `GHL` list in `app.js`.
- `images/`, `media/` and `wp-content/uploads/` hold pictures, videos and PDFs. The PDFs keep the addresses they had on the WordPress site.
- `vercel.json` holds the settings and redirects for Vercel. `.htaccess` holds the same redirects for Apache hosting such as SiteGround. Change both together.

## Publishing

`main` is the live version. Changes are made on a branch and opened as a pull request, then merged into `main` once approved.

The Vercel project `financial-lyon-website-v2` is connected to this repository. It makes a preview address for every pull request, and publishes `main` at https://financial-lyon-website-v2.vercel.app.

Keep this repository under the GitHub account that Vercel is connected to. If it moves to another account, Vercel stops making previews and publishing.
