import specMarkdown from "../../design/gallery/how-it-works/spec.md?raw";
import type { GalleryEntry } from "../../gallery/lib/types.js";
import { HowItWorks } from "./HowItWorks.js";

export const howItWorksGallery: GalleryEntry = {
  id: "how-it-works",
  title: "HowItWorks",
  specPath: "design/gallery/how-it-works/spec.md",
  specMarkdown,
  component: HowItWorks as GalleryEntry["component"],
  variants: [
    {
      name: "Default",
      props: {},
    },
  ],
};
