export default {
  id: "mm-local-studio",
  name: "Page studio",
  edition: "Local",
  brand: "MM Studio",
  subtitle: "Personal artifacts",
  allowLight: true,
  studio: true,
  pages: ["start", "examples"],
  documents: {
    start: {
      icon: "layout",
      label: "Start here",
      title: "Create an artifact",
      description:
        "Turn your notes, data and media into one page you can open offline.",
      blocks: [
        {
          type: "cards",
          items: [
            {
              icon: "edit",
              title: "Write",
              text: "Choose Create page and give your work a title. Add a short introduction.",
            },
            {
              icon: "layers",
              title: "Arrange",
              text: "Mix text, tables, cards and media. Use the arrows to move sections.",
            },
            {
              icon: "download",
              title: "Keep",
              text: "Preview your page and download the HTML. Open it later to edit a copy.",
            },
          ],
        },
        {
          type: "table",
          title: "Choose a block",
          columns: ["For", "Use", "Example"],
          rows: [
            ["A quick comparison", "Table", "Plan | Price | Notes"],
            ["A project overview", "Cards", "Scope | Three chapters"],
            ["A walkthrough", "Steps", "One instruction per line"],
            ["A key point", "Tip", "A one-sentence takeaway"],
            ["Common questions", "FAQ", "Question | Answer"],
            ["A visual explanation", "Image or Video", "Choose a local file"],
            ["An introduction", "Text", "Write in paragraphs"],
            ["A technical example", "Code", "Paste a short snippet"],
          ],
        },
        {
          type: "callout",
          icon: "info",
          title: "Your files stay local",
          text: "Download before closing. Drafts are temporary. An exported page includes the text and files you attach, so share it only with intended readers.",
        },
      ],
    },
    examples: {
      icon: "guide",
      label: "Examples",
      title: "Block examples",
      description:
        "Use these patterns to keep different projects visually consistent.",
      blocks: [
        {
          type: "text",
          title: "A field guide",
          text: "Use short sections to introduce each location. Keep distances in a table so readers can compare routes.",
        },
        {
          type: "cards",
          items: [
            {
              title: "Distance",
              icon: "map",
              value: "8.4 km",
              text: "Illustrative route",
            },
            {
              title: "Duration",
              icon: "time",
              value: "3 h",
              text: "Walking time",
            },
            {
              title: "Stops",
              icon: "flag",
              value: "3",
              text: "Along the ridge",
            },
          ],
        },
        {
          type: "steps",
          title: "Write the chapter",
          items: [
            "Name the destination.",
            "Describe the most recognizable landmark.",
            "Add a photo with a description.",
          ],
        },
        {
          type: "faq",
          title: "Sharing a page",
          items: [
            [
              "Does it need an account?",
              "No. Save the HTML and open it with a modern browser.",
            ],
            [
              "How do I revise a page?",
              "Open it, choose Edit a copy at the bottom and download the new version.",
            ],
          ],
        },
        {
          type: "code",
          title: "Example table input",
          text: "Section | Distance | Minutes\nMeadow | 2.1 km | 40\nPass | 3.5 km | 85\nSummit | 2.8 km | 55",
        },
      ],
    },
  },
};
