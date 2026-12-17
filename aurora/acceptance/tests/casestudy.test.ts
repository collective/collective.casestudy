import { expectNoAccessibilityViolations } from './accessibility';
import { createCaseStudy, createOrganization } from './casestudy';
import { login } from './login';
import { expect, test } from './test';

// These tests need collective.casestudy on the backend: the acceptance layer
// of the demo project installs it.

test.describe('Case studies', () => {
  test.beforeEach(async ({ page }) => {
    await login(page);
  });

  test('a case study made in Volto shows its metadata block', async ({
    page,
    request,
  }) => {
    await createCaseStudy(request, { id: 'plone-org', title: 'The new Plone.org' });
    await page.goto('/plone-org');
    await expect(
      page.getByRole('heading', { level: 1, name: 'The new Plone.org' }),
    ).toBeVisible();
    const metadata = page.locator('.casestudy-metadata-block');
    await expect(metadata).toBeVisible();
    await expect(
      metadata.getByRole('link', { name: 'Visit external website' }),
    ).toHaveAttribute('href', 'https://plone.org');
    await expect(metadata.locator('.country-info')).toContainText('Brazil');
    await expect(metadata.locator('.start-info')).toContainText('2023');
  });

  test('a case study without blocks shows its title and metadata', async ({
    page,
    request,
  }) => {
    await createCaseStudy(request, {
      id: 'no-blocks',
      title: 'A case study without blocks',
      withBlocks: false,
    });
    await page.goto('/no-blocks');
    await expect(
      page.getByRole('heading', { level: 1, name: 'A case study without blocks' }),
    ).toBeVisible();
    await expect(page.locator('.casestudy-metadata-block .industry-info')).toBeVisible();
  });

  test('a case study page has no automatic accessibility violations', async ({
    page,
    request,
  }) => {
    await createCaseStudy(request, { id: 'a11y', title: 'Accessible case study' });
    await page.goto('/a11y', { waitUntil: 'networkidle' });
    await expect(page.locator('.casestudy-metadata-block')).toBeVisible();
    await expectNoAccessibilityViolations(page, {
      include: ['.casestudy-metadata-block'],
    });
  });
});

test.describe('Organizations', () => {
  test.beforeEach(async ({ page }) => {
    await login(page);
  });

  test('an organization shows its header and its address', async ({
    page,
    request,
  }) => {
    await createOrganization(request, {
      id: 'plone-foundation',
      title: 'Plone Foundation',
    });
    await page.goto('/plone-foundation');
    await expect(
      page.getByRole('heading', { level: 1, name: 'Plone Foundation' }),
    ).toBeVisible();
    await expect(page.locator('.organization-view .address-info')).toContainText(
      'Wilmington',
    );
    await expect(page.locator('.organization-view .industry-info')).toBeVisible();
  });
});
