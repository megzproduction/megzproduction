# MEGZ — Personal Portfolio (Ahmed Magdy)

Static site (HTML / CSS / JS) for GitHub Pages.

## Structure (files sit at the root of the repo)
```
index.html        main page
css/style.css     styles
js/main.js        animations, slider, project views, form, project data (PROJ, VIDS)
img/              logo, favicon, hero photos, and project images (one folder per project)
fonts/            Zanjabeel (Arabic font)
CNAME             custom domain (created by GitHub, keep it)
.nojekyll         tells GitHub Pages not to process the files
```

## Notes
- Form: sends to the owner's email through FormSubmit. The first submission triggers an activation email: click its link, then test again.
- New project: add it at the TOP of `PROJ` (or `VIDS`) in `js/main.js`, newest first, and upload its images into `img/projects/<project-name>/`.

## Form: fast delivery with Google Apps Script (recommended)
1. Go to script.google.com (signed in as ahmedmagdy.visual@gmail.com) and create a New project.
2. Replace the code with the contents of `form-backend.gs`, then Save.
3. Deploy > New deployment > type: Web app. Execute as: Me. Who has access: Anyone. Deploy, and allow the permissions (Gmail + Drive).
4. Copy the Web app URL and paste it in `js/main.js` as `var FORM_ENDPOINT='...';` then upload `main.js` to the repo.
5. Test the form. The success message only appears after the email was really sent. Briefs are also saved in a Drive folder called "MEGZ Project Briefs".
If you edit the script later, use Deploy > Manage deployments > Edit > New version.

While `FORM_ENDPOINT` is empty the form falls back to FormSubmit (slower, needs email activation).

## Language (EN / AR)
The button in the header switches the whole site between English (left-to-right) and Arabic (right-to-left, Zanjabeel font). All Arabic texts live in the `AR` object at the top of `js/main.js`: when you add a project, add its Arabic name/description there too.

## Projects and thumbnails
- Each project has its own folder in `img/projects/<project-name>/`. The `thumb.webp` is only the cover (home slide + project list); it is not one of the project's pages.
- Social media & Ads and Printing & Packaging projects go in `PROJ` (set `cat:'social'` or `cat:'print'`), newest first. Production videos go in `VIDS`.
- Near-square designs (1:1, 4:5, 3:4) show two per row; wide or tall designs get a full row, automatically.

## About page
- Opens from "More about me" (home About section) and directly at `yourdomain.com/#about-me`.
- The tools are in `index.html` (`<button class="tool" …>`): each has its brand colour in `--c` and `--cg` (the same colour as r,g,b). Logos are in `img/tools/`.
- Vision and Goals are plain lists in the same file; their Arabic is in the `AR` object in `js/main.js`.
