# Running projects in this repository

To run any project in this repository, I assume you have NodeJS installed (ideally v22 or higher).

**You also need your own OpenAI-compatible API key. I recommend OpenRouter for simplicity.**

## Installation

Ensure you have node installed by running:

```bash
node -v
```

Each project uses NPM for package management, tsx for running typescript files, and cmd-ts for command-line argument parsing.

To execute any of the projects, `cd` into the respective project folder and run:

```bash
npm install
npm run cli
```