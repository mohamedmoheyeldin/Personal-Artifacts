import React from "react";
import { test, expect, vi } from "vitest";
import { render, fireEvent, screen } from "@testing-library/react";
import { App } from "./main";
test("theme, search, task editor, reading, calculation and media", () => {
  window.matchMedia = () => ({
    matches: false,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  });
  HTMLDialogElement.prototype.showModal = function () {
    this.open = true;
  };
  const click = (t) => fireEvent.click(screen.getByText(t));
  const change = (el, value) => fireEvent.change(el, { target: { value } });
  render(<App />);
  fireEvent.click(screen.getByLabelText("Dark"));
  expect(document.documentElement.classList.contains("dark-mode")).toBe(true);
  change(screen.getByLabelText("Search tasks"), "nothing-here");
  expect(screen.getByText("Clear filters")).toBeTruthy();
  click("Clear filters");
  click("Add task");
  change(screen.getByLabelText("Task name"), "Review typography");
  click("Save task");
  expect(screen.getByText("Review typography")).toBeTruthy();
  fireEvent.click(screen.getByLabelText("Complete Review typography"));
  expect(screen.getByText("3 / 7")).toBeTruthy();
  click("Guide");
  click("Next chapter");
  expect(screen.getByText("Chapter 2 of 4")).toBeTruthy();
  click("Estimator");
  expect(screen.getByText("$1,050.00")).toBeTruthy();
  change(screen.getByLabelText("Hourly rate (USD)"), "10");
  expect(screen.getByText("$140.00")).toBeTruthy();
  click("Media");
  expect(document.querySelector("video").controls).toBe(true);
});

