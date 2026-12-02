# Leon Williams — Portfolio

A responsive static portfolio built with plain HTML, CSS, and a small amount of vanilla JavaScript. There is no framework, package manager, or build step.

## Run locally

Open `index.html` directly in a browser, or start a local server from this folder:

```sh
python -m http.server 8000
```

Then visit <http://localhost:8000>. A local server is recommended because the site uses root-relative links such as `/assets/css/styles.css`.

## Update project cards

Edit the `projects` array near the top of `assets/js/main.js`. Each entry has an `id`, `title`, `description`, up to three `tags`, `status` (`Planned`, `In Progress`, or `Live`), a `featured` boolean, an integer `order`, and links for `caseStudy`, `github`, and `video`. Featured projects (`featured: true`) render first in the larger two-column Featured Work grid; supporting projects render in the three-column Supporting Projects grid. The `order` field controls display order across both tiers. Use a real URL when available; leave `#` for a link that is not ready. The card renderer marks unavailable links and safely creates text content.

## Personalize before launch

- Replace `YOUR_EMAIL@example.com` and `YOUR_LINKEDIN` in `index.html`.
- Add `assets/Leon_Williams_Resume.pdf`.
- Replace the Open Graph image and favicon placeholders in `assets/img/`.
- Edit the About copy and placeholder notes in `index.html`.
- Replace project-template copy and source rows with verified information. `time-to-power-atlas.html` is a planned-project example with no verified findings yet.
- Fill in the anonymized false-completion case study on `how-i-work.html`.
- Review metadata, dates, descriptions, and the verification log before publishing.

## Deploy

### GitHub Pages

1. Push the site files to a GitHub repository.
2. In **Settings → Pages**, select the branch and the repository root as the publishing source.
3. Save and wait for GitHub Pages to publish the site. Because the pages use root-relative paths, deploy at the domain root (or adjust the paths if using a project subpath).

### Netlify

1. Import the repository into Netlify, or drag the site folder into Netlify Drop.
2. Leave the build command empty and set the publish directory to the repository root (`.`).
3. Deploy. No build output directory is needed.

## Structure

```text
index.html
how-i-work.html
projects/
  project-template.html
  time-to-power-atlas.html
assets/
  css/styles.css
  js/main.js
  img/.gitkeep
VERIFICATION.md
README.md
```
