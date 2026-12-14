export const reference = {
  label: "Reference",
  icon: "report",
  title: "Artifact reference",
  description: "Choose the layout that makes the next step obvious.",
  blocks: [
    {
      type: "cards",
      items: [
        {
          icon: "guide",
          title: "Explain",
          text: "Use chapters for a guide that readers revisit.",
        },
        {
          icon: "tasks",
          title: "Track",
          text: "Use rows for comparison and a board for changing status.",
        },
        {
          icon: "estimate",
          title: "Calculate",
          text: "Place live results beside the inputs that affect them.",
        },
      ],
    },
    {
      type: "table",
      title: "Component directory",
      columns: ["Pattern", "When to use it", "Source"],
      rows: [
        ["Content blocks", "Reports, articles and FAQs", "ui/blocks.jsx"],
        ["Checklist", "Editable project tasks", "main.jsx"],
        ["Image viewer", "Details need a closer look", "ui/blocks.jsx"],
        ["Motion", "A sequence is easier to watch", "ui/blocks.jsx"],
        ["Navigation", "Jump between sections", "ui/workspace.jsx"],
        ["Icons", "Repeated actions or categories", "ui/icons.jsx"],
        ["Appearance", "Spacing and color roles", "styles/studio.css"],
      ],
    },
    {
      type: "callout",
      icon: "tip",
      title: "Keep a single focus",
      text: "Start with one primary action. Remove unused screens from pages in project.js.",
    },
    {
      type: "steps",
      title: "Build the next edition",
      items: [
        "Run npm run new -- my-guide guide in the repository.",
        "Edit projects/my-guide/project.js and replace the sample copy.",
        "Run npm run artifact -- my-guide and open the standalone HTML.",
      ],
    },
    {
      type: "faq",
      title: "Common questions",
      items: [
        [
          "Where does my progress go?",
          "This browser stores progress under the project ID when local storage is available. Export filtered tasks to CSV to share them.",
        ],
        [
          "Which theme opens first?",
          "Midnight. Slate has brighter surfaces. Light is an explicit choice.",
        ],
        [
          "How do I change the icons?",
          "Use a semantic name from ui/icons.jsx. See docs/ICONS.md for the mapping.",
        ],
      ],
    },
    {
      type: "links",
      title: "Design resources",
      items: [
        [
          "Untitled UI components",
          "https://www.untitledui.com/react/components",
        ],
        ["Untitled UI Icons", "https://www.untitledui.com/icons"],
      ],
    },
  ],
};
