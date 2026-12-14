import React from "react";
import { test, expect, afterEach, beforeEach } from "vitest";
import { render, fireEvent, screen, cleanup } from "@testing-library/react";
import { App } from "./main";
beforeEach(() => {
  HTMLDialogElement.prototype.showModal = function () {
    this.open = true;
  };
  HTMLDialogElement.prototype.close = function () {
    this.open = false;
  };
  render(<App />);
});
afterEach(() => {
  cleanup();
  localStorage.clear();
});
const change = (label, value) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } });
const click = (t) => fireEvent.click(screen.getByText(t));
test("board, sort, quick search and document pages", () => {
  click("Hours");
  expect(document.querySelector("tbody tr .task").textContent).toBe(
    "Select the cover image",
  );
  fireEvent.click(screen.getByLabelText("board view"));
  fireEvent.click(screen.getByLabelText("Move forward Review the field notes"));
  expect(screen.getByText("3 / 6")).toBeTruthy();
  fireEvent.keyDown(document, { ctrlKey: true, key: "k" });
  change("Search workspace", "Prepare the media");
  fireEvent.keyDown(screen.getByLabelText("Search workspace"), {
    key: "Enter",
  });
  expect(screen.getByText("Chapter 3 of 4")).toBeTruthy();
  click("Reference");
  change("Search Component directory", "image");
  expect(document.querySelectorAll(".datagrid tbody tr").length).toBe(1);
});
test("author a table, correct a missing row and preview", () => {
  click("Create page");
  change("Page title", "New project");
  change("Block 1 type", "table");
  change("Content 1", "Heading | Value");
  click("Preview");
  expect(screen.getByRole("alert").textContent).toContain("at least one row");
  change("Content 1", "Heading | Value\nFirst | Second");
  click("Preview");
  expect(screen.getByText("Second")).toBeTruthy();
  click("Back to editor");
  expect(screen.getByLabelText("Page title").value).toBe("New project");
});
