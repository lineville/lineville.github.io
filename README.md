# lineville.github.io

My personal site. Plain HTML, CSS and JavaScript in `site/`, with no build step and no dependencies to go stale.

```bash
python3 -m http.server 8000 --directory site
```

- `site/content.js` has all the words. Start there.
- `site/index.html` is the page: styles, layout and the scene behind it (sunset, night, sunrise, and dots that fold into diagrams).
- `site/sw.js` clears the old site out of returning visitors’ browsers. Keep it for a year or so.
- `site/vendor` has Three.js, under its MIT license, and GoatCounter's counting script, under its ISC license.

A project can carry a label such as "Coming soon" or "Archived". One with an empty link isn't clickable. To launch Shadow Swing, add its link and remove its label.

The scene's colors are in `PAL` in `site/index.html`, and the five stripe colors used all over the page are in `STRIPES` and `LIT`. The text color for the sunrise is `--dk` in the CSS. The stripes' thickness and spacing are `THICK` and `GAP`. How far the sun sinks into the dots is `SAG`. The cutout sitting on the stripes is `img/sitting.webp`, and its size is `ME`. `img/share.jpg` is the picture that shows when someone shares the link: a screenshot of the top of the page, so retake it if that changes. If a browser can’t show 3D graphics, `plain()` draws the same scene without the dots.

Visits are counted with [GoatCounter](https://www.goatcounter.com), without cookies. The numbers are at `lineville.goatcounter.com`, and the code is `goatcounter` in `site/content.js`. To leave your own visits out, open the site once in each of your browsers with `#toggle-goatcounter` at the end of the address.

Pushing to `main` deploys.
