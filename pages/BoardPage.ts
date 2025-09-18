import { Page, expect } from '@playwright/test';

export class BoardPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async navigateToBoard(boardName: string) {
    // Example: click menu link by text (adjust selector to actual app UI)
    await this.page.click(`text=${boardName}`);
  }

  async verifyTaskInColumn(columnName: string, taskName: string) {
    const b: boolean = await this.page.locator(`//h2[text()='${columnName}']/following::h3[text()='${taskName}']`).isVisible();
    await expect(b).toBe(true)
  }

  async verifyTaskTags(taskName: string, tags: string[]) {
    const tasktags = await this.page.locator(`//h3[text()='${taskName}']/following::div[1]/span`).allTextContents();
    console.log(tasktags);
    for (const tag of tags) {
    expect(tasktags).toContain(tag);
    }
  }
}
