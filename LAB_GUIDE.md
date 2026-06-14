# IBM Bob JavaScript Improvement Lab

## Overview

**Duration:** 40 minutes  
**Format:** Instructor-led, hands-on lab  
**JavaScript experience:** Suitable for mixed technical experience levels

The company has a development team that maintains a support dashboard. The
application works, but users have reported slow loading and unresponsive
search.

The dashboard may support internal operations, external customers, or another
business product. In this lab, you will use IBM Bob to understand, review,
improve, test, and extend the application.

## Learning objectives

You will use IBM Bob to:

1. Review a repository and prioritize problems.
2. Improve performance while preserving behavior.
3. Create and run automated tests.
4. Add a feature using natural-language requirements.
5. Verify AI-generated changes instead of accepting claims without evidence.

## Prerequisites

### Required access and software

- IBM Bob IDE with an active account:
  [download IBM Bob IDE](https://bob.ibm.com/download). If your workshop
  instructor has not provided Bob access, download the **Trial** version.
- A current Node.js LTS release: [Download Node.js](https://nodejs.org/en/download).
- npm, which is installed with Node.js. See the
  [official Node.js and npm installation guide](https://docs.npmjs.com/downloading-and-installing-node-js-and-npm/).
- A modern browser such as Chrome, Edge, Firefox, or Safari.
- The complete lab project folder.
- Internet access for IBM Bob authentication and model requests.

No `npm install` is required. The starter application has no external
dependencies.

### Installing Node.js

Use the standard prebuilt installer. A package manager such as Chocolatey is
not required.

- **Windows:** On the Node.js download page, find **Or get a prebuilt Node.js**,
  select **Windows** and **x64** for most computers, then download and run the
  **Windows Installer (.msi)**.
- **macOS:** Select the correct architecture for your Mac, then download and
  run the **macOS Installer (.pkg)**.

The installer includes both Node.js and npm. Restart IBM Bob IDE after
installation.

## Setup

1. Open the lab folder in the IBM Bob IDE.
2. Sign in to IBM Bob.
3. Open an integrated terminal in the project folder.
4. Confirm Node.js and npm are available:

   ```bash
   node --version
   npm --version
   ```

5. Check the starter files:

   ```bash
   npm run check
   ```

6. Start the application:

   ```bash
   npm start
   ```

7. Open <http://localhost:3000>.
8. Confirm that the **Load dashboard** button is visible.

## Important working practice

Paste one prompt at a time. Review Bob's explanation, plan, or diff before
accepting changes. After a code change:

1. Run the available checks.
2. Reload the application.
3. Verify the behavior manually.
4. Compare Bob's claims with measured results.

Different participants may receive slightly different valid implementations.

## Exercise 1: Establish the baseline

1. Click **Load dashboard**.
2. Confirm that 600 tickets appear.
3. Record the displayed data-loading and rendering times.
4. Type `payment` quickly in the search field.
5. Record the search time and observe how typing feels.

| Measurement | Before improvement | After improvement |
|---|---:|---:|
| Data loading |  |  |
| Rendering |  |  |
| Search |  |  |

Do not compare your numbers with another computer. Browser and hardware
differences are expected.

## Exercise 2: Understand and review

Paste this prompt into IBM Bob:

```text
Act as a senior JavaScript engineer performing a repository review.
Summarize the application architecture and behavior. Then review the repository
for performance and maintainability problems. Rank the three most important
problems by user impact and support each finding with code evidence.
Do not change code yet.
```

### Review checkpoint

Before continuing:

- Confirm that Bob reviewed the repository files.
- Confirm that it ranked three concrete problems.
- Ask for clarification if an explanation is unclear.
- Do not accept code changes during this exercise.

## Exercise 3: Improve performance

Paste this prompt:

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

### Verify the result

1. Review Bob's proposed changes.
2. Confirm that `npm run check` passes.
3. Reload the application.
4. Click **Load dashboard**.
5. Type `payment` in the search field.
6. Record the new measurements in the table.
7. Confirm that the result still shows 75 matching tickets.

The exact measurements will vary. Look for a clear improvement while preserving
the same functionality and visual design.

## Exercise 4: Add automated tests

Paste this prompt:

```text
Add a small, dependency-free test suite for the reusable JavaScript logic.
Cover at least ticket filtering and team-summary calculations. Refactor code
into testable functions only where needed. Add an npm test command, run the
tests, and fix any failures.
```

### Verify the result

1. Check that `package.json` contains an `npm test` command.
2. Review at least one calculation function and its corresponding test.
3. Confirm that Bob runs:

   ```bash
   npm test
   npm run check
   ```

4. Confirm that all tests pass.

The purpose of this step is to create a repeatable safety check before adding
another feature.

## Exercise 5: Add Team Summary

Paste this prompt:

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

### Verify the result

1. Load the dashboard.
2. Select **Team Summary**.
3. Confirm that 12 agent cards appear.
4. Confirm that each card shows total, open, and critical ticket counts.
5. Confirm that switching tabs does not load the data again.
6. Return to **Tickets** and confirm that search still works.
7. Navigate the tabs with the keyboard.
8. Confirm that tests and syntax checks pass.

## Optional quality-review prompt

Use this prompt if time permits or if the application develops a regression:

```text
Review the current diff and application behavior as a senior engineer.
Check for regressions, unsupported claims, missing accessibility details, and
unnecessary changes. Make only the smallest required fixes. Run npm test and
npm run check afterward, then summarize the evidence that the application
works.
```

## Success criteria

You have completed the lab when:

- Bob explained and prioritized the original problems.
- Loading and rendering are measurably faster.
- Search feels responsive.
- The original Tickets workflow still works.
- Automated tests pass.
- Team Summary displays statistics for 12 agents.
- Tabs work with mouse and keyboard.
- Bob's claims have been checked against tests or visible measurements.

## Troubleshooting

### `node` or `npm` is not found

Install a supported Node.js version, restart the IDE, and run
`node --version` again.

### Tests report `document is not defined`

The test is running in Node.js, but some application code expects a browser.
Ask Bob to separate testable calculation logic from browser-only event setup,
then rerun the tests.

### IBM Bob cannot access the repository

Confirm that the lab folder itself is open as the workspace and that Bob has
permission to read and edit its files.

### Bob proposes a different implementation

Different code can be valid. Evaluate it using behavior, measurements,
accessibility, and passing checks rather than expecting identical code.

## Short glossary

- **Concurrent loading:** Starting independent operations together.
- **DOM:** The browser's in-memory representation of the page.
- **Map:** A fast key-to-value lookup, such as agent ID to agent.
- **Debouncing:** Waiting until typing pauses before running expensive work.
- **Pure function:** A calculation that receives inputs and returns a result
  without modifying the webpage.
- **Automated test:** Code that checks whether another part of the application
  produces the expected result.
- **ARIA:** Information that helps assistive technologies understand interface
  structure and state.
