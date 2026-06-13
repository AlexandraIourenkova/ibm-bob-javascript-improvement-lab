# IBM Bob Prompt Sheet

Paste one prompt at a time. Review Bob's explanation and proposed changes
before accepting them.

## Prompt 1: Understand unfamiliar code

```text
Act as a senior JavaScript engineer performing a repository review.
Summarize the application architecture and behavior. Then review the repository
for performance and maintainability problems. Rank the three most important
problems by user impact and support each finding with code evidence.
Do not change code yet.
```

## Prompt 2: Refactor and verify

```text
Fix the three highest-impact problems you found while preserving the current
behavior and visual design.

Requirements:
- Load independent data requests concurrently.
- Avoid repeatedly rebuilding the DOM and repeatedly scanning lookup arrays.
- Debounce search input so expensive work does not run for every keystroke.
- Use clear modern JavaScript and retain useful technical comments.
- Keep the timing measurements visible in the page.
- Run the existing checks and explain the rationale and impact of each change.
```

## Prompt 3: Add tests

```text
Add a small, dependency-free test suite for the reusable JavaScript logic.
Cover at least ticket filtering and team-summary calculations. Refactor code
into testable functions only where needed. Add an npm test command, run the
tests, and fix any failures.
```

## Prompt 4: Add a feature

```text
Add a "Team Summary" tab to the dashboard.

When selected, show one card per agent with:
- agent name
- total assigned tickets
- number of open tickets
- number of critical tickets

The Tickets tab must continue to work. Reuse the data already loaded, keep the
current visual style, and reuse the tested team-summary calculation.

Make the tabs keyboard accessible and follow the WAI-ARIA tabs pattern:
- use tablist, tab, and tabpanel roles
- connect each tab and panel with aria-controls and aria-labelledby
- use roving tabindex so only the selected tab is in the Tab key order
- support Arrow Left, Arrow Right, Enter, and Space

Run npm test and npm run check. Summarize the implementation, design decisions,
and verification results.
```

## Optional recovery prompt

```text
The last change introduced a regression. Inspect the current diff and browser
behavior, identify the cause, and make the smallest safe fix. Run all checks
afterward and summarize what failed.
```
