# Questions Component Spec

## Purpose

The Questions component displays frequently asked questions and answers in a card-based layout. It provides clear information about the Form Trial project to users visiting the landing page.

## Copy

### Section Title

Questions

### Questions and Answers

1. "What is Form trial?" "A small test project made with Foreman's New project form."
2. "Who is it for?" "Didi, to check that Foreman's flows work end to end."
3. "Is it a real product?" "No. It is a throwaway project and may be deleted at any time."

## Component Details

### Component Name

questions

### Variants

- card: Displays each question-answer pair in a visually distinct card with shadow effects

### States

- Default: Standard appearance with cards on a light/dark background
- Hover: Cards have subtle shadow effects (handled by CSS)
- Focus: Keyboard navigation highlights cards (handled by browser defaults)

### Design Elements

#### Colors

- Background: Uses system-appropriate colors (#f9fafb for light mode, #111827 for dark mode)
- Text: Uses system-appropriate text colors (#000000 for light mode, adjusted for dark mode)
- Accent: Uses accent color (#1a56db) for question headings
- Borders: Uses subtle border colors (#e5e7eb for light mode, adjusted for dark mode)
- Muted: Uses muted text colors (#6b7280 for light mode, adjusted for dark mode)

#### Typography

- Font family: system-ui with sans-serif fallback
- Question headings: 1.125rem, 500 weight
- Section title: 1.5rem, 600 weight
- Answers: Regular body text size with muted color

#### Spacing

- Card padding: 1.5rem
- Gap between cards: 1rem
- Margin around section: 2rem vertical
- Gap below section title: 1.5rem
- Gap below question heading: 0.75rem

### Behavior

#### Mobile Responsiveness

- Fixed width of 375px maximum
- Single column layout
- Appropriate touch targets (cards are large enough for tapping)

#### Accessibility

- Real HTML headings (h2 for section, h3 for questions)
- Properly labeled section for screen readers
- Keyboard navigable
- Color contrast compliant with WCAG guidelines
- Dark mode support via prefers-color-scheme media query

### Implementation Notes

#### Reused Styles

- Font family: system-ui, sans-serif (from CSS :root in components/questions/Questions.css)
- Color scheme: native light/dark mode (from CSS prefers-color-scheme in components/questions/Questions.css)
- Layout: CSS flexbox for component arrangement (from CSS display: flex in components/questions/Questions.css)
- Card styling: box-shadow for elevation effects (from CSS box-shadow in components/questions/Questions.css)

#### Dependencies

- No new dependencies required
- Uses standard HTML/CSS/TypeScript
- Follows existing component patterns in the codebase

## Component Structure

```tsx
<section className="questions" data-component="questions">
  <h2>Questions</h2>

  <div className="questions-container">
    <div className="question-card" data-variant="card">
      <h3>What is Form trial?</h3>
      <p>A small test project made with Foreman's New project form.</p>
    </div>

    <div className="question-card" data-variant="card">
      <h3>Who is it for?</h3>
      <p>Didi, to check that Foreman's flows work end to end.</p>
    </div>

    <div className="question-card" data-variant="card">
      <h3>Is it a real product?</h3>
      <p>No. It is a throwaway project and may be deleted at any time.</p>
    </div>
  </div>
</section>
```
