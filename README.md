# The Financial Lyon website

Plain HTML, CSS and JavaScript. There is no build step: the files here are the website.

- Each page is a folder with an `index.html`. The homepage is the `index.html` at the top level.
- `style.css` and `app.js` are shared by every page. The header and footer are repeated in each page, so a change to them must be made in all pages, including `404.html`.
- `images/`, `media/` and `wp-content/uploads/` hold pictures, videos and PDFs. The PDFs keep the addresses they had on the WordPress site.
- `vercel.json` holds the settings and redirects for Vercel. `.htaccess` holds the same redirects for Apache hosting such as SiteGround. Change both together.

## Publishing

`main` is the live version. Changes are made on a branch and opened as a pull request, then merged into `main` once approved.
