import React, { useState, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import { Button } from "./components/base/buttons/button";
import { BadgeWithDot, Badge } from "./components/base/badges/badges";
import { Checkbox } from "./components/base/checkbox/checkbox";
import { ProgressBarBase } from "./components/base/progress-indicators/progress-indicators";
import {
  Sun,
  Moon01,
  Monitor01,
  CheckDone01,
  Calculator,
  Image01,
  BookOpen01,
  Plus,
  Download01,
  ChevronRight,
  SearchLg,
  Clock,
  CheckCircle,
  LayersThree01,
  Pencil01,
  X,
  ArrowRight,
  Flag01,
} from "@untitledui/icons";
import data from "./project";
import "./styles/globals.css";
import "./styles/studio.css";

const states = ["Planned", "In progress", "Complete"];
const pages = {
  tasks: ["Checklist", CheckDone01],
  guide: ["Guide", BookOpen01],
  estimate: ["Estimator", Calculator],
  media: ["Media", Image01],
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
  const [mode, set] = stored("theme", "System");
  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const sync = () =>
      document.documentElement.classList.toggle(
        "dark-mode",
        mode === "Dark" || (mode === "System" && mq.matches),
      );
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, [mode]);
  return (
    <div className="switcher" role="group" aria-label="Appearance">
      {[Sun, Monitor01, Moon01].map((Icon, i) => {
        const label = ["Light", "System", "Dark"][i];
        return (
          <button
            key={label}
            aria-label={label}
            title={label}
            aria-pressed={label === mode}
            onClick={() => set(label)}
          >
            <Icon size={17} />
          </button>
        );
      })}
    </div>
  );
}
function Summary({ icon: Icon, label, value, children }) {
  return (
    <article className="stat">
      <div className="flex items-center gap-2">
        <Icon size={18} />
        {label}
      </div>
      <strong>{value}</strong>
      {children}
    </article>
  );
}
function Heading({ title, description, children }) {
  return (
    <div className="heading">
      <div>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      <div className="actions">{children}</div>
    </div>
  );
}
function Editor({ initial, save, close }) {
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
          <Button color="secondary" type="button" onPress={close}>
            Cancel
          </Button>
          <Button type="submit">Save task</Button>
        </div>
      </form>
    </dialog>
  );
}
function Tasks({ rows, setRows, hours, done }) {
  const [q, search] = useState(""),
    [filter, choose] = useState("All"),
    [edit, setEdit] = useState(null);
  const filtered = rows
    .map((row, i) => ({ row, i }))
    .filter(
      ({ row }) =>
        (filter === "All" || filter === row[3]) &&
        row.join(" ").toLowerCase().includes(q.trim().toLowerCase()),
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
                .replace(/^([\\s]*[=+@-])/, "'$1")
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
      <div className="stats">
        <Summary icon={LayersThree01} label="Total tasks" value={rows.length}>
          <p>{rows.filter((r) => r[3] === states[1]).length} in progress</p>
        </Summary>
        <Summary
          icon={CheckCircle}
          label="Completed"
          value={done + " / " + rows.length}
        >
          <ProgressBarBase
            value={rows.length ? (done / rows.length) * 100 : 0}
          />
        </Summary>
        <Summary icon={Clock} label="Estimated time" value={hours + " h"}>
          <p>
            {rows
              .filter((r) => r[3] !== "Complete")
              .reduce((a, b) => a + b[2], 0)}{" "}
            h remaining
          </p>
        </Summary>
      </div>
      <div className="panel">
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
          </div>
        </div>
        <table>
          <thead>
            <tr>
              <th>Task</th>
              <th>Category</th>
              <th>Status</th>
              <th>Hours</th>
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
                        update(i, [name, group, h, v ? "Complete" : "Planned"])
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
function Guide() {
  const [idx, select] = stored("chapter", 0);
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
              0{i + 1} &nbsp; {title}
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
              ? time + " hours x $" + rate + " per hour"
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
      <Heading
        title={data.mediaTitle}
        description="Sample image and video with a text alternative."
      />
      <div className="gallery">
        <figure className="panel">
          <img src={data.image} alt={data.alt} />
          <figcaption>{data.alt}</figcaption>
        </figure>
        <figure className="panel">
          <video
            src={data.video}
            controls
            playsInline
            preload="metadata"
            poster={data.poster}
            aria-label={data.mediaTitle}
          />
          <figcaption>{data.transcript}</figcaption>
        </figure>
      </div>
    </>
  );
}
export function App() {
  const [rows, setRows] = stored("tasks", data.tasks);
  const [selected, go] = useState(data.pages[0]);
  const done = rows.filter((r) => r[3] === "Complete").length,
    hours = rows.reduce((a, r) => a + r[2], 0);
  useEffect(() => {
    document.title = pages[selected][0] + " � " + data.name;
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
        <nav aria-label="Project">
          {data.pages.map((key) => {
            const [label, Icon] = pages[key];
            return (
              <button
                key={key}
                aria-current={selected === key ? "page" : undefined}
                onClick={() => go(key)}
              >
                <Icon size={19} />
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
          <Badge size="sm">{data.edition}</Badge>
        </div>
        {selected === "tasks" ? (
          <Tasks {...{ rows, setRows, done, hours }} />
        ) : selected === "guide" ? (
          <Guide />
        ) : selected === "estimate" ? (
          <Estimate hours={hours} />
        ) : (
          <Media />
        )}
      </main>
    </div>
  );
}
if (document.getElementById("root"))
  createRoot(document.getElementById("root")).render(<App />);

