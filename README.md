# Portfolio

Personal portfolio site for Marcus Larsson, published at <https://marreluring.github.io/portfolio>.

Static HTML/CSS with Bootstrap 3.4.1 (modals) and jQuery, styled with Sass.

## Structure

```
dist/    Published site (HTML, compiled CSS, JS, images)
scss/    Sass sources, compiled to dist/css/main.css
```

## Development

```sh
npm install
npm run sass     # watch and compile scss/ to dist/css/main.css
npm run build    # one-off compressed build
npm run deploy   # build and publish dist/ to GitHub Pages (gh-pages branch)
```

Requires Node 18+.

## Security notes

- Each page sets a Content-Security-Policy via `<meta>` (GitHub Pages cannot set headers). Update it if you add third-party scripts, styles or fonts.
- Third-party scripts are loaded with Subresource Integrity hashes.
- External links that open in a new tab use `rel="noopener noreferrer"`.
- Do not commit credentials or tokens. Report security issues via GitHub's private vulnerability reporting.

## License

MIT
