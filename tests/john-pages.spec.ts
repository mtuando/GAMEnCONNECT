import { test, expect } from './auth-utils';

test.slow();

test('john can access the main GAMEnCONNECT pages', async ({ getUserPage }) => {
  const johnPage = await getUserPage('john@foo.com', 'changeme');

  await johnPage.goto('/');

  await expect(
    johnPage.getByRole('link', { name: /GAMEnCONNECT/i }),
  ).toBeVisible({ timeout: 10000 });

  await expect(johnPage.locator('#main-navbar-nav').getByRole('link', { name: 'Game Library' })).toBeVisible();                                                                                                               
  await expect(johnPage.locator('#main-navbar-nav').getByRole('link', { name: 'Community' })).toBeVisible();                                                                                                                  
  await expect(johnPage.locator('#main-navbar-nav').getByRole('link', { name: 'About' })).toBeVisible();                                                                                                                      
  await expect(johnPage.locator('#main-navbar-nav').getByRole('link', { name: 'Find Players' })).toBeVisible();                                                                                                               
  await expect(johnPage.locator('#main-navbar-nav').getByRole('link', { name: 'Reviews' })).toBeVisible();                                                                                                                    
  await expect(johnPage.locator('#main-navbar-nav').getByRole('link', { name: 'Events' })).toBeVisible();                                                                                                                     
  await expect(johnPage.locator('#main-navbar-nav').getByRole('link', { name: 'Report Player' })).toBeVisible();    

  await expect(johnPage.locator('#login-dropdown')).toBeVisible();

  await expect(johnPage.locator('h1').filter({ hasText: /Welcome to/ })).toBeVisible();
  await expect(johnPage.locator('.game-image').first()).toBeVisible();

  await johnPage.goto('/gamelibrary');
  await expect(johnPage.getByRole('heading', { name: 'Game Library' })).toBeVisible();

  await johnPage.goto('/community', { waitUntil: 'domcontentloaded' });

  await expect(
    johnPage.getByRole('heading', { name: 'Community' })
  ).toBeVisible({ timeout: 10000 });

  await johnPage.goto('/findplayers');
  await expect(johnPage.getByRole('heading', { name: 'Find Players' })).toBeVisible();

  await johnPage.goto('/events');
  await expect(johnPage.locator('h1, h2').first()).toBeVisible({ timeout: 10000 });

  await johnPage.goto('/reviews');
  await expect(johnPage.getByRole('heading', { name: 'Reviews' })).toBeVisible();
});

test('library page - add and remove favorites', async ({ getUserPage }) => {
  const johnPage = await getUserPage('john@foo.com', 'changeme');

  await johnPage.goto('/gamelibrary');

  const addButton = johnPage.getByRole('button', { name: 'Add to Favorites' }).first();

  const gameCard = addButton.locator('xpath=ancestor::*[contains(@class, "card")]');
  const gameTitle = await gameCard.locator('.card-title').innerText();

  await addButton.click();

  await johnPage.getByRole('link', { name: 'View Favorites' }).click();

  await expect(
    johnPage.getByText(gameTitle, { exact: true }).first(),
  ).toBeVisible();

  const favoriteCard = johnPage
    .getByText(gameTitle, { exact: true })
    .first()
    .locator('xpath=ancestor::*[contains(@class, "card")]');

  await favoriteCard
    .getByRole('button', { name: 'Remove from Favorites' })
    .first()
    .click();
});

test('find players page', async ({ getUserPage }) => {
  const johnPage = await getUserPage('john@foo.com', 'changeme');

  await johnPage.goto('/findplayers');

  await expect(
    johnPage.getByRole('heading', { name: 'Find Players' }),
  ).toBeVisible();

  const connectButton = johnPage.locator('.custom-link-button').first();

  if (await connectButton.isVisible().catch(() => false)) {
    await connectButton.click();

    await expect(
      johnPage.locator('.modal-title').filter({ hasText: 'Send Request' }),
    ).toBeVisible();

    const requestBtn = johnPage
      .getByRole('button', { name: 'Request', exact: true })
      .first();

    await expect(requestBtn).toBeVisible();

    await johnPage.getByRole('button', { name: 'Cancel' }).first().click();
  }
});

test('community page', async ({ getUserPage }) => {
  const johnPage = await getUserPage('john@foo.com', 'changeme');

  await johnPage.goto('/community');

  await expect(
    johnPage.getByRole('heading', { name: 'Community' }),
  ).toBeVisible();
});

test('reviews page', async ({ getUserPage }) => {
  const johnPage = await getUserPage('john@foo.com', 'changeme');

  await johnPage.goto('/reviews');

  await expect(
    johnPage.getByRole('heading', { name: 'Reviews' }),
  ).toBeVisible();

  await expect(johnPage.getByRole('button', { name: 'Leave a Review' })).toBeVisible();
});

test('report player page', async ({ getUserPage }) => {
  const johnPage = await getUserPage('john@foo.com', 'changeme');

  await johnPage.goto('/report');

  await expect(
    johnPage.getByRole('heading', { name: 'Report a Player' }),
  ).toBeVisible();
});

test('profile page', async ({ getUserPage }) => {
  const johnPage = await getUserPage('john@foo.com', 'changeme');

  await johnPage.goto('/profile');

  await expect(
    johnPage.getByRole('heading', { name: 'Your Profile' }),
  ).toBeVisible();
});

test('events page', async ({ getUserPage }) => {
  const johnPage = await getUserPage('john@foo.com', 'changeme');

  await johnPage.goto('/events');

  const heading = johnPage.locator('h1, h2').first();
  await expect(heading).toBeVisible({ timeout: 10000 });
});

test('change password', async ({ getUserPage }) => {
  const johnPage = await getUserPage('john@foo.com', 'changeme');

  await johnPage.goto('/auth/change-password');

  await expect(
    johnPage.getByRole('heading', { name: 'Change Password' }),
  ).toBeVisible();

  const newPasswordInput = johnPage.locator('input[name="password"]');
  const confirmPasswordInput = johnPage.locator('input[name="confirmPassword"]');

  await newPasswordInput.fill('newpassword123');
  await confirmPasswordInput.fill('newpassword123');

  const changeButton = johnPage.getByRole('button', { name: 'Change' });
  await changeButton.click();

  await expect(johnPage.locator('.swal-modal')).toBeVisible({ timeout: 5000 });
  await expect(johnPage.locator('.swal-modal .swal-text')).toHaveText('Password changed successfully', { timeout: 5000 });
});