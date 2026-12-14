# MM Studio visual system

The interface should work before any artwork is added. Start a report with its finding, a guide with a useful section, and a tool with its inputs and result. Give each screen one main action.

## Appearance

| Mode | Canvas | Surface | Text | Intended use |
| --- | --- | --- | --- | --- |
| Midnight | #0E1017 | #181C28 | #E9EBF4 | Default, dark room |
| Slate | #202938 | #293546 | #F0F4FA | Brighter surroundings with a dark canvas |
| Light | #F7F8FC | #FFFFFF | #1B2031 | Explicit light preference or review |

`index.html` sets a dark first paint. Appearance in `main.jsx` sets data-tone and toggles the Untitled UI dark-mode class. Legacy Light and System values fall back to Midnight. An explicit new Light selection is stored as manual-light. Set allowLight to false in a project for a dark-only interface. Print uses a light background.

## Layout and type

- Use a focused single column for exported documents. Workspace navigation lives in a 254 px rail on desktop and becomes a horizontally scrolling row at 1060 px and below. The task table becomes stacked rows at 760 px. Wide comparison tables scroll within their panel.
- Inter is embedded. Use 14–15 px for controls, 16–17 px for reading and 26–44 px for titles. Keep prose near 65–74 characters wide. Use tabular numerals for comparisons.
- Keep one strong title, one sentence of context and a clear action. Repeated values belong in a table. Reserve cards for independent ideas. Give numbers units and use real underlying values for every chart.
- Use --bg for the canvas, --rail for navigation, --surface for panels, --ink for primary text, --soft for secondary text, --line for dividers, --edge for controls, --violet for emphasis, --wash for selection and --ring for focus. Status colors need labels.
- Edit shared layout in styles/studio.css and appearance and extensions in styles/interface.css. Keep upstream theme.css, globals.css and typography.css intact unless upgrading the design system. Use a short transition only when reduced motion is off.
- Check a 360 px phone, a laptop and a wide monitor. Test long titles, keyboard navigation, search with no matches, modal dismissal and playback. Keep headings legible at 200% zoom and avoid horizontal page overflow.

