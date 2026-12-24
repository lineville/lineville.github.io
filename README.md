# lineville.github.io

My personal site. Plain HTML, CSS and JavaScript in `site/`, with no build step and no dependencies to go stale.

```bash
python3 -m http.server 8000 --directory site
```

## Proposal stage

`site/index.html` is a chooser for two working designs. They share the words in `site/content.js`, the photos in `site/img` and the helpers in `site/gl.js`.

| Folder | Idea |
| --- | --- |
| `site/form` | A white (or dark) product-style page with one 3D object that changes shape by section |
| `site/horizon` | Sunset, night and sunrise as you scroll, with dots that fold into diagrams |

Three.js is vendored in `site/vendor` under its MIT licence. Earlier rounds are in the git history.

Once one is picked it moves to `site/index.html` and the other is deleted. Pushing to `main` deploys, so don't merge before then.
