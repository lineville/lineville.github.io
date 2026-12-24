# lineville.github.io

My personal site. Plain HTML, CSS and JavaScript in `site/`, with no build step and no dependencies to go stale.

```bash
python3 -m http.server 8000 --directory site
```

## Proposal stage

`site/index.html` is a chooser for four working designs. Each one is a complete site that reads its copy from `site/content.js`.

| Folder | Idea |
| --- | --- |
| `site/drawer` | A junk drawer you can rummage through |
| `site/court` | A tennis rally that uncovers facts |
| `site/recorder` | A chart recorder that plots the visitor |
| `site/story` | A bio with a length dial |

Once one is picked it moves to `site/index.html` and the other three are deleted. Pushing to `main` deploys, so don't merge before then.
