import React, { useState, useRef, useEffect } from "react";
import { Icon } from "./icons";
import { Button } from "../components/base/buttons/button";

export function Heading({ title, description, children }) {
  return (
    <div className="heading">
      <div>
        <h1>{title}</h1>
        {description && <p>{description}</p>}
      </div>
      {children && <div className="actions">{children}</div>}
    </div>
  );
}
export function Modal({ title, close, children, className = "" }) {
  const ref = useRef();
  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  return (
    <dialog className={className} ref={ref} onCancel={close} aria-label={title}>
      <div className="spread">
        <h2>{title}</h2>
        <button className="edit" aria-label="Close" onClick={close}>
          <Icon name="close" />
        </button>
      </div>
      {children}
    </dialog>
  );
}
export function Picture({ src, alt, caption }) {
  const [open, toggle] = useState(false);
  return (
    <figure className="panel">
      <button
        type="button"
        className="enlarge"
        onClick={() => toggle(true)}
        aria-label={"Enlarge " + alt}
      >
        <img src={src} alt={alt} loading="lazy" />
        <span>
          <Icon name="expand" />
        </span>
      </button>
      <figcaption>{caption || alt}</figcaption>
      {open && (
        <Modal
          className="viewer"
          title={caption || "Image preview"}
          close={() => toggle(false)}
        >
          <img src={src} alt={alt} />
        </Modal>
      )}
    </figure>
  );
}
export function Film({
  src,
  title,
  poster,
  transcript,
  captions,
  lang = "en",
  language = "English",
}) {
  return (
    <figure className="panel">
      <video
        controls
        playsInline
        preload="metadata"
        poster={poster}
        src={src}
        aria-label={title}
      >
        {captions && (
          <track
            kind="captions"
            src={captions}
            srcLang={lang}
            label={language}
            default
          />
        )}
      </video>
      <figcaption>
        <strong>{title}</strong>
        <details>
          <summary>Transcript</summary>
          <p>{transcript}</p>
        </details>
      </figcaption>
    </figure>
  );
}
export function DataTable({ title, columns, rows }) {
  const [sort, order] = useState(null),
    [query, search] = useState("");
  const items = rows.filter((row) =>
    row.join(" ").toLowerCase().includes(query.trim().toLowerCase()),
  );
  if (sort)
    items.sort(
      (a, b) =>
        String(a[sort.col]).localeCompare(String(b[sort.col]), undefined, {
          numeric: true,
        }) * sort.dir,
    );
  return (
    <section className="panel datagrid">
      <div className="spread toolbar">
        <h2>{title}</h2>
        <label className="find">
          <Icon name="search" />
          <input
            type="search"
            aria-label={"Search " + title}
            placeholder="Filter rows"
            value={query}
            onChange={(e) => search(e.target.value)}
          />
        </label>
      </div>
      <div className="scroll" tabIndex={0} role="region" aria-label={title}>
        <table aria-label={title}>
          <thead>
            <tr>
              {columns.map((c, i) => (
                <th
                  key={i}
                  scope="col"
                  aria-sort={
                    sort?.col === i
                      ? sort.dir === 1
                        ? "ascending"
                        : "descending"
                      : "none"
                  }
                >
                  <button
                    onClick={() =>
                      order({ col: i, dir: sort?.col === i ? -sort.dir : 1 })
                    }
                  >
                    {c}
                    <Icon
                      name={sort?.col === i && sort.dir === -1 ? "desc" : "asc"}
                      size={14}
                    />
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {items.map((row, i) => (
              <tr key={i}>
                {row.map((v, j) => (
                  <td key={j}>{v}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {!items.length && (
        <div className="empty">
          No matching rows.{" "}
          <button onClick={() => search("")}>Clear search</button>
        </div>
      )}
    </section>
  );
}
function Block({ block: b }) {
  switch (b.type) {
    case "text":
      return (
        <section className="proseBlock">
          {b.title && <h2>{b.title}</h2>}
          <p>{b.text}</p>
        </section>
      );
    case "cards":
      return (
        <div className="tiles">
          {b.items.map(({ icon, title, text, value }, i) => (
            <article key={i} className="panel tile">
              <div className="glyph">
                <Icon name={icon} />
              </div>
              <h3>{title}</h3>
              {value != null && <strong>{value}</strong>}
              <p>{text}</p>
            </article>
          ))}
        </div>
      );
    case "callout":
      return (
        <aside className={"note " + b.icon}>
          <Icon name={b.icon || "info"} />
          <div>
            <h3>{b.title}</h3>
            <p>{b.text}</p>
          </div>
        </aside>
      );
    case "steps":
      return (
        <section className="panel element">
          <h2>{b.title}</h2>
          <ol>
            {b.items.map((text, i) => (
              <li key={i}>{text}</li>
            ))}
          </ol>
        </section>
      );
    case "faq":
      return (
        <section className="panel element">
          <h2>{b.title}</h2>
          {b.items.map(([q, a], i) => (
            <details key={i}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </section>
      );
    case "table":
      return <DataTable {...b} />;
    case "image":
      return <Picture {...b} />;
    case "video":
      return <Film {...b} />;
    case "code":
      return (
        <section className="panel element">
          <h2>{b.title}</h2>
          <pre tabIndex={0}>
            <code>{b.text}</code>
          </pre>
        </section>
      );
    case "links":
      return (
        <section className="panel element">
          <h2>{b.title}</h2>
          {b.items.map(([name, url]) => (
            <a key={url} href={url} rel="noopener noreferrer" target="_blank">
              {name}
              <Icon name="external" size={16} />
            </a>
          ))}
        </section>
      );
    default:
      throw Error("Unknown block: " + b.type);
  }
}
export function DocumentPage({ page, preview, action }) {
  return (
    <>
      <Heading title={page.title} description={page.description}>
        {action ||
          (!preview && (
            <Button color="secondary" onPress={() => window.print()}>
              <Icon name="print" size={16} />
              Print / PDF
            </Button>
          ))}
      </Heading>
      <div className="blocks">
        {page.blocks.map((block, i) => (
          <Block key={i} block={block} />
        ))}
      </div>
    </>
  );
}
