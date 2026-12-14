// Exercise the built single-file output, including authoring and reopening a copy.
import { readFileSync } from "node:fs";
import { strict as assert } from "node:assert";
import { JSDOM } from "jsdom";
import { fireEvent, within, waitFor } from "@testing-library/dom";
const read = (p) => readFileSync(p, "utf8");
async function mount(html, title) {
  const dom = new JSDOM(html, {
    url: "file:///Artifact.html",
    runScripts: "outside-only",
    pretendToBeVisual: true,
  });
  assert.ok(dom.window.document.querySelector("body > #licenses")?.textContent.includes("Untitled UI"));
  const w = dom.window,
    doc = w.document;
  assert.equal(
    doc.querySelectorAll("script[src],link[rel=stylesheet]").length,
    0,
  );
  w.matchMedia = () => ({
    matches: false,
    addListener() {},
    removeListener() {},
    addEventListener() {},
    removeEventListener() {},
  });
  w.HTMLDialogElement.prototype.showModal = function () {
    this.open = true;
  };
  w.HTMLDialogElement.prototype.close = function () {
    this.open = false;
  };
  w.HTMLElement.prototype.scrollTo = () => {};
  w.eval(doc.querySelector("script[type=module]").textContent);
  const ui = within(doc.body);
  await waitFor(() => assert.ok(ui.queryByText(title)), {
    container: doc,
    timeout: 3000,
  });
  return {
    doc,
    ui,
    w,
    click: (t) => fireEvent.click(ui.getByText(t)),
    change: (label, value) =>
      fireEvent.change(ui.getByLabelText(label), { target: { value } }),
  };
}
const demo = await mount(read("dist/Artifact.html"), "Launch checklist");
demo.click("Media");
await waitFor(() => assert.ok(demo.doc.querySelector("video")), {
  container: demo.doc,
});
assert.match(demo.doc.querySelector("video").src, /^data:video\/mp4/);
assert.match(demo.doc.querySelector("img").src, /^data:image\/webp/);
demo.w.close();
const studio = await mount(
  read("dist/studio/studio.html"),
  "Create an artifact",
);
let exported;
studio.w.URL.createObjectURL = (b) => {
  exported = b;
  return "blob:local-example";
};
studio.w.HTMLAnchorElement.prototype.click = () => {};
studio.click("Create page");
await waitFor(() => assert.ok(studio.ui.queryByLabelText("Page title")), {
  container: studio.doc,
});
studio.change("Page title", "Sample & Notes");
const text = "Plain text </script> <em>check</em>";
studio.change("Content 1", text);
studio.click("Download HTML");
await waitFor(() => assert.ok(exported), { container: studio.doc });
const html = await new Promise((resolve) => {
  const r = new studio.w.FileReader();
  r.onload = () => resolve(r.result);
  r.readAsText(exported);
});
studio.w.close();
const page = await mount(html, "Sample & Notes");
assert.ok(page.ui.getByText(text));
assert.equal(page.doc.querySelectorAll("header nav").length, 0);
page.click("Edit a copy");
await waitFor(
  () => assert.equal(page.ui.getByLabelText("Content 1").value, text),
  { container: page.doc },
);
page.w.close();
console.log(
  "Verified built-in media, local download, text escaping, reader and editing a copy.",
);
