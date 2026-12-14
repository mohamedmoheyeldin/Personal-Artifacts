import React, { useState, useEffect, useRef } from "react";
import { Icon } from "./icons";
import { Modal } from "./blocks";
export function QuickFind({ entries, choose, close }) {
  const [query, search] = useState("");
  const [selected, set] = useState(0);
  const results = entries
    .filter((e) =>
      (e.title + " " + e.group + " " + (e.keywords || ""))
        .toLowerCase()
        .includes(query.toLowerCase().trim()),
    )
    .slice(0, 20);
  const list = useRef();
  useEffect(() => {
    list.current?.children[selected]?.scrollIntoView?.({ block: "nearest" });
  }, [selected]);
  return (
    <Modal className="palette" title="Jump to" close={close}>
      <label className="find">
        <Icon name="search" />
        <input
          aria-label="Search workspace"
          placeholder="Find pages, chapters or tasks"
          autoFocus
          value={query}
          onChange={(e) => {
            search(e.target.value);
            set(0);
          }}
          onKeyDown={(e) => {
            if (!results.length) return;
            if (e.key === "Enter") {
              e.preventDefault();
              choose(results[selected]);
            }
            if (e.key === "ArrowDown" || e.key === "ArrowUp") {
              e.preventDefault();
              set(
                (selected + (e.key === "ArrowDown" ? 1 : -1) + results.length) %
                  results.length,
              );
            }
          }}
        />
      </label>
      <div ref={list}>
        {results.map((r, i) => (
          <button
            key={i}
            className={selected === i ? "current" : ""}
            onClick={() => choose(r)}
          >
            <Icon name={r.icon} />
            <span>{r.title}</span>
            <small>{r.group}</small>
          </button>
        ))}
      </div>
      {!results.length && (
        <p role="status">No matches. Try a chapter or page name.</p>
      )}
    </Modal>
  );
}
export function Overview({ rows, done, hours }) {
  const n = rows.length,
    progress = n ? Math.round((done / n) * 100) : 0;
  const active = rows.filter((r) => r[3] === "In progress").length;
  const balance = rows
    .filter((r) => r[3] !== "Complete")
    .reduce((s, r) => s + r[2], 0);
  const byGroup = Array.from(new Set(rows.map((r) => r[1]))).map((name) => [
    name,
    rows.filter((r) => r[1] === name).reduce((s, r) => s + r[2], 0),
  ]);
  return (
    <section className="metrics panel" aria-label="Project summary">
      <article>
        <div>
          <h3>
            <Icon name="success" />
            Completed
          </h3>
          <strong>
            {done} / {n}
          </strong>
          <p>{n - done} tasks left</p>
        </div>
        <div className="dial" style={{ "--pct": progress + "%" }}>
          <span>{progress}%</span>
        </div>
      </article>
      <article>
        <h3>
          <Icon name="layers" />
          In progress
        </h3>
        <strong>{active}</strong>
        <div className="segments" aria-label={active + " tasks in progress"}>
          {Array.from({ length: Math.min(n, 24) }, (_, i) => (
            <i
              key={i}
              data-active={
                i < Math.round((active / Math.max(n, 1)) * Math.min(n, 24))
              }
            />
          ))}
        </div>
      </article>
      <article>
        <h3>
          <Icon name="time" />
          Estimated time
        </h3>
        <strong>{hours} h</strong>
        <p>{balance} h remaining</p>
        <div className="mini" aria-hidden="true">
          {byGroup.slice(0, 6).map(([name, h]) => (
            <i
              key={name}
              title={name + " · " + h + " h"}
              style={{
                height:
                  Math.max(
                    5,
                    (h / Math.max(1, ...byGroup.map((x) => x[1]))) * 100,
                  ) + "%",
              }}
            />
          ))}
        </div>
      </article>
    </section>
  );
}
export function Board({ items, states, edit, change }) {
  return (
    <div className="board">
      {states.map((s, index) => {
        const list = items.filter((t) => t.row[3] === s);
        return (
          <section key={s}>
            <h3>
              <i />
              {s}
              <span>{list.length}</span>
            </h3>
            {list.map(({ row, i }) => (
              <article key={i} className="panel">
                <div className="spread">
                  <small>{row[1]}</small>
                  <span>{row[2]} h</span>
                </div>
                <button className="task" onClick={() => edit(i)}>
                  {row[0]}
                </button>
                <div className="spread">
                  <button
                    className="edit"
                    aria-label={"Move back " + row[0]}
                    disabled={!index}
                    onClick={() =>
                      change(i, [...row.slice(0, 3), states[index - 1]])
                    }
                  >
                    <Icon name="back" size={16} />
                  </button>
                  <button
                    className="edit"
                    aria-label={"Move forward " + row[0]}
                    disabled={index === states.length - 1}
                    onClick={() =>
                      change(i, [...row.slice(0, 3), states[index + 1]])
                    }
                  >
                    <Icon name="next" size={16} />
                  </button>
                </div>
              </article>
            ))}
            {!list.length && <p>No tasks here</p>}
          </section>
        );
      })}
    </div>
  );
}
