import { exampleButtonGallery } from "../components/example-button/example-button.gallery.js";
import { howItWorksGallery } from "../components/how-it-works/how-it-works.gallery.js";
import { questionsGallery } from "../components/questions/questions.gallery.js";
import type { GalleryEntry } from "./lib/types.js";

export const galleryEntries: GalleryEntry[] = [
  exampleButtonGallery,
  howItWorksGallery,
  questionsGallery,
];
