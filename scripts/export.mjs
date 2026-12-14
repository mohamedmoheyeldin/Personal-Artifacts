import { readFileSync as read, writeFileSync } from "node:fs";
const file = (path) => read("dist/" + path, "utf8");
const html = file("index.html")
  .replace(
    /<link rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/g,
    (_, path) => "<style>" + file(path) + "</style>",
  )
  .replace(
    /<script type="module"[^>]*src="([^"]+)"[^>]*><\/script>/g,
    (_, path) =>
      '<script type="module">' +
      file(path).replaceAll(/<\/script/gi, "<\\/script") +
      "</script>",
  );
if (/(?:href|src)="\.\/assets\//.test(html))
  throw Error("Unbundled references");
const licenses = [
  "licenses/Untitled-UI.txt", "node_modules/tailwind-merge/LICENSE.md",
  ...[
    "react",
    "react-dom",
    "scheduler",
    "@fontsource-variable/inter",
    "react-aria",
    "react-aria-components",

    "@untitledui/icons",
  ].map((n) => "node_modules/" + n + "/LICENSE"),
];
const text = licenses
  .map((path) => path + "\n" + read(path, "utf8"))
  .join("\n\n")
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;");
writeFileSync(
  "dist/Artifact.html",
  html.replace(
    "</body>",
    () => '<pre hidden id="licenses">' + text + "</pre></body>",
  ),
);
console.log("Standalone export ready: dist/Artifact.html");


