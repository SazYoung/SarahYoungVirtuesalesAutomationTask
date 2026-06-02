# Virtusales Automation Task

Playwright end-to-end tests for [virtusales.com](https://www.virtusales.com), written in TypeScript.

## Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher

## Setup

Clone the repository and install dependencies:

```bash
git clone https://github.com/SazYoung/SarahYoungVirtuesalesAutomationTask.git
cd SarahYoungVirtuesalesAutomationTask
npm install
npx playwright install chromium
```

## Running the tests

**Headless** (no browser window — faster, used in CI):

```bash
npm test
```

**Headed** (browser window visible — useful when writing or debugging tests):

```bash
npm run test:headed
```

## Viewing the test report

After a test run, open the HTML report:

```bash
npm run test:report
```

The report is also saved automatically to the `playwright-report/` folder.

## Project structure

```
tests/              # Test files (*.spec.ts)
page_objects/       # Page Object classes (objects.ts)
playwright.config.ts
```
