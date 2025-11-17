import { test, expect } from '@playwright/test';

test.describe('JSONPlaceholder API sanity checks', () => {
  test('GET /posts returns 200', async ({ request }) => {
    const r = await request.get('https://jsonplaceholder.typicode.com/posts');
    expect(r.status()).toBe(200);
  });
});