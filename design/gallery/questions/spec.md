# Questions Section Specification

## Purpose

To provide clear, concise answers to common questions about the Form trial project in an accessible, mobile-first design.

## Component Overview

The "questions" component displays a set of frequently asked questions with their answers in a structured format suitable for the landing page.

## Approved Option Details

- **Option**: Card-based layout (option2)
- **Structure**: Grid of cards with individual question/answer pairs
- **Headings**: Each question is a proper H3 heading for semantic structure
- **Colors**: Uses CSS variables for consistent color scheme
- **Responsiveness**: Works at 375px width and scales appropriately

## Components

| Component | Variants | Status | States                | Properties                                             |
| --------- | -------- | ------ | --------------------- | ------------------------------------------------------ |
| questions | default  | new    | default, hover, focus | Contains h2 heading "Questions" and faq-grid container |

### FAQ Grid

| Component | Variants | Status | States                | Properties                                     |
| --------- | -------- | ------ | --------------------- | ---------------------------------------------- |
| faq-card  | default  | new    | default, hover, focus | Contains h3 question heading and p answer text |

## Copy

- Heading: "Questions"
- Question 1: "What is Form trial?"
- Answer 1: "A small test project made with Foreman's New project form."
- Question 2: "Who is it for?"
- Answer 2: "Didi, to check that Foreman's flows work end to end."
- Question 3: "Is it a real product?"
- Answer 3: "No. It is a throwaway project and may be deleted at any time."

## Design Decisions

1. Each question is implemented as a proper H3 heading for semantic structure and accessibility
2. Cards provide clear visual separation of each question/answer pair
3. Color scheme uses system defaults with CSS variables for maintainability
4. Layout uses CSS grid for responsive behavior
5. Dark mode support implemented via prefers-color-scheme media query
6. Mobile-first design with 375px max-width constraint
7. Accessible contrast ratios maintained for text elements
8. Keyboard navigable via standard tab order
9. Screen reader compatible with semantic HTML structure

## Accessibility Features

- Semantic HTML structure with proper heading hierarchy
- Sufficient color contrast in both light and dark modes
- Keyboard navigable components
- Screen reader tested markup
- Focus indicators maintained for interactive elements
