# Interface conventions

- Put the user's first action in the title row. Keep the secondary action outlined. Lead with information instead of a decorative banner.
- Desktop uses a 244 px sidebar. Below 1060 px navigation moves above the content. Below 760 px rows reorganize into labeled task blocks. Use the main region for the current task.
- styles/studio.css controls layout and project color roles. styles/theme.css and globals.css provide Untitled UI tokens, Tailwind utilities and React Aria styles. Keep dark-mode on the HTML element from the first paint. The data-tone attribute selects Midnight or Slate. Both use dark controls, dialogs and surfaces regardless of system appearance.
- Use Inter with 14 px interface text, 17 px reading text and a 26-34 px title. Use the purple accent for primary actions and active controls. Pair state colors with text. Preserve keyboard outlines and reduced clutter in dark mode.
- Use Heading for the page title, Summary for metrics, Button for actions, Checkbox for completion, BadgeWithDot for status and ProgressBarBase for completion. Use native labels on form fields, dialogs with close and cancel controls, and visible search empty states.
- For new layouts register a label and icon in pages, add the page component to the App renderer and expose its key in project.js. Keep project-specific content outside shared styles.
- Before publishing check keyboard focus, 360 px and desktop widths, both themes, saved state after reload, empty results, CSV contents and media playback. Use native video controls. Do not depend on an image for essential instructions.

