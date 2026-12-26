# Legion QA Guild – Trivia Automation (Playwright + TypeScript)

Automated UI tests for the Trivia flow of the Legion QA Guild website:
https://guild.legion-it.services/

Author: **Roman Popov**

## What is tested

| # | Test | What it verifies |
|---|------|------------------|
| 1 | Improve your skills button is visible and green | Homepage opens, the button is visible, has the text "Improve your skills" and a green background (`rgb(26, 188, 156)`) |
| 2 | Clicking on Improve your skills button should redirect to trivia page | Click opens `trivia.html` with the title "Legion QA Wizards Trainer Guild" |
| 3 | Trivia page should have input fields "Name" and "Number of Questions" | Both input fields are visible |
| 4 | User can start the game with name and number of questions | Enter `John Doe` and `5`, click "Start Game", the first question appears and the score counter shows `Correct Answers: 0 / 5` |
| 5 | Clicking Back to Home button should open homepage with Improve your skills button | Click "Back to Home" opens `index.html` and the "Improve your skills" button is visible |

## Tech stack

- Playwright Test
- TypeScript
- Node.js / npm

## Project structure

```
tests/
  trivia.test.ts      # Trivia flow tests
playwright.config.ts  # Playwright configuration
package.json
README.md
```

## How to run

1. Install dependencies:
   ```bash
   npm install
   ```
2. Install the browser:
   ```bash
   npx playwright install chromium
   ```
3. Run the tests:
   ```bash
   npx playwright test tests/trivia.test.ts --project=chromium
   ```
4. Run with a visible browser:
   ```bash
   npx playwright test tests/trivia.test.ts --project=chromium --headed
   ```
5. Open the HTML report:
   ```bash
   npx playwright show-report
   ```

## Known issue

**Bug #1:** the "Back to Home" button disappears after the game starts and comes back only after a page reload. Because of this, test 5 clicks "Back to Home" on a freshly loaded Trivia page without starting the game.
