import { test, expect, type Page } from '@playwright/test';

const loginUrl = 'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login';
const validUsername = 'Admin';
const validPassword = 'admin123';

async function submitLogin(page: Page, username = '', password = '') {
  await page.getByPlaceholder('Username').fill(username);
  await page.getByPlaceholder('Password').fill(password);
  await page.getByRole('button', { name: 'Login' }).click();
}

test.describe('OrangeHRM login', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(loginUrl, { waitUntil: 'domcontentloaded' });
    await expect(page.getByPlaceholder('Username')).toBeVisible();
  });

  test('logs in with a valid username and password', async ({ page }) => {
    await submitLogin(page, validUsername, validPassword);

    await expect(page).toHaveURL(/\/dashboard\/index/);
    await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
  });

  test('shows an error for an invalid username', async ({ page }) => {
    await submitLogin(page, 'InvalidUser', validPassword);

    await expect(page.getByText('Invalid credentials', { exact: true })).toBeVisible();
  });

  test('shows an error for an invalid password', async ({ page }) => {
    await submitLogin(page, validUsername, 'invalidPassword');

    await expect(page.getByText('Invalid credentials', { exact: true })).toBeVisible();
  });

  test('requires a username', async ({ page }) => {
    await submitLogin(page, '', validPassword);

    await expect(page.getByText('Required', { exact: true })).toBeVisible();
  });

  test('requires a password', async ({ page }) => {
    await submitLogin(page, validUsername, '');

    await expect(page.getByText('Required', { exact: true })).toBeVisible();
  });
});
