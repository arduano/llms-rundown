# Running projects in this repository

To run any project in this repository, I assume you have NodeJS installed (ideally v22 or higher).

**You also need your own OpenAI-compatible API key. I recommend OpenRouter for simplicity.**

## Installation

Ensure you have node installed by running:

```bash
node -v
```

Then ensure the repository's packages are installed. Run:

```bash
npm install
```

## Running projects

Each project uses NPM for package management, tsx for running typescript files, and cmd-ts for command-line argument parsing.

To execute any of the projects, `cd` into the respective project folder and run:

```bash
npm run cli

# or

npm run cli -- more args here
```

You can add command-line arguments as needed. For example `npm run cli -- generate -p "My prompt"` for the first chapter's project.
