# Playwright Automation Project

This project contains end-to-end (E2E) automated tests for SauceDemo using Playwright and TypeScript.

## Prerequisites

Before running the suite, make sure you have:

- Node.js 18 or newer
- npm installed

Install the project dependencies:

```bash
npm install
npx playwright install

## Run all test
npx playwright test

##Expected output:

#Playwright will start the configured projects.
#You will see the executed tests and browser/project names in the console.
#At the end, Playwright will print a summary such as:
#N passed
#N passed, M failed
#N failed

##Run a specific test file
npx playwright test tests/"name of the test"
for example: npx playwright test tests/generate-storage.spec.ts

##View the HTML report
#After a run, you can open the generated HTML report with:
npx playwright show-report

##Design decisions
##The suite is organized around a POM-oriented approach, so UI interactions are intended to be encapsulated in reusable page objects rather than embedded directly in the test logic. Each test is designed to be isolated, using a known starting state and avoiding dependence on previous executions. To keep the initial setup practical and maintainable, I favored a lightweight structure that is easy to understand and extend quickly. The main trade-off is simplicity over full abstraction, but the project is already structured to scale as more scenarios are added.

##Onboarding a Junior Engineer
#Onboarding a junior engineer into this Playwright automation suite should focus on clarity, confidence building, and progressive exposure to the framework’s architecture. The first step is helping them understand the overall structure of the project: how tests are organized by category (auth, E2E, performance), how Page Objects encapsulate UI interactions, and how fixtures provide reusable behaviors such as login and page initialization. A short walkthrough of the playwright.config.ts file is essential, since it defines the multi‑project setup, parallel execution, and the storageState workflow that powers authenticated tests.

#To support their learning, I would add lightweight documentation inside the repository. This includes a “Getting Started” guide, a diagram explaining the test flow, and short explanations inside each fixture and Page Object describing its purpose. Clear comments inside the tests—especially the performance and storageState generation tests—help juniors understand why certain thresholds, waits, or architectural decisions exist. I would also include a “Common Pitfalls” section covering typical Playwright issues such as selector flakiness, navigation timing, and state reuse.

#Because SauceDemo is a public environment shared by many users, preventing test‑data pollution is critical. Juniors must understand that tests should never modify global data or rely on persistent server‑side state. We enforce this by using isolated accounts (e.g., standard_user, problem_user, performance_glitch_user) and by resetting the UI state before each test through navigation and cleanup steps. Additionally, tests should avoid creating orders or modifying inventory in ways that persist across sessions. Instead, they should validate UI behavior without altering shared backend data. Teaching juniors to design stateless, idempotent tests ensures reliability and prevents interference with other users running tests against the same environment.