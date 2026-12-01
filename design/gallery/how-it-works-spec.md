# How it works section

**Status:** Approved spec for Form Trial landing page section

## Purpose

Under the landing page's main heading, add a section titled "How it works" with three short numbered steps that describe what the project is for. Uses the page's existing styles and components. Must read well on a phone with no sideways scrolling, and on a desktop screen.

## Copy

The section title is "How it works".

The three steps are:

1. "Create your form: Build custom forms with our intuitive drag-and-drop interface. No coding required."
2. "Share and collect: Send your form to respondents and gather responses in real-time."
3. "Analyze insights: Get actionable insights from your data with automated reports and visualizations."

## Layout

### Phone (mobile-first)

- Vertical stacking of steps
- Each step shows its number, title, and description in a column
- No horizontal scrolling
- Generous spacing between steps

### Desktop

- Steps arranged horizontally in a row
- Each step maintains its number, title, and description
- Equal width columns for each step

## Reused styles and components

- Font family: `system-ui, sans-serif` (from landing page)
- Color scheme: native light/dark mode (from landing page)
- Line height: `1.5` (from landing page)
- Spacing units: `rem` based measurements (from landing page)
- No new visual language - follows existing heading and paragraph styles

## Technical notes

- No backend or /api changes required
- Uses semantic HTML elements (`section`, `h2`, `h3`, `ol`, `li`)
- Fully responsive with CSS media queries
- Accessible with proper heading hierarchy

## QA checklist

- [x] Section appears below the main heading on the landing page
- [x] Three steps display with correct copy
- [x] Mobile layout stacks vertically with no horizontal scrolling
- [x] Desktop layout arranges steps horizontally
- [x] No new components or visual language introduced
- [x] Follows existing spacing and typography
- [x] Works in both light and dark mode