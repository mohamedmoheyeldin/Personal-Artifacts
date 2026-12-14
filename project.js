// Change id for each project so saved data stays separate.
import image from "./assets/ridge.webp";
import video from "./assets/route.mp4";
import poster from "./assets/route.webp";
import { reference } from "./content/reference";
export default {
  studio: true,
  allowLight: true,
  documents: { reference },
  id: "field-notes-01",
  brand: "MM Studio",
  name: "Field Notes",
  edition: "Issue 01",
  subtitle: "Editorial workspace",
  pages: ["tasks", "guide", "estimate", "media", "reference"],
  title: "Launch checklist",
  description: "Prepare the first edition of your field guide for publication.",
  groups: ["Editorial", "Design", "Production"],
  tasks: [
    ["Outline the chapters", "Editorial", 2, "Complete"],
    ["Select the cover image", "Design", 1, "Complete"],
    ["Review the field notes", "Editorial", 3, "In progress"],
    ["Edit the route film", "Production", 4, "In progress"],
    ["Check mobile layouts", "Design", 2, "Planned"],
    ["Publish the guide", "Production", 1, "Planned"],
  ],
  guideTitle: "Publishing guide",
  chapters: [
    [
      "Set the direction",
      "Pick one question your reader should be able to answer after the first chapter. Use that question to decide which examples belong in the guide.",
      "Write a one-sentence promise to the reader.",
    ],
    [
      "Build the first spread",
      "Start with a short explanation. Put comparable values in a table and reserve a callout for the one decision the reader needs to make.",
      "Check that a reader can find the main action without scrolling on a laptop.",
    ],
    [
      "Prepare the media",
      "Describe meaningful details in image alt text. Give videos a poster, playback controls and captions for any spoken words.",
      "Review the page with playback paused.",
    ],
    [
      "Review and publish",
      "Switch between all available themes, test a narrow viewport and follow the page with the keyboard. Open the standalone export without a connection.",
      "Confirm that every link, filter and control has a purpose.",
    ],
  ],
  rate: 75,
  mediaDescription: "Inspect the full image or play the route profile.",
  mediaTitle: "Alpine traverse",
  image,
  alt: "A solitary hiker on a ridge above layers of morning mist.",
  video,
  poster,
  transcript:
    "Silent, six seconds. A marker follows an illustrative 8.4 km route. It climbs through a meadow and crosses a high pass before two dips and a final climb.",
};
