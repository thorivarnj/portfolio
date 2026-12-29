import { expect, test } from '@playwright/test'

test('index page has expected h1', async ({ page }) => {
	await page.goto('/')
	await expect(page).toHaveTitle('nirisen.no | homepage')
	await expect(
		page.getByRole('heading', { level: 1, name: "Hi! I'm Thor, Oslo based web developer" })
	).toBeVisible()
})

test('projects page lists projects and links to a project page', async ({ page }) => {
	await page.goto('/projects')
	await expect(page).toHaveTitle('nirisen.no | projects')
	await expect(page.getByRole('heading', { level: 1, name: 'Projects' })).toBeVisible()

	const cards = page.locator('article')
	await expect(cards.first()).toBeVisible()

	await cards.first().getByRole('link', { name: 'Explore Project' }).click()
	await expect(page).toHaveURL(/\/projects\/.+/)
	await expect(page).toHaveTitle(/^nirisen\.no \| .+/)
})

test('contact page renders', async ({ page }) => {
	await page.goto('/contact')
	await expect(page.getByRole('heading', { name: "Don't hesitate to contact me!" })).toBeVisible()
})
