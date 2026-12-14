import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { build } from "vite";
import { exportPage } from "./export.mjs";
const [action, id, kind = "report"] = process.argv.slice(2);
if (
  !/^[a-z][a-z0-9-]{0,63}$/.test(id || "") ||
  /^(con|prn|aux|nul|com[1-9]|lpt[1-9])$/.test(id)
)
  throw Error("Use a short lowercase project name, e.g. my-guide.");
const dir = "projects/" + id;
const name = id
  .split("-")
  .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
  .join(" ");
if (action === "new") {
  if (existsSync(dir))
    throw Error("Project exists. Choose another name to keep it intact.");
  const base = {
    id,
    name,
    brand: "MM Studio",
    edition: "Edition 01",
    subtitle: "Personal collection",
    studio: false,
    allowLight: true,
  };
  const presets = {
    report: {
      pages: ["summary"],
      documents: {
        summary: {
          title: name,
          label: "Overview",
          icon: "report",
          description: "A short summary of the main finding.",
          blocks: [
            {
              type: "cards",
              items: [
                { icon: "goal", title: "Goal", text: "What should change?" },
                { icon: "people", title: "Audience", text: "Who needs this?" },
                {
                  icon: "time",
                  title: "Timing",
                  text: "When will it be ready?",
                },
              ],
            },
            {
              type: "text",
              title: "Background",
              text: "Add the context behind your recommendation.",
            },
            {
              type: "table",
              title: "Milestones",
              columns: ["Stage", "Owner", "Progress"],
              rows: [
                ["Outline", "Editor", "Ready"],
                ["Review", "Designer", "Planned"],
              ],
            },
            {
              type: "callout",
              icon: "tip",
              title: "Next step",
              text: "Choose who will review the first draft.",
            },
          ],
        },
      },
    },
    guide: {
      pages: ["guide"],
      guideTitle: name,
      chapters: [
        [
          "Getting started",
          "Explain the first step.",
          "Give the reader one action.",
        ],
        [
          "Next steps",
          "Describe what happens next.",
          "Summarize the key takeaway.",
        ],
      ],
    },
    workspace: {
      pages: ["tasks", "estimate"],
      title: name,
      description: "Track the work and estimate the total.",
      tasks: [],
      groups: ["Planning", "Delivery", "Review"],
      rate: 50,
    },
  };
  if (!Object.hasOwn(presets, kind))
    throw Error("Choose report, guide or workspace.");
  mkdirSync("projects", { recursive: true });
  mkdirSync(dir);
  mkdirSync(dir + "/assets");
  writeFileSync(
    dir + "/project.js",
    "export default " +
      JSON.stringify({ ...base, ...presets[kind] }, null, 2) +
      ";\n",
    { flag: "wx" },
  );
  console.log("Edit " + dir + "/project.js then run npm run artifact -- " + id);
} else {
  if (!existsSync(dir + "/project.js")) throw Error("No project found: " + id);
  process.env.MM_PROJECT = id;
  const outDir = "dist/" + id;
  await build({ build: { outDir, emptyOutDir: true } });
  exportPage(outDir, id);
}
