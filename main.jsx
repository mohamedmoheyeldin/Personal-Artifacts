import React, { useState, useLayoutEffect, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import { Button } from "./components/base/buttons/button";
import { BadgeWithDot, Badge } from "./components/base/badges/badges";
import { Checkbox } from "./components/base/checkbox/checkbox";
import {
  Download01,
  Plus,
  ChevronRight,
  SearchLg,
  Pencil01,
  X,
  ArrowRight,
  Flag01,
} from "@untitledui/icons";
import data from "artifact-content";
import { Icon } from "./ui/icons";
import { QuickFind, Overview, Board } from "./ui/workspace";
import { Heading, Picture, Film, DocumentPage } from "./ui/blocks";
import { Composer } from "./ui/composer";
const payload = document.getElementById("mm-page");
const standalone = payload ? JSON.parse(payload.textContent) : null;

import "./styles/globals.css";
import "./styles/studio.css";
import "./styles/interface.css";

const states = ["Planned", "In progress", "Complete"];
const pages = {
  tasks: ["Checklist", "tasks"],
  guide: ["Guide", "guide"],
  estimate: ["Estimator", "estimate"],
  media: ["Media", "media"],
  ...Object.fromEntries(
    Object.entries(data.documents || {}).map(([id, p]) => [
      id,
      [p.label || p.title, p.icon || "document"],
    ]),
  ),
};
const colors = ["gray", "brand", "success"];
function stored(key, initial) {
  const id = "mm." + data.id + "." + key;
  const [value, set] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(id)) ?? initial;
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(id, JSON.stringify(value));
    } catch {}
  }, [value, id]);
  return [value, set];
}
function Appearance() {
  const [saved, set] = stored(
    standalone ? "reader-theme" : "theme",
    standalone?.theme || "Midnight",
  );
  const mode =
    data.allowLight === false && (saved === "manual-light" || saved === "light")
      ? "Midnight"
      : saved === "manual-light" || saved === "light"
        ? "Light"
        : String(saved).toLowerCase() === "slate"
          ? "Slate"
          : "Midnight";
  useLayoutEffect(() => {
    document.documentElement.classList.toggle("dark-mode", mode !== "Light");
    document.documentElement.dataset.tone = mode.toLowerCase();
    if (!["manual-light", "Slate", "Midnight"].includes(saved))
      set(mode === "Light" ? "manual-light" : mode);
  }, [mode, saved, set]);
  return (
    <div className="switcher" role="group" aria-label="Appearance">
      {[
        "Midnight",
        "Slate",
        ...(data.allowLight === false ? [] : ["Light"]),
      ].map((label, i) => (
        <button
          key={label}
          title={label}
          aria-label={label}
          aria-pressed={mode === label}
          onClick={() => set(i === 2 ? "manual-light" : label)}
        >
          <Icon name={["midnight", "layers", "light"][i]} size={16} />
          <span>{label}</span>
        </button>
      ))}
    </div>
  );
}
function Editor({ initial, save, close, remove }) {
  const [confirm, ask] = useState(false);
  const ref = useRef();
  useEffect(() => {
    ref.current.showModal();
  }, []);
  const [name, group, hours, status] = initial || [
    "",
    data.groups[0],
    1,
    states[0],
  ];
  return (
    <dialog ref={ref} aria-labelledby="edit-title" onCancel={close}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const f = new FormData(e.currentTarget);
          save([
            f.get("task").trim(),
            f.get("group"),
            Number(f.get("hours")),
            f.get("status"),
          ]);
        }}
      >
        <div className="spread">
          <h2 id="edit-title">{initial ? "Edit task" : "New task"}</h2>
          <button type="button" aria-label="Close" onClick={close}>
            <X size={20} />
          </button>
        </div>
        <label>
          Task name
          <input
            name="task"
            defaultValue={name}
            required
            pattern=".*\S.*"
            maxLength={100}
            autoFocus
          />
        </label>
        <label>
          Category
          <select name="group" defaultValue={group}>
            {data.groups.map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </label>
        <label>
          Hours
          <input
            type="number"
            name="hours"
            min="0"
            max="10000"
            required
            step=".25"
            defaultValue={hours}
          />
        </label>
        <label>
          Status
          <select name="status" defaultValue={status}>
            {states.map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </label>
        <div className="actions">
          {initial && (
            <button
              type="button"
              className="remove"
              onClick={() => (confirm ? remove() : ask(true))}
            >
              {confirm ? "Confirm removal" : "Remove"}
            </button>
          )}
          <Button color="secondary" type="button" onPress={close}>
            Cancel
          </Button>
          <Button type="submit">Save task</Button>
        </div>
      </form>
    </dialog>
  );
}
function Tasks({ rows, setRows, hours, done, jump }) {
  const [view, show] = stored("view", "list");
  const [sort, order] = useState(null);
  const [restore, remember] = useState(null);

  const [q, search] = useState(""),
    [filter, choose] = useState("All"),
    [edit, setEdit] = useState(jump?.task ?? null);
  const filtered = rows
    .map((row, i) => ({ row, i }))
    .filter(
      ({ row }) =>
        (filter === "All" || filter === row[3]) &&
        row.join(" ").toLowerCase().includes(q.trim().toLowerCase()),
    );
  if (sort)
    filtered.sort(
      (a, b) =>
        sort.dir *
        (sort.col === 2
          ? a.row[2] - b.row[2]
          : a.row[sort.col].localeCompare(b.row[sort.col])),
    );
  const update = (i, row) => setRows(rows.map((r, j) => (i === j ? row : r)));
  function download() {
    const csv = [
      ["Task", "Category", "Hours", "Status"],
      ...filtered.map((x) => x.row),
    ]
      .map((line) =>
        line
          .map(
            (x) =>
              '"' +
              String(x)
                .replace(/^(\s*[=+@-])/, "'$1")
                .replaceAll('"', '""') +
              '"',
          )
          .join(","),
      )
      .join("\r\n");
    const link = document.createElement("a");
    link.href = URL.createObjectURL(
      new Blob([csv], { type: "text/csv;charset=utf-8" }),
    );
    link.download = data.id + ".csv";
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  }
  return (
    <>
      <Heading title={data.title} description={data.description}>
        <Button color="secondary" iconLeading={Download01} onPress={download}>
          Export CSV
        </Button>
        <Button iconLeading={Plus} onPress={() => setEdit(-1)}>
          Add task
        </Button>
      </Heading>
      <Overview rows={rows} done={done} hours={hours} />
      {restore && (
        <aside className="notice" role="status">
          Task removed
          <button
            onClick={() => {
              let copy = [...rows];
              copy.splice(restore.index, 0, restore.row);
              setRows(copy);
              remember(null);
            }}
          >
            Undo
          </button>
        </aside>
      )}
      <div className="panel taskPanel">
        <div className="spread toolbar">
          <div className="actions">
            <h2>Tasks</h2>
            <Badge size="sm" color="brand">
              {filtered.length}
            </Badge>
          </div>
          <div className="actions">
            <label className="find">
              <SearchLg size={17} />
              <input
                aria-label="Search tasks"
                type="search"
                placeholder="Search tasks"
                value={q}
                onChange={(e) => search(e.target.value)}
              />
            </label>
            <select
              aria-label="Filter by status"
              value={filter}
              onChange={(e) => choose(e.target.value)}
            >
              {["All", ...states].map((x) => (
                <option key={x} value={x}>
                  {x === "All" ? "All statuses" : x}
                </option>
              ))}
            </select>
            <div className="views">
              {["list", "board"].map((key) => (
                <button
                  key={key}
                  title={key === "board" ? "Board view" : "List view"}
                  aria-label={key + " view"}
                  aria-pressed={view === key}
                  onClick={() => show(key)}
                >
                  <Icon name={key} />
                </button>
              ))}
            </div>
          </div>
        </div>
        {view === "board" ? (
          <Board
            items={filtered}
            states={states}
            edit={setEdit}
            change={update}
          />
        ) : (
          <table aria-label="Tasks">
            <thead>
              <tr>
                {[
                  ["Task", 0],
                  ["Category", 1],
                  ["Status", 3],
                  ["Hours", 2],
                ].map(([label, col]) => (
                  <th
                    key={col}
                    aria-sort={
                      sort?.col === col
                        ? sort.dir === 1
                          ? "ascending"
                          : "descending"
                        : "none"
                    }
                  >
                    <button
                      onClick={() =>
                        order({ col, dir: sort?.col === col ? -sort.dir : 1 })
                      }
                    >
                      {label}
                      <Icon
                        name={
                          sort?.col === col && sort.dir === -1 ? "desc" : "asc"
                        }
                        size={14}
                      />
                    </button>
                  </th>
                ))}
                <th aria-label="Edit" />
              </tr>
            </thead>
            <tbody>
              {filtered.map(({ row: [name, group, h, status], i }) => (
                <tr key={i}>
                  <td>
                    <div className="actions">
                      <Checkbox
                        aria-label={"Complete " + name}
                        isSelected={status === "Complete"}
                        onChange={(v) =>
                          update(i, [
                            name,
                            group,
                            h,
                            v ? "Complete" : "Planned",
                          ])
                        }
                      />
                      <button className="task" onClick={() => setEdit(i)}>
                        {name}
                      </button>
                    </div>
                  </td>
                  <td>{group}</td>
                  <td>
                    <BadgeWithDot
                      size="sm"
                      color={colors[states.indexOf(status)]}
                    >
                      {status}
                    </BadgeWithDot>
                  </td>
                  <td>{h} h</td>
                  <td>
                    <button
                      className="edit"
                      aria-label={"Edit " + name}
                      onClick={() => setEdit(i)}
                    >
                      <Pencil01 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        {!filtered.length && (
          <div className="empty">
            No matching tasks.{" "}
            <Button
              color="link-color"
              onPress={() => {
                search("");
                choose("All");
              }}
            >
              Clear filters
            </Button>
          </div>
        )}
      </div>
      {edit !== null && (
        <Editor
          initial={rows[edit]}
          remove={() => {
            remember({ row: rows[edit], index: edit });
            setRows(rows.filter((_, j) => j !== edit));
            setEdit(null);
          }}
          close={() => setEdit(null)}
          save={(row) => {
            if (edit < 0) setRows([...rows, row]);
            else update(edit, row);
            setEdit(null);
            search("");
            choose("All");
          }}
        />
      )}
    </>
  );
}
function Guide({ jump }) {
  const [savedIndex, select] = stored("chapter", 0);
  const idx = data.chapters[savedIndex] ? savedIndex : 0;
  useEffect(() => {
    if (jump?.chapter != null) select(jump.chapter);
  }, [jump, select]);
  const c = data.chapters[idx] || data.chapters[0];
  return (
    <>
      <Heading
        title={data.guideTitle}
        description="Choose a chapter to continue reading."
      />
      <div className="split">
        <div className="panel list">
          {data.chapters.map(([title], i) => (
            <button
              key={title}
              aria-current={i === idx}
              onClick={() => select(i)}
            >
              {String(i + 1).padStart(2, "0")} &nbsp; {title}
            </button>
          ))}
        </div>
        <article className="panel reading">
          <small>
            Chapter {idx + 1} of {data.chapters.length}
          </small>
          <h2>{c[0]}</h2>
          <p>{c[1]}</p>
          <aside>
            <Flag01 size={18} />
            {c[2]}
          </aside>
          <Button
            iconTrailing={ArrowRight}
            onPress={() => select((idx + 1) % data.chapters.length)}
          >
            {idx === data.chapters.length - 1 ? "Start again" : "Next chapter"}
          </Button>
        </article>
      </div>
    </>
  );
}
function Estimate({ hours }) {
  const [rate, set] = stored("rate", data.rate),
    [time, change] = useState(String(hours));
  const valid =
    rate !== "" &&
    time !== "" &&
    Number(rate) >= 0 &&
    Number(time) >= 0 &&
    Number.isFinite(rate * time);
  return (
    <>
      <Heading
        title="Cost estimator"
        description="Adjust the hours and hourly rate to compare project budgets."
      />
      <div className="split">
        <div className="panel inputs">
          <label>
            Hours
            <input
              type="number"
              min="0"
              step="any"
              value={time}
              onChange={(e) => change(e.target.value)}
            />
          </label>
          <label>
            Hourly rate (USD)
            <input
              type="number"
              min="0"
              step="any"
              value={rate}
              onChange={(e) => set(e.target.value)}
            />
          </label>
          <Button color="secondary" onPress={() => change(String(hours))}>
            Use checklist hours
          </Button>
        </div>
        <div className="panel reading">
          <small>Estimated cost</small>
          <output>
            {valid
              ? Intl.NumberFormat("en-US", {
                  style: "currency",
                  currency: "USD",
                }).format(rate * time)
              : "Check inputs"}
          </output>
          <p>
            {valid
              ? time + " hours × $" + rate + " per hour"
              : "Enter two nonnegative numbers."}
          </p>
        </div>
      </div>
    </>
  );
}
function Media() {
  return (
    <>
      <Heading title={data.mediaTitle} description={data.mediaDescription} />
      <div className="gallery">
        {data.image && <Picture src={data.image} alt={data.alt} />}
        {data.video && (
          <Film
            src={data.video}
            title={data.mediaTitle}
            poster={data.poster}
            transcript={data.transcript}
            captions={data.captions}
          />
        )}
      </div>
    </>
  );
}
function Reader() {
  const [open, edit] = useState(false);
  const page = standalone.page;
  useEffect(() => {
    document.title = page.title;
  }, [page]);
  return (
    <main className="reader">
      <div className="spread top">
        <div className="brand">
          <Icon name="document" />
          {data.brand}
        </div>
        <Appearance />
      </div>
      <DocumentPage page={page} />
      <footer>
        <button onClick={() => edit(true)}>
          <Icon name="edit" size={16} />
          Edit a copy
        </button>
      </footer>
      {open && <Composer initial={page} close={() => edit(false)} />}
    </main>
  );
}
export function App() {
  const [rows, setRows] = stored("tasks", data.tasks || []);
  const [selected, go] = useState(data.pages[0]);
  const creator = data.studio && data.pages[0] === "start";
  const [panel, show] = useState(null),
    [jump, focus] = useState(null);
  const entries = data.pages.map((page) => ({
    page,
    title: pages[page][0],
    group: "Page",
    icon: pages[page][1],
  }));
  if (data.pages.includes("guide"))
    entries.push(
      ...data.chapters.map(([title, keywords], chapter) => ({
        title,
        keywords,
        chapter,
        icon: "guide",
        page: "guide",
        group: "Chapter",
      })),
    );
  if (data.pages.includes("tasks"))
    entries.push(
      ...rows.map(([title, keywords], task) => ({
        title,
        keywords,
        task,
        icon: "tasks",
        page: "tasks",
        group: "Task",
      })),
    );
  function navigate(entry) {
    show(null);
    go(entry.page);
    focus(entry);
  }
  useEffect(() => {
    const handle = (e) => {
      if (
        (e.ctrlKey || e.metaKey) &&
        e.key.toLowerCase() === "k" &&
        !document.querySelector("dialog[open]")
      ) {
        e.preventDefault();
        show("search");
      }
    };
    window.addEventListener("keydown", handle);
    return () => window.removeEventListener("keydown", handle);
  }, []);

  const done = rows.filter((r) => r[3] === "Complete").length,
    hours = rows.reduce((a, r) => a + r[2], 0);
  useEffect(() => {
    document.title = pages[selected][0] + " / " + data.name;
  }, [selected]);
  return (
    <div className="workspace">
      <header>
        <div className="brand">
          <span>
            <svg width="25" height="22" viewBox="0 0 48 32" aria-hidden="true">
              <path fill="currentColor" d="M0 30 14 2l14 28h-8l-6-13-6 13Z" />
              <path
                opacity=".8"
                fill="currentColor"
                d="M20 30 34 2l14 28h-8l-6-13-6 13Z"
              />
            </svg>
          </span>
          {data.brand}
        </div>
        <div className="identity">
          <h2>{data.name}</h2>
          <p>{data.subtitle}</p>
        </div>
        <button className="quick" onClick={() => show("search")}>
          <Icon name="search" />
          <span>Quick find</span>
          <kbd>Ctrl K</kbd>
        </button>
        <nav aria-label="Project">
          {data.pages.map((key) => {
            const [label, glyph] = pages[key];
            return (
              <button
                key={key}
                aria-current={selected === key ? "page" : undefined}
                onClick={() => navigate({ page: key })}
              >
                <Icon name={glyph} size={19} />
                {label}
                {key === "tasks" && <span>{rows.length}</span>}
              </button>
            );
          })}
        </nav>
        <div className="appearance">
          <p>Appearance</p>
          <Appearance />
        </div>
      </header>
      <main>
        <div className="spread top">
          <div className="actions">
            <span>{data.name}</span>
            <ChevronRight size={15} />
            {pages[selected][0]}
          </div>
          <div className="actions">
            {data.edition && <Badge size="sm">{data.edition}</Badge>}
            {data.studio && !creator && (
              <button className="create" onClick={() => show("create")}>
                <Icon name="add" size={16} />
                Create page
              </button>
            )}
          </div>
        </div>
        {selected === "tasks" ? (
          <Tasks
            key={jump?.task ?? "tasks"}
            {...{ rows, setRows, done, hours, jump }}
          />
        ) : selected === "guide" ? (
          <Guide jump={jump} />
        ) : selected === "estimate" ? (
          <Estimate hours={hours} />
        ) : selected === "media" ? (
          <Media />
        ) : (
          <DocumentPage
            key={selected}
            page={data.documents[selected]}
            action={
              creator ? (
                <Button iconLeading={Plus} onPress={() => show("create")}>
                  Create page
                </Button>
              ) : undefined
            }
          />
        )}
        {panel === "search" && (
          <QuickFind
            entries={entries}
            choose={navigate}
            close={() => show(null)}
          />
        )}
        {panel === "create" && <Composer close={() => show(null)} />}
      </main>
    </div>
  );
}
if (document.getElementById("root"))
  createRoot(document.getElementById("root")).render(
    standalone ? <Reader /> : <App />,
  );
