# lineville.github.io

My personal site. Plain HTML, CSS and JavaScript in `site/`, with no build step and no dependencies to go stale.

```bash
python3 -m http.server 8000 --directory site
```

## Proposal stage

`site/index.html` is a chooser for four working designs. They share the words in `site/content.js` and the WebGL helpers in `site/gl.js`.

| Folder | Idea | Prompted by |
| --- | --- | --- |
| `site/corridor` | An endless pencil-drawn hall with doors into colour | Tomasz Szmajda's hand-drawn 3D portfolio |
| `site/ink` | Letters made of wet, marbled ink | Propagande's ink shader |
| `site/form` | One striped sculpture that keeps changing shape | Houmahani Kane's morphing sphere |
| `site/room` | A concrete hall, a sun, and dust that spells | Brice Deguigne's 2026 portfolio |

All code and artwork here is original. Three.js is vendored in `site/vendor` under its MIT licence.

Once one is picked it moves to `site/index.html` and the other three are deleted. Pushing to `main` deploys, so don't merge before then.
