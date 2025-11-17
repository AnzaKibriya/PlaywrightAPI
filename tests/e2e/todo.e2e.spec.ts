import { test, expect } from '@playwright/test';
import { TODO_ITEMS } from '../fixtures/test-data';

test.describe('TodoMVC critical flows', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/todomvc');
    await expect(page).toHaveTitle(/TodoMVC/);
  });

  test('create, complete and remove todos', async ({ page }) => {
    const input = page.locator('.new-todo');

    for (const item of TODO_ITEMS) {
      await input.fill(item);
      await input.press('Enter');
    }

    const items = page.locator('.todo-list li');
    await expect(items).toHaveCount(TODO_ITEMS.length);

    const firstToggle = items.nth(0).locator('.toggle');
    await firstToggle.check();

    await expect(items.nth(0)).toHaveClass(/completed/);

    await page.locator('text=Active').click();
    await expect(page.locator('.todo-list li')).toHaveCount(TODO_ITEMS.length - 1);
  });
});