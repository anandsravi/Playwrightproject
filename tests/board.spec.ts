import { test } from '@playwright/test';
import testDataRaw from '../data/testData.json';
import { LoginPage } from '../pages/LoginPage';
import { BoardPage } from '../pages/BoardPage';
type TestScenario = {
  testName: string;
  board: string;
  task: string;
  column: string;
  tags: string[];
};

const testData: TestScenario[] = testDataRaw as TestScenario[];
const USERNAME = 'admin';
const PASSWORD = 'password123';

test.describe('Data Driven Tests for Demo App', () => {
  testData.forEach(({ testName, board, task, column, tags }) => {
    test(testName, async ({ page }) => {
      const loginPage = new LoginPage(page);
      const boardPage = new BoardPage(page);

      await loginPage.goto();
      await loginPage.login(USERNAME, PASSWORD);

      await boardPage.navigateToBoard(board);
      await boardPage.verifyTaskInColumn(column, task);
      await boardPage.verifyTaskTags(task, tags);
    });
  });
});
