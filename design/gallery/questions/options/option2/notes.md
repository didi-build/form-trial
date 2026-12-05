# Option 2 Notes

## 375 Pixels Wide

This option is designed specifically for a 375px viewport width:
- Uses `max-width: 375px` on the body container
- Single column layout ensures optimal readability
- Card-based design with appropriate padding (1.5rem) fits perfectly within the width
- No horizontal scrolling occurs at this viewport size

## Keyboard Navigation

Keyboard accessibility is ensured through:
- Natural tab order following DOM sequence
- Cards are focusable elements with visible focus indicators
- All interactive elements can be accessed via keyboard
- Browser default focus management handles navigation between cards

## Screen Reader Support

Screen reader compatibility includes:
- Semantic HTML structure with proper heading hierarchy (h2 for section, h3 for questions)
- Section element with descriptive labeling
- Data attributes for component identification
- Proper text alternatives for all content
- Logical content flow matching visual presentation