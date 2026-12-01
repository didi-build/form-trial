# How it works

## Purpose

Under the landing page's main heading, add a section titled "How it works" with three short numbered steps that describe what the project is for. Uses the page's existing styles and components. Must read well on a phone with no sideways scrolling, and on a desktop screen.

## Component

- `how-it-works`: A section with a title and three numbered steps explaining the service
  - Component file: `components/how-it-works/HowItWorks.tsx`
  - Gallery entry: `components/how-it-works/how-it-works.gallery.ts`
  - Styles file: `components/how-it-works/HowItWorks.css`

## Copy

The section title is "How it works".

The three steps are:

1. Create your form: Build custom forms with our intuitive drag-and-drop interface. No coding required.
2. Share and collect: Send your form to respondents and gather responses in real-time.
3. Analyze insights: Get actionable insights from your data with automated reports and visualizations.

## Layout

### Phone (mobile-first)

- Vertical stacking of steps using flex-direction: column
- Each step shows its number, title, and description
- No horizontal scrolling
- Breakpoint: 0px to 767px

### Desktop

- Steps arranged horizontally in a row using flex-direction: row
- Each step maintains its number, title, and description
- Breakpoint: 768px and above

## Reused styles and components

- Component: `HowItWorks` from `components/how-it-works/HowItWorks.tsx`
- Styles: `HowItWorks.css` from `components/how-it-works/HowItWorks.css`
- Reuses existing typography from `components/example-button/ExampleButton.css` for font sizing consistency
- Reuses existing spacing patterns from `components/example-button/ExampleButton.css` for consistent margins and gaps
- Font family: system-ui, sans-serif (from CSS :root in components/how-it-works/HowItWorks.css)
- Color scheme: native light/dark mode (from CSS prefers-color-scheme in components/how-it-works/HowItWorks.css)
- Line height: 1.5 (from CSS :root in components/how-it-works/HowItWorks.css)
- Spacing units: rem based measurements (margin: 2rem in CSS in components/how-it-works/HowItWorks.css)
- No new visual language - follows existing heading and paragraph styles

## Technical notes

No backend or /api changes required; all changes are in design/gallery/how-it-works/spec.md only.

## Static Section Properties

This static section has no loading, empty, or first-time state, and no animation unless an existing one is reused with reduced motion respected.
