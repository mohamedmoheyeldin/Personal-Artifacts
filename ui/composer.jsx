import React, { useState, useRef } from "react";
import { Button } from "../components/base/buttons/button";
import { Icon } from "./icons";
import { Modal, DocumentPage } from "./blocks";

const formats = {
  text: ["Text", "Write one or more paragraphs."],
  cards: ["Cards", "One card per line, like Design | Review the layout"],
  steps: ["Steps", "One step per line."],
  table: ["Table", "Use | between columns. First line = headings."],
  callout: ["Tip", "Highlight one key point."],
  faq: ["FAQ", "One question | answer per line."],
  code: ["Code", "Paste plain text or a code example."],
  image: ["Image", "Describe the image for people using a screen reader."],
  video: ["Video", "Add a transcript or describe the silent video."],
};
const empty = () => ({
  type: "text",
  title: "",
  text: "",
  key: globalThis.crypto?.randomUUID?.() ?? String(Math.random()),
});
function compile(item) {
  const { type } = item,
    title = item.title.trim(),
    text = item.text.trim();
  const lines = text
    .split(/\r?\n/)
    .map((x) => x.trim())
    .filter(Boolean);
  const cells = lines.map((x) => x.split("|").map((t) => t.trim()));
  if (!text)
    throw Error("Enter " + formats[type][0].toLowerCase() + " content.");
  if (
    ["faq", "table", "cards"].includes(type) &&
    cells.some((line) => line.some((v) => !v))
  )
    throw Error("Fill each side of the | separator.");
  if (type === "cards" || type === "faq") {
    if (cells.some((r) => r.length !== 2))
      throw Error("Use two fields per line, separated by |.");
    return {
      type,
      title,
      items:
        type === "cards"
          ? cells.map(([title, text]) => ({ icon: "layers", title, text }))
          : cells,
    };
  }
  if (type === "table") {
    if (
      cells.length < 2 ||
      cells[0].length < 2 ||
      cells.some((r) => r.length !== cells[0].length)
    )
      throw Error(
        "Add headings and at least one row. Keep the same number of columns in every row.",
      );
    return {
      type,
      title: title || "Details",
      columns: cells[0],
      rows: cells.slice(1),
    };
  }
  if (type === "steps") return { type, title, items: lines };
  if (type === "image" || type === "video") {
    if (!item.src) throw Error("Choose a local " + type + " file.");
    return type === "image"
      ? { type, src: item.src, alt: text, caption: title }
      : { type, src: item.src, title: title || "Video", transcript: text };
  }
  return { type, title, text, icon: "tip" };
}
// Copy only the built runtime, styles and notices. Never serialize the live editor.
export function portable(page, theme, doc = document) {
  const runtime = doc.querySelector('script[type="module"]:not([src])');
  const styles = Array.from(
    doc.head.querySelectorAll("style"),
    (s) => s.outerHTML,
  ).join("\n");
  if (!runtime || !styles)
    throw Error("Open the standalone HTML build to download pages.");
  const payload = JSON.stringify({ page, theme }).replaceAll("<", "\\u003c");
  const shell = doc.createElement("title");
  shell.textContent = page.title;
  const license = doc.getElementById("licenses")?.outerHTML || "";
  return (
    '<!doctype html><html lang="en" class="dark-mode" data-tone="midnight"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
    shell.outerHTML +
    styles +
    '</head><body><div id="root"></div><script type="application/json" id="mm-page">' +
    payload +
    "</script>" +
    runtime.outerHTML +
    license +
    "</body></html>"
  );
}
function download(page) {
  const file = new Blob(
    [portable(page, document.documentElement.dataset.tone)],
    { type: "text/html;charset=utf-8" },
  );
  const a = document.createElement("a");
  a.download =
    (page.title.replace(/[^\p{L}\p{N}_-]+/gu, "-").slice(0, 90) || "Artifact") +
    ".html";
  a.href = URL.createObjectURL(file);
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 30000);
}
export function Composer({ close, initial }) {
  const [title, setTitle] = useState(initial?.title || ""),
    [intro, setIntro] = useState(initial?.description || "");
  const [items, setItems] = useState(
    () =>
      initial?.blocks.map((b) => ({
        ...empty(),
        ...b,
        title: b.type === "image" ? b.caption || "" : b.title || "",
        text:
          b.type === "table"
            ? [b.columns, ...b.rows].map((r) => r.join(" | ")).join("\n")
            : b.type === "cards"
              ? b.items.map((i) => i.title + " | " + i.text).join("\n")
              : b.type === "faq"
                ? b.items.map((r) => r.join(" | ")).join("\n")
                : b.type === "steps"
                  ? b.items.join("\n")
                  : b.alt || b.transcript || b.text || "",
      })) || [empty()],
  );
  const [error, warn] = useState(""),
    [preview, view] = useState(null),
    [busy, wait] = useState(false);
  const dialog = useRef(null);
  function change(key, values) {
    setItems((old) =>
      old.map((b) => (b.key === key ? { ...b, ...values } : b)),
    );
    warn("");
  }
  function move(i, delta) {
    const copy = [...items];
    copy.splice(i + delta, 0, ...copy.splice(i, 1));
    setItems(copy);
  }
  function attach(item, file) {
    if (!file) return;
    if (
      !(
        item.type === "image"
          ? /^image\/(png|jpeg|webp|gif)$/
          : /^video\/(mp4|webm)$/
      ).test(file.type)
    ) {
      warn("Choose a supported image or video.");
      return;
    }
    if (file.size > 25 * 1024 * 1024) {
      warn("Choose a file under 25 MB to keep the HTML portable.");
      return;
    }
    const reader = new FileReader();
    wait(true);
    reader.onload = () =>
      change(item.key, { src: reader.result, filename: file.name });
    reader.onerror = () => warn("Unable to read this file.");
    reader.onloadend = () => wait(false);
    reader.readAsDataURL(file);
  }
  function run(action) {
    try {
      if (!title.trim()) throw Error("Give the page a title.");
      const page = {
        title: title.trim(),
        description: intro.trim(),
        blocks: items.map((item, i) => {
          try {
            return compile(item);
          } catch (e) {
            throw Error("Block " + (i + 1) + " · " + e.message);
          }
        }),
      };
      warn("");
      if (action === "download") download(page);
      else {
        view(page);
        dialog.current?.closest("dialog")?.scrollTo?.(0, 0);
      }
    } catch (e) {
      warn(e.message);
    }
  }
  const [confirm, ask] = useState(false);
  React.useEffect(() => {
    if (
      !title &&
      !intro &&
      !items.some((item) => item.text || item.src || item.title)
    )
      return;
    function warnOnClose(event) {
      event.preventDefault();
      event.returnValue = "";
    }
    window.addEventListener("beforeunload", warnOnClose);
    return () => window.removeEventListener("beforeunload", warnOnClose);
  }, [items, title, intro]);
  function dismiss() {
    if (preview) view(null);
    else if (title || intro || items.some((b) => b.text || b.src || b.title))
      ask(true);
    else close();
  }
  return (
    <Modal
      title={preview ? "Page preview" : initial ? "Edit page" : "Create page"}
      close={dismiss}
      className="composer"
    >
      <div ref={dialog}>
        {confirm ? (
          <div className="discard">
            <p>
              Discard this draft? Download a copy first if you want to keep it.
            </p>
            <Button color="secondary" onPress={() => ask(false)}>
              Keep editing
            </Button>
            <Button onPress={close}>Discard draft</Button>
          </div>
        ) : (
          <>
            {preview ? (
              <DocumentPage page={preview} preview />
            ) : (
              <div className="composeFields">
                <p>
                  Build a standalone page. Files stay on your device. Download
                  to save your changes.
                </p>
                <label>
                  Page title
                  <input
                    placeholder="e.g. Weekend field guide"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                  />
                </label>
                <label>
                  Introduction (optional)
                  <input
                    value={intro}
                    onChange={(e) => setIntro(e.target.value)}
                  />
                </label>
                {items.map((item, i) => (
                  <fieldset key={item.key} disabled={busy}>
                    <div className="spread">
                      <select
                        aria-label={"Block " + (i + 1) + " type"}
                        value={item.type}
                        onChange={(e) =>
                          change(item.key, {
                            type: e.target.value,
                            src: null,
                            filename: "",
                          })
                        }
                      >
                        {Object.entries(formats).map(([k, [label]]) => (
                          <option key={k} value={k}>
                            {label}
                          </option>
                        ))}
                      </select>
                      <div className="actions">
                        {[
                          [-1, "asc", "Move up"],
                          [1, "desc", "Move down"],
                          [0, "remove", "Remove"],
                        ].map(([d, icon, label]) => (
                          <button
                            key={icon}
                            className="edit"
                            aria-label={label + " block " + (i + 1)}
                            disabled={
                              d
                                ? i + d < 0 || i + d >= items.length
                                : items.length === 1
                            }
                            onClick={() =>
                              d
                                ? move(i, d)
                                : setItems(items.filter((b) => b !== item))
                            }
                          >
                            <Icon name={icon} />
                          </button>
                        ))}
                      </div>
                    </div>
                    {item.type !== "cards" && (
                      <input
                        aria-label={"Heading " + (i + 1)}
                        value={item.title}
                        placeholder="Section heading (optional)"
                        onChange={(e) =>
                          change(item.key, { title: e.target.value })
                        }
                      />
                    )}
                    {["image", "video"].includes(item.type) && (
                      <label key={item.type}>
                        {item.src
                          ? "Attached · " + (item.filename || item.type)
                          : "Choose " + item.type + " · up to 25 MB"}
                        <input
                          type="file"
                          accept={
                            item.type === "image"
                              ? "image/png,image/jpeg,image/webp,image/gif"
                              : "video/mp4,video/webm"
                          }
                          onChange={(e) => attach(item, e.target.files[0])}
                        />
                      </label>
                    )}
                    <label>
                      {formats[item.type][1]}
                      <textarea
                        aria-label={"Content " + (i + 1)}
                        rows={4}
                        value={item.text}
                        placeholder={
                          item.type === "table"
                            ? "Name | Status\nDesign | Ready"
                            : ""
                        }
                        onChange={(e) =>
                          change(item.key, { text: e.target.value })
                        }
                      />
                    </label>
                  </fieldset>
                ))}
                <Button
                  color="secondary"
                  onPress={() => setItems([...items, empty()])}
                >
                  + Add block
                </Button>
              </div>
            )}
            <div className="composerFoot">
              {error && <p role="alert">{error}</p>}
              <div className="actions">
                <Button
                  color="secondary"
                  isDisabled={busy}
                  onPress={() => (preview ? view(null) : run("preview"))}
                >
                  {preview ? "Back to editor" : "Preview"}
                </Button>
                <Button isDisabled={busy} onPress={() => run("download")}>
                  <Icon name="download" size={16} />
                  Download HTML
                </Button>
              </div>
            </div>
          </>
        )}
      </div>
    </Modal>
  );
}
