import { createContent } from './content';
import { login } from './login';
import { expect, test } from './test';

test.describe('Visit a page', () => {
  test.beforeEach(async ({ page, request }) => {
    // Given a logged in editor
    await createContent(request, {
      contentType: 'Document',
      contentId: 'document',
      contentTitle: 'Test document',
    });
    await login(page);
  });

  test('As editor I can edit a Page', async ({ page }) => {
    await page.goto('/document/edit');
    await expect(page.locator('form #field-title')).toBeVisible();
    await page.locator('#toolbar-save').click();
    await expect(page).toHaveURL(/\/document$/);
    await expect(page.locator('#toolbar-save')).toBeHidden();
  });
});
