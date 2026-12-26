import { test, expect } from '@playwright/test';

test.describe('Guild Trivia flow', () => {

    test('Improve your skills button is visible and green', async ({ page }) => {
        await page.goto('https://guild.legion-it.services/');
        await expect(page).toHaveTitle('Legion QA Guild Signup');

        const improveButton = page.getByTestId('improve-skills-button');

        await expect(improveButton).toBeVisible();
        await expect(improveButton).toHaveText('Improve your skills');

        // Green color: #1abc9c = rgb(26, 188, 156)
        await expect(improveButton).toHaveCSS('background-color', 'rgb(26, 188, 156)');
    });

    test('Clicking on Improve your skills button should redirect to trivia page', async ({ page }) => {
        await page.goto('https://guild.legion-it.services/');

        const improveButton = page.getByTestId('improve-skills-button');
        await improveButton.click();

        await expect(page).toHaveURL('https://guild.legion-it.services/trivia.html');
        await expect(page).toHaveTitle('Legion QA Wizards Trainer Guild');
    });

    test('Trivia page should have input fields "Name" and "Number of Questions"', async ({ page }) => {
        await page.goto('https://guild.legion-it.services/trivia.html');

        // Trivia page has no data-testid attributes, so elements are located by id
        const numberOfQuestionsInput = page.locator('#maxQuestions');
        const nameInput = page.locator('#playerName');

        await expect(numberOfQuestionsInput).toBeVisible();
        await expect(nameInput).toBeVisible();
    });

    test('User can start the game with name and number of questions', async ({ page }) => {
        await page.goto('https://guild.legion-it.services/trivia.html');

        const numberOfQuestionsInput = page.locator('#maxQuestions');
        const nameInput = page.locator('#playerName');

        await nameInput.fill('John Doe');
        await expect(nameInput).toHaveValue('John Doe');

        await numberOfQuestionsInput.fill('5');
        await expect(numberOfQuestionsInput).toHaveValue('5');

        const startButton = page.locator('#startGameButton');
        await expect(startButton).toBeVisible();
        await expect(startButton).toHaveText('Start Game');

        await startButton.click();

        const questionText = page.locator('#questionContainer');
        await expect(questionText).toBeVisible();

        // Questions are random, so the score counter is checked instead of the question text
        const scoreText = page.locator('#scoreCounter');
        await expect(scoreText).toBeVisible();
        await expect(scoreText).toHaveText('Correct Answers: 0 / 5');
    });

    test('Clicking Back to Home button should open homepage with Improve your skills button', async ({ page }) => {
        // Back to Home disappears after the game starts (Bug #1 in README), so the game is not started here
        await page.goto('https://guild.legion-it.services/trivia.html');

        // The button has no id or data-testid, so it is located by role and visible text
        const backButton = page.getByRole('button', { name: 'Back to Home' });

        await expect(backButton).toBeVisible();
        await backButton.click();

        await expect(page).toHaveURL('https://guild.legion-it.services/index.html');

        const improveButton = page.getByTestId('improve-skills-button');
        await expect(improveButton).toBeVisible();
        await expect(improveButton).toHaveText('Improve your skills');
    });
});
