import { readFileSync as read, writeFileSync } from "node:fs";
export function exportPage(dir = "dist", name = "Artifact") {
  const file = (path) => read(dir + "/" + path, "utf8");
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
  if (/((?:src|href)="(?:\.\/)?assets\/|url\(\.?\/assets\/)/.test(html))
    throw Error(
      "Asset left outside HTML. Compress imported media to under 25 MiB.",
    );

  const licenses = [
    "licenses/Untitled-UI.txt",
    "node_modules/tailwind-merge/LICENSE.md",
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
    dir + "/" + name + ".html",
    html.replace(
      /<\/body>\s*<\/html>\s*$/i,
      () => '<pre hidden id="licenses">' + text + "</pre></body></html>",
    ),
  );
  console.log("Standalone export ready: " + dir + "/" + name + ".html");
}
