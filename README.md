# MM Studio � Personal Artifacts

A React starter with a working demo called Field Notes. The checklist, reading view, estimator and media player share navigation, typography, spacing and two always-dark appearances. Midnight is the default. Slate raises the surface brightness for daytime. The app remembers your selection and ignores the operating system color scheme.

## Start

Use Node 24 or 26 and npm. From a checkout of this branch run:

```sh
npm install
npm run dev
npm test
npm run build
```

Open dist/Artifact.html directly in a browser. The build includes the example font, image, poster, silent MP4 and license notices. The regular dist/index.html and assets directory are intended to be served together. This is a client-side template. Task changes and appearance preferences are stored in the browser when available. There is no account or server sync.

## Create an artifact

1. Start a new project branch or copy this starter into a new repository. Edit project.js. Give each new project a unique id. Change the id if you need to reset previously saved example rows.
2. Set pages in display order. For a handbook use ["guide","media"]. For a planning tool use ["tasks","estimate"]. The first entry is the landing page. Use at least one page. The estimator starts from all task hours, including completed tasks.
3. Replace sample tasks with [name, category, hours, status]. Use categories in groups and statuses Planned, In progress or Complete. Replace chapters with [title, body, takeaway]. Edit or remove unused imports to keep downloads small.
4. Put your media in assets and import it in project.js. Change alt text and transcript. The illustration is AI-generated. The silent sample film illustrates a fictional route. Add a WebVTT track for spoken content. Vite embeds imported assets smaller than 2 MB each. For larger files use the hosted build or adjust assetsInlineLimit and check portability. Avoid embedding large movies by default.
5. Use the components and styles described in DESIGN.md. Update studio.test.jsx for your own pages before testing. The included integration test exercises the four-page demo using jsdom. Check the standalone export in a browser before sharing.

## Reusable project prompt

> Build [PROJECT] for [AUDIENCE] using this repository. Follow AGENTS.md and DESIGN.md. Keep only the screens that help people [PRIMARY ACTION]. Use [SOURCE MATERIAL]. Preserve the navigation, type scale and theme switcher. Use shared components for forms, tables, guides and media. Add project-specific controls when needed. Label sample data, test the core workflow and export a portable HTML file.

## Sources

[Untitled UI React](https://github.com/untitleduico/react) supplies components, utilities and theme files under the [MIT license](licenses/Untitled-UI.txt). [Untitled UI Icons](https://www.untitledui.com/license) is a separate dependency subject to its own terms. Inter is bundled via Fontsource under the SIL Open Font License. No paid components are included.

