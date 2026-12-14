# Icons

[Untitled UI Icons](https://www.untitledui.com/icons) is the installed default. It matches the Untitled UI controls and includes useful subjects for gaming, hardware and productivity. Use [ui/icons.jsx](../ui/icons.jsx) as the single mapping for new page content. The React package is imported by name so no network request is needed at runtime.

```jsx
import { Icon } from './ui/icons'
<button aria-label="Download HTML"><Icon name="download" size={16} /></button>
```

From a project document use a key directly, for example `{icon:'gaming',title:'Controller settings',text:'Choose your layout.'}` inside a cards block.

| Intent | Keys |
| --- | --- |
| Views | guide, tasks, estimate, media, report, document, layout |
| Navigation | next, back, chevron, external, search, shortcut, folder |
| Editing | edit, add, close, remove, check, print, download, expand |
| Layout and ordering | asc, desc, list, board, grid, layers |
| Status and advice | info, warning, success, tip, flag, goal, trend |
| Hardware and software | hardware, storage, data, code, keyboard |
| Games and travel | gaming, map, explore |
| Work | finance, date, time, people |
| Media and appearance | photo, video, light, midnight |

Use 16 px next to text, 18–20 px for navigation and 24 px for a prominent feature. Keep 1.75 px strokes and inherit currentColor. Label icon-only buttons using aria-label. Use a text label with every status. An unknown key falls back to a document icon.

## Extending the set

Check [the installed catalog](https://www.untitledui.com/icons) before adding another dependency. Import an existing glyph into ui/icons.jsx, map it to an intent and use that intent across pages. Keep controls from one family on a given screen.

- [Lucide React](https://lucide.dev/guide/react) is an alternative when a needed outline symbol is missing. Import only the named glyph and adapt stroke width and size in one place.
- [Phosphor React](https://github.com/phosphor-icons/react) is an alternative for a deliberate duotone illustration style. Keep this treatment separate from everyday toolbar controls.

Neither alternative is required or installed. Review the license for any added package and include its notices in scripts/export.mjs. Untitled UI Icons has [separate terms](https://www.untitledui.com/license) from the MIT React components. Do not redistribute the glyph collection or offer this icon set for resale.
