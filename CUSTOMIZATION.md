# Three-Minute Customization

Everything business-specific lives in **`src/business.config.js`**. You should not need to touch any other file.

1. **Identity**: set `BUSINESS_NAME`, then `shortName` (used for the logo, hero watermark and footer wordmark) and `descriptor` (the small line under the logo).
2. **Contact**: `phoneDisplay`, `phoneLink`, `whatsappNumber` (digits only, with country code), `location`, `hours`, `email`, `instagram`, `facebook`. Empty values are hidden automatically.
3. **Hero image**: add `public/hero.jpg` (at least 2000px wide, landscape), or point `heroImage` at another path or URL. A stock photo is used until then.
4. **Portfolio**: put the client's photos in `public/` and list them in `LOCAL_GALLERY_IMAGES` with a `title`, `category` and `alt`. The first image also appears in the hero "Featured project" card and the Studio section, and the third appears as the small Studio photo. The 12-column editorial grid is tuned for 5 images; extra images flow in as standard tiles.
5. **Highlights**: replace `HIGHLIGHTS` with real figures (e.g. projects completed, years in business) once confirmed.
6. **Testimonials**: add real client quotes to `TESTIMONIALS`. The section stays hidden while the list is empty.
7. Update the default `<title>` and meta description in `index.html` (they are also set at runtime from the config).
8. Run `npm run build`, then deploy the `dist/` folder.

The service descriptions, process steps, values and FAQ copy are in their components under `src/components/` if a client needs different wording.
