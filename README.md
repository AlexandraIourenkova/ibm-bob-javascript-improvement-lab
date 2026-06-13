# IBM Bob JavaScript Improvement Lab

This is a dependency-free, deliberately inefficient JavaScript application for
a 40-minute IBM Bob demonstration. A development team maintains a support
dashboard that works, but its performance and maintainability need improvement.

## Prerequisites

- IBM Bob with IDE access
- A current [Node.js LTS release](https://nodejs.org/en/download)
- A modern web browser

npm is included with Node.js. No dependency installation is required.

## Start The Lab

Open [LAB_GUIDE.md](LAB_GUIDE.md) and follow the setup and exercises in order.

To verify and start the application:

```bash
npm run check
npm start
```

Open <http://localhost:3000>, click **Load dashboard**, and type `payment` in
the search box.

## Participant Files

- `app.js`: intentionally inefficient JavaScript with explanatory comments
- `index.html`: dashboard structure
- `styles.css`: presentation-ready styling
- `server.js`: dependency-free local development server
- `package.json`: project commands
- `LAB_GUIDE.md`: complete handout with prerequisites, prompts, and verification
- `BOB_PROMPTS.md`: prompts collected for convenient copying

## Important

Do not manually optimize `app.js` before the session. The slow behavior is the
starting point that participants will ask IBM Bob to analyze and improve.
