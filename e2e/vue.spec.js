import { test, expect } from '@playwright/test';

// See here how to get started:
// https://playwright.dev/docs/intro
test('visits the app root url', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('h1')).toHaveText('Task Manager');
  await expect(page.locator('p')).toHaveText('Welcome to the Task Manager API!');
  // https://playwright.dev/docs/input
})



// ==================== (AVEC TESTID) ======================
test('add a task to the list', async ({ page, browserName }) => {
    await page.goto('/');

    const taskDescription = `Test Playwright ${browserName}`;
    await page.locator("#task-description").fill(taskDescription);
    await page.locator("#task-add-btn").click();
    await expect(page.locator('table')).toContainText(taskDescription);
})

test('change task status', async ({ page, browserName }) => {
    await page.goto('/');

    // Trouver l'ID depuis le navigateur
    const taskId = await page.locator('tr')
        .filter({ hasText: `Test Playwright ${browserName}` })
        .locator('td')
        .first()
        .textContent()

    // Vérifier que le status est "En cours"
    await expect(page.getByTestId(`completed-${taskId}`)).toHaveText('En cours');

    // Click sur bouton Terminer
    await page.getByTestId(`complete-btn-${taskId}`).click()

    // Vérifier que le status est maintenant "Terminée"
    await expect(page.getByTestId(`completed-${taskId}`)).toHaveText('Terminée');
})

test('delete task', async ({ page, browserName }) => {
    await page.goto('/');

    // Trouver l'ID depuis le navigateur
    const taskId = await page.locator('tr')
        .filter({ hasText: `Test Playwright ${browserName}` })
        .locator('td')
        .first()
        .textContent()

    // Click sur bouton Terminer
    await page.getByTestId(`delete-btn-${taskId}`).click()

    // Vérifier que la tache n'existe plus
    await expect(page.getByTestId(`completed-${taskId}`)).toBeHidden()
})



// ==================== (SANS TESTID) ======================
test('add a task to the list (no testid)', async ({ page, browserName }) => {
    await page.goto('/');

    const taskDescription = `Test Playwright ${browserName} (no ID)`;
    await page.locator("#task-description").fill(taskDescription);
    await page.locator("#task-add-btn").click();
    await expect(page.locator('table')).toContainText(taskDescription);
})

test('change task status (no testid)', async ({ page, browserName }) => {
    await page.goto('/');

    // Trouver la ligne de la tâche
    const row = page.locator('tr').filter({ hasText: `Test Playwright ${browserName} (no ID)`})

    // Vérifier l'état initial
    await expect(row).toContainText('En cours')

    // Cliquer sur "Terminer" dans cette ligne
    await row.getByRole('button', { name: 'Terminer' }).click()

    // Vérifier que le statut a changé
    await expect(row).toContainText('Terminée')
})

test('delete task (no testid)', async ({ page, browserName }) => {
    await page.goto('/');

    // Trouver la ligne de la tâche
    const row = page.locator('tr').filter({ hasText: `Test Playwright ${browserName} (no ID)`})

    // Vérifier l'état actuel (Terminée)
    await expect(row).toContainText('Terminée')

    // Cliquer sur "Supprimer" dans cette ligne
    await row.getByRole('button', { name: 'Supprimer' }).click()

    // Vérifier que la ligne n'existe plus
    await expect(row).toBeHidden()
})
