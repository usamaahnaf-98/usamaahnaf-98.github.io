# Usama Ahnaf — Portfolio

Academic portfolio of Usama Ahnaf, Environmental Science and Disaster Management graduate and Research Assistant in Dhaka, Bangladesh. Built as a plain HTML, CSS and JavaScript site so it runs on GitHub Pages with no build step.

## Pages

| File | What it shows |
|---|---|
| `index.html` | Home: profile, academic record, research interests, experience, awards, skills, references, contact |
| `research.html` | Peer-reviewed publication, undergraduate thesis (methods and findings), supervisor, future directions |
| `projects.html` | Project gallery: every picture with its project title, filterable by type of work |
| `certificates.html` | Certificates, filterable by category, each opening full size |

## Folders

```
assets/
  css/style.css        all styling
  js/main.js           animations, walking guide, page-change scene, gallery and lightbox
  js/data.js           the list of projects and certificates (edit this to add or rename items)
  img/                 portrait and site icon
  cv/                  CV files offered for download
  projects/thumb|full  project pictures (small for the grid, large for the viewer)
  certificates/...     certificate pictures (same two sizes)
```

## Adding a project or certificate

1. Save the picture twice under the same file name: a small copy (about 760 px wide) in `assets/projects/thumb/` and a large copy (up to 1800 px) in `assets/projects/full/`. Use `.jpg`.
2. Open `assets/js/data.js` and add one line to the `projects` list, for example:

```js
{ c: 'gis', fit: 'contain', t: 'Flood Extent Map of Sylhet, 2024', note: 'Sentinel-1 analysis', imgs: ['sylhet-flood-extent-2024'] },
```

`t` is the heading shown under the picture, `c` is the category, `note` is the small grey line, and `fit: 'contain'` shows the whole picture (best for maps and posters). List several file names in `imgs` to group photos of one project. Certificates work the same way in the `certificates` list.

## Animations

- **Live desk scene.** A researcher sits at his desk typing on a laptop at the bottom left of every page. When you scroll he stands up and walks along the trail, and the markers on the trail jump to each section. Back at the top he sits down again.
- **Room change.** Moving to another page plays a short scene in which he gets up from the desk, walks through the door of the next page and sits down at his desk there.
- **Certificate wall.** The two rows of certificates on the home page drift on their own, run forward when you scroll up and backward when you scroll down.

Both respect the visitor's "reduce motion" setting, and the guide can be hidden with the button at the bottom right.
