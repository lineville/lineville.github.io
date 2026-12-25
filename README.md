# lineville.github.io

My personal site. Plain HTML, CSS and JavaScript in `site/`, with no build step and no dependencies to go stale.

```bash
python3 -m http.server 8000 --directory site
```

- `site/content.js` has all the words. Start there.
- `site/index.html` is the page: styles, layout and the scene behind it (sunset, night, sunrise, and dots that fold into diagrams).
- `site/vendor` has Three.js, under its MIT licence.

A project with an empty link shows as "Coming soon" and isn't clickable. Add the link to switch it on.

The scene's colors are in `PAL` and `HI` in `site/index.html`. The text color for the sunrise is `--dk` in the CSS.

Pushing to `main` deploys.
