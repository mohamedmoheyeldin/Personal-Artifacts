# Authoring routes

## One local document

Download [MM Studio](../downloads/MM-Studio.html) through GitHub's raw download button. Open the HTML file in a modern desktop browser that allows JavaScript. The creator does not require a network connection.

1. Choose Create page. Enter a title and optional introduction.
2. Choose a block type. Fill its fields. Add another block or use the arrow buttons to reorder the page.
3. Choose Preview. Check headings, table labels, images and playback. Use Back to editor to revise.
4. Choose Download HTML. Keep the downloaded file. The browser may append a number if a file of that name exists.
5. Open the download without a connection. It should start on your content. Use Edit a copy at the bottom for revisions. The original file stays unchanged.

### Input rules

| Block | What to enter |
| --- | --- |
| Text | A heading if useful, then one or more paragraphs |
| Cards | One title and description per line, separated by a vertical bar |
| Steps | One step per line |
| Table | Header line, then one record per line, with the same number of columns in each |
| Tip | A concise recommendation with an optional heading |
| FAQ | One question and answer per line, separated by a vertical bar |
| Image | A local file and a description. The heading is the visible caption. |
| Video | A local file and a transcript. The heading is the video title. |
| Code | A plain text example. Content is displayed literally. |

Example table input

```text
Chapter | Format | Status
Controls | Reference | Ready
Routes | Map | Review
```

For cards, FAQs and tables the vertical bar is reserved as the separator. Use project source for values containing literal separators or structured nested data.

Drafts are temporary. The editor works from the standalone HTML build. It uses the embedded script and styles to create a copy without the live editor form. The runtime includes the originating starter's bundled project code. Use the general MM Studio download for independent documents. Keep private media and personal data out of the public repository. Local downloads contain the actual attachment bytes.

## A tailored application

Run `npm install` once. Then run `npm run new -- my-report report`. Slugs start with a lowercase letter, use lowercase letters, numbers or hyphens and are at most 64 characters. The generator refuses to replace an existing project.

Edit `projects/my-report/project.js`. Add local files to its assets folder. Use `npm run artifact -- my-report` to build. Open `dist/my-report/my-report.html`. Rebuild after edits. Keep source files because the build directory is regenerated. The project name, starter and output are independent of other projects.

To combine views, put the required keys in the pages array. The first opens by default. Add matching project data as described in [components](COMPONENTS.md). Omit studio or set it to false to deliver only the finished application. The sample in project.js shows all four built-in views, a document and the creator.

## Check before handoff

- Run `npm run verify` for shared changes. The tests cover appearance, persistence, edits, navigation, board moves, search, forms, document preview and the built HTML download and reopen path using jsdom. These checks do not verify pixels or video decoding.
- Inspect the final file on desktop and at 360 px. Confirm labels fit, keyboard focus is visible, Escape closes dialogs, scroll stays within wide tables, and theme changes preserve entered text.
- Disconnect and reopen. Verify media in your browser and check the console for missing assets. External reference links still need a connection.
- To update the public starter downloads, use `npm run downloads` and commit the two named HTML files with their source. Keep personal project outputs local unless explicitly authorized to share.
