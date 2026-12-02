# Questions

## Purpose

Add a section titled "Questions" with three frequently asked questions and their answers. Uses the page's existing styles and components. Must read well on a phone with no sideways scrolling, and on a desktop screen.

## Component

- `questions`: A section with a title and three FAQ items with expandable answers
  - Component file: `components/questions/Questions.tsx`
  - Gallery entry: `components/questions/questions.gallery.ts`
  - Styles file: `components/questions/Questions.css`

## Copy

The section title is "Questions".

The three FAQ items are:

1. How do I get started? - Create an account in seconds. Our intuitive setup wizard guides you through creating your first form. No technical skills required.
2. Can I customize my forms? - Absolutely. Customize colors, fonts, and layouts to match your brand. Add your logo and create a consistent experience.
3. How secure is my data? - Enterprise-grade security with 256-bit encryption. We comply with GDPR, CCPA, and other data protection regulations.

## Layout

### Phone (mobile-first)

- Vertical stacking of FAQ items using flex-direction: column
- Each FAQ item shows its question and a chevron icon to expand/collapse
- Answers are hidden by default and expand when clicked
- No horizontal scrolling
- Breakpoint: 0px to 767px

### Desktop

- FAQ items arranged vertically in a column using flex-direction: column
- Each FAQ item maintains its question and expand/collapse functionality
- Answers are hidden by default and expand when clicked
- Breakpoint: 768px and above

## Reused styles and components

- Component: `Questions` from `components/questions/Questions.tsx` (create here)
- Styles: `Questions.css` from `components/questions/Questions.css` (create here)
- Reuses existing typography from `components/example-button/ExampleButton.css` for font sizing consistency
- Reuses existing spacing patterns from `components/example-button/ExampleButton.css` for consistent margins and gaps
- Font family: system-ui, sans-serif (from CSS :root in `components/how-it-works/HowItWorks.css`)
- Color scheme: native light/dark mode (from CSS prefers-color-scheme in `components/how-it-works/HowItWorks.css`)
- Line height: 1.5 (from CSS :root in `components/how-it-works/HowItWorks.css`)
- Spacing units: rem based measurements (margin: 2rem in CSS in `components/how-it-works/HowItWorks.css`)
- Flexbox layout: flex-direction property (from `.steps` in `components/how-it-works/HowItWorks.css`)
- Flexbox alignment: align-items property (from `.step` in `components/how-it-works/HowItWorks.css`)
- Flexbox justification: justify-content property (from `.step-number` in `components/how-it-works/HowItWorks.css`)
- Box shadow effects: box-shadow property (create here)
- CSS variables for consistent theming: --color-primary, --color-secondary (create here)
- Interactive states: hover, focus, active effects (create here)

## Technical notes

No backend or /api changes required; all changes are in design/gallery/questions/spec.md only.

## Static Section Properties

This static section has no loading, empty, or first-time state, and no animation unless an existing one is reused with reduced motion respected.
