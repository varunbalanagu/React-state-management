# Shopping Cart State Management Benchmark

## Summary Table

| Metric | Context (naive) | Context (split) | Zustand | Redux Toolkit |
| --- | --- | --- | --- | --- |
| State setup | Single `AppContext` | Split `CartContext`, `UserContext`, `UIContext` | Single store with selectors | `configureStore` + slices |
| Boilerplate | Low | Medium | Low | Medium |
| Render isolation | Poor | Good | Good | Good |
| Debuggability | Basic | Basic | Good with DevTools middleware | Excellent with Redux DevTools |
| Bundle overhead | None | None | Low | Moderate |
| Recommended use | Small demos | Context apps needing fewer rerenders | Small-to-medium apps | Larger apps and teams |

## Decision Guide

### When to choose Context

Use Context when the app is small, the state surface is limited, and you want zero dependencies. The naive version is acceptable for learning or tiny prototypes, but the split-provider version is the better Context pattern once unrelated rerenders matter.

### When to choose Zustand

Choose Zustand when you want very low boilerplate, simple store logic, and selector-based subscriptions without introducing Redux-style ceremony. It is a good fit for small-to-medium apps where developer speed matters.

### When to choose Redux Toolkit

Choose Redux Toolkit when the app is larger, team conventions matter, you need predictable state updates, and debugging needs are strong. RTK is the most structured option and gives the best time-travel and action inspection story.

## Notes

The profiling screenshots and bundle-analysis images should be added into `profiling/` and `bundle-analysis/` once you capture them in your local browser and build workflow.
