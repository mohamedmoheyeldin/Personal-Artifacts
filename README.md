# MM Studio · Personal Artifacts

Create one HTML page that travels with its fonts, interactive controls, images and video. Open it locally in a modern browser. No server or sign-in is needed to read it.

## Download and use

| File | Use it for |
| --- | --- |
| [MM Studio](downloads/MM-Studio.html) | Create a document, preview it, export HTML and edit a copy later |
| [Field Notes](downloads/Field-Notes.html) | Try the interactive workspace, checklist, reading view, estimator, media and component reference |

On GitHub, open the file and choose **Download raw file**. Open the saved HTML in your browser. Choose **Create page**, add blocks, then **Preview** and **Download HTML**. A finished document opens directly on its content. **Edit a copy** is at the bottom. Save before closing. The editor keeps an unsaved draft in memory.

Midnight is the default. Slate gives you a brighter dark screen. Light is available by explicit choice. The app never follows a system switch into light mode.

## Start a new coded project

Use Node 24 or 26 and npm in a checkout. Installation needs registry access. Build and read the final output locally.

```sh
npm install
npm run new -- travel-notes guide
# Edit projects/travel-notes/project.js
npm run artifact -- travel-notes
```

The result is `dist/travel-notes/travel-notes.html`. Send that file. Your other artifacts keep their own content and saved state.

| Goal | Starter | Put the content here |
| --- | --- | --- |
| A reference, report, comparison, portfolio or article | `report` | A document with a sequence of blocks |
| A walkthrough or game handbook | `guide` | Chapters with an explanation and takeaway |
| A tracker or planning tool | `workspace` | Categories, task rows and calculation inputs |
| A custom interactive application | Closest starter | Add its own React view using the shared shell |

## Reference map

- [Authoring and build workflow](docs/AUTHORING.md) explains both authoring routes, input formats, validation and export.
- [Components and behavior](docs/COMPONENTS.md) maps HTML, CSS and JavaScript to actual files with working data shapes.
- [Visual design](DESIGN.md) covers typography, surfaces, theme behavior and layout.
- [Icons](docs/ICONS.md) maps semantic names to shapes, usage and library choices.
- [Images and videos](docs/MEDIA.md) covers file formats, caption tracks, transcripts and offline behavior.
- [Reusable prompt](docs/PROMPT.md) and [agent instructions](AGENTS.md) give the next project the same starting point.

## Development

| Command | Result |
| --- | --- |
| `npm run dev` | Vite preview of the Field Notes demo. Use a built HTML file for the page downloader. |
| `npm run build` | Demo in dist/Artifact.html |
| `npm run studio` | Page creator in dist/studio/studio.html |
| `npm test` | React interaction tests in jsdom |
| `npm run verify` | Tests, both builds, and a simulated offline download and reopening check |
| `npm run downloads` | Verify, then refresh the two public HTML downloads |

The checklist stores changes in browser storage where available. Export CSV to keep a separate list of visible tasks. It does not sync across devices. Save a new HTML copy after editing a document. The built-in page editor creates documents, while custom app behavior lives in source code.

## Credits

[Untitled UI React](https://github.com/untitleduico/react) supplies the MIT-licensed components, utilities and theme files. See [the license](licenses/Untitled-UI.txt). [Untitled UI Icons](https://www.untitledui.com/license) is a separate dependency with its own terms. Inter is supplied by Fontsource under the SIL Open Font License. The sample alpine illustration was AI-generated. Its route and silent animation are illustrative. No paid UI components are bundled.

