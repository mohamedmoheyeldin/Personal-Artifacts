# Working in Personal-Artifacts

The default deliverable is one locally downloadable HTML file. Start with the smallest page that lets the reader complete the requested task. Keep the interface recognizable without a hero image.

1. Read [README](README.md), [design rules](DESIGN.md) and [component guide](docs/COMPONENTS.md). Consult [icons](docs/ICONS.md) and [media](docs/MEDIA.md) as needed.
2. For an ordinary new artifact, create a separate project with `npm run new -- slug report`, `guide` or `workspace`. Never reuse an unrelated project ID. Preserve the original template and existing projects.
3. Put content and imported media in `projects/slug/`. Use the first entry of `pages` as the landing view. Leave out unneeded views. Use the existing UI modules and color roles. Keep Midnight as the startup appearance. Slate and Light are deliberate choices. No automatic light mode.
4. Use the user's content and label sample data. For a new interaction write a small React component and test its primary and empty states. Keep the project functional offline. No remote fonts, automatic uploads or autoplay.
5. Run `npm run artifact -- slug`. Inspect `dist/slug/slug.html`. For framework changes run `npm run verify` and update the downloadable builds with `npm run downloads`. Check keyboard use, narrow screens and each theme, and report any checks that could not be performed.
6. Deliver the named HTML file directly. Do not substitute a mockup or require the reader to install Node. Include source only when useful. Preserve notices in exported files and keep unpublished content out of this public repository unless the user wants it published.

The browser page builder is a second authoring route. A user writing a short page can open `downloads/MM-Studio.html` without any setup. See [the authoring guide](docs/AUTHORING.md).

