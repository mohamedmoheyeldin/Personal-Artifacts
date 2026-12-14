# Component guide

| Need | Location | Use |
| --- | --- | --- |
| HTML shell | index.html | Set the page language, viewport, first paint and React mount |
| Example content | project.js and content/reference.js | Use these as examples. Keep new work under projects/ |
| Reusable document | ui/blocks.jsx | Heading, DocumentPage, DataTable, Modal, Picture and Film |
| Editor and download | ui/composer.jsx | Map text inputs to blocks, preview and package local files |
| Main navigation and tools | main.jsx | App, Appearance, Tasks, Guide, Estimate, Media and Reader |
| Workspace utilities | ui/workspace.jsx | QuickFind, Overview and Board |
| App styling | styles/studio.css and styles/interface.css | Layout, themes, editor, focus, motion and print |
| Component foundation | components/base, components/foundations and utils | Untitled UI buttons, checkboxes, badges and progress indicators |
| Icons | ui/icons.jsx | Stable names for icons with common weight and sizing |
| Packaging | vite.config.js and scripts/ | Project selection, production build, export, bundle verification |

## Content contract

Use a unique id, brand, name, subtitle, edition and pages. A document's key is its navigation ID. Keep it distinct from tasks, guide, estimate and media. Label and icon appear in navigation. Use a format like this in projects/example/project.js.

```js
export default {
  id: 'example',
  brand: 'MM Studio',
  name: 'Release notes',
  subtitle: 'Product reference',
  edition: 'May',
  allowLight: true,
  pages: ['summary'],
  documents: {
    summary: {
      label: 'Overview', icon: 'report', title: 'What changed',
      description: 'A short summary of this release.',
      blocks: [
        {type:'text', title:'Overview', text:'The library now works offline.'},
        {type:'cards', items:[{icon:'time',title:'Reading time',value:'3 min',text:'One short section'}]},
        {type:'table', title:'Changes',columns:['Area','Status'],rows:[['Editor','Ready']]},
        {type:'callout',icon:'tip',title:'Try it',text:'Open the file without a connection.'},
        {type:'steps',title:'First run',items:['Download the page','Open it locally']},
        {type:'faq',title:'Questions',items:[['Is sign-in needed?','No.']]},
        {type:'code',title:'Build',text:'npm run artifact -- example'},
        {type:'links',title:'Further reading',items:[['Repository','https://github.com/mohamedmoheyeldin/Personal-Artifacts']]}
      ]
    }
  }
}
```

Use plain strings for text and code. Keep table values scalar, with one value per header. Table headers toggle ascending and descending order. Filtering is case insensitive. Use warning, info, success or tip for a callout. See [media](MEDIA.md) for image and video blocks. Links are available in source-configured pages.

## Built-in interactive views

- **tasks** needs title, description, groups and tasks. A task is [name, category, hours, status]. Use a category from groups, nonnegative quarter hours up to 10000 and one of Planned, In progress or Complete. The list supports sorting, editing and search. The board uses arrow buttons to move items. CSV includes the filtered rows in the current order. Undo follows a removal. Checking a task completes it and unchecking returns it to Planned.
- **guide** needs guideTitle and a nonempty chapters array. Each entry is [title, explanation, takeaway]. Quick find searches the title and explanation. The last selected chapter is remembered when storage is available.
- **estimate** needs a numeric rate. Hours start from tasks, or zero if there are none. The demo calculates USD at hours times rate. Adapt the currency label, formatter and formula together for another use.
- **media** needs mediaTitle, optional mediaDescription and the image or video fields in [media](MEDIA.md).
- **Quick find** opens from the rail or Ctrl/Cmd + K. Filter view names, chapter titles and tasks. Use arrow keys and Enter, or select a result directly. Escape dismisses the dialog.

## Extending behavior

Add a new general block to Block in ui/blocks.jsx. If it should be editable, also define its format, validation, import and reconstruction in ui/composer.jsx. Test download and reopen. For a custom full-screen tool, register its key, label and icon in pages and add an explicit renderer inside App in main.jsx. Keep the custom component under its project folder if it is project-specific. Add a focused test. Use native controls or imported Untitled UI controls, labeled inputs, a meaningful empty state and clear results.

The stored hook uses mm.[id].[key] for local preferences. Changing default rows will not replace saved user edits. Give independent projects different IDs. A downloaded file contains project defaults, not an automatic backup of browser storage.
