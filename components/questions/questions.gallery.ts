import specMarkdown from "../../design/gallery/questions/spec.md?raw";
import type { GalleryEntry } from "../../gallery/lib/types.js";
import { Questions } from "./Questions.js";

export const questionsGallery: GalleryEntry = {
  id: "questions",
  title: "Questions",
  specPath: "design/gallery/questions/spec.md",
  specMarkdown,
  component: Questions as GalleryEntry["component"],
  variants: [
    {
      name: "Default",
      props: {},
    },
  ],
};
