# React Portal

A **React Portal** provides a way to render a component’s children into a DOM node **outside of its parent component hierarchy**. This is especially useful for UI elements like modals, tooltips, dropdowns, and popovers, where you want the component to visually “break out” of the container for proper positioning or z-index management.

## Key Features

- Renders children into a **different DOM node** than the parent.  
- Maintains **React state and props hierarchy**, even if the DOM location changes.  
- Solves common **overflow, stacking context, and layout issues** for overlays.
