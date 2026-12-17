import { createCaseStudy } from './casestudy';
import { login } from './login';
import { expect, test } from './test';

test.describe('Case studies', () => {
  test.beforeEach(async ({ page }) => {
    await login(page);
  });

  test('A new Case Study starts with the Case Study Metadata block', async ({
    page,
  }) => {
    await page.goto('/add?type=CaseStudy');
    await expect(page.locator('#toolbar-save')).toBeVisible();
    await expect(
      page.locator('.block-editor-case_study_metadata'),
    ).toBeVisible();
  });

  test('A case study shows its metadata', async ({ page, request }) => {
    await createCaseStudy(request, {
      id: 'plone-org',
      title: 'The new Plone.org',
    });
    await page.goto('/plone-org');
    await expect(page.locator('h1.documentFirstHeading')).toHaveText(
      'The new Plone.org',
    );
    const metadata = page.locator('.casestudy-metadata-block');
    await expect(metadata).toBeVisible();
    await expect(
      metadata.getByRole('link', { name: 'Visit external website' }),
    ).toHaveAttribute('href', 'https://plone.org');
    await expect(metadata.locator('.country-info')).toContainText('Brazil');
  });
});
