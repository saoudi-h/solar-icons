import type { Page } from '@playwright/test'
import { expect, test } from '@playwright/test'

interface RecoveryScope extends Window {
    __solarDomRecovery?: { anomalies: unknown[] }
}

const anomalies = (page: Page) =>
    page.evaluate(() => (window as RecoveryScope).__solarDomRecovery?.anomalies.length ?? 0)

const bodyText = (page: Page) => page.evaluate(() => document.body.innerText.trim().length)

/**
 * The wheel is server rendered, so a click can land before the page reacts.
 * Retrying until the label changes proves the page is interactive.
 */
async function changeCategory(page: Page): Promise<void> {
    const category = page.getByRole('button', { name: /Change icon category/ })
    await expect(async () => {
        const before = await category.getAttribute('aria-label')
        await category.click()
        await expect(category).not.toHaveAttribute('aria-label', before ?? '', { timeout: 500 })
    }).toPass()
}

/**
 * Re-key every icon of the wheel. The controls are half circles, so the click is
 * dispatched on the element itself rather than aimed at a coordinate.
 */
async function rekeyWheel(page: Page): Promise<void> {
    const controls = page.locator('[data-hero-rotation-wheel] button')
    for (const index of [1, 0]) {
        const control = controls.nth(index)
        if ((await control.count()) > 0) {
            await control
                .evaluate(element => {
                    if (element instanceof HTMLElement) element.click()
                })
                .catch(() => {})
        }
        await page.waitForTimeout(400)
    }
}

test('the page survives an element re-created outside React', async ({ page }) => {
    const pageErrors: string[] = []
    page.on('pageerror', error => pageErrors.push(error.message))

    await page.goto('/')
    const icons = page.locator('[data-hero-rotation-wheel] svg.solar')
    await expect.poll(() => icons.count()).toBe(34)
    await changeCategory(page)
    const textBefore = await bodyText(page)

    // Page translation wraps text and re-creates elements while React keeps
    // pointing at the originals. Removing a node React owns used to throw inside
    // the commit, which dropped the tree and left the page almost empty.
    await page.evaluate(() => {
        const wheel = document.querySelector('[data-hero-rotation-wheel]')
        // The svg sits in a counter-rotation wrapper inside the icon element
        // React owns; re-create that element, as a translator would.
        const wrapper = wheel?.querySelector('svg.solar')?.parentElement?.parentElement
        if (wrapper?.parentNode) wrapper.parentNode.replaceChild(wrapper.cloneNode(true), wrapper)
    })

    // Re-keying the wheel makes React remove the node it no longer owns.
    await rekeyWheel(page)

    await expect.poll(() => icons.count()).toBeGreaterThanOrEqual(34)
    await expect.poll(() => bodyText(page)).toBeGreaterThan(textBefore * 0.8)
    await expect.poll(() => anomalies(page)).toBeGreaterThan(0)
    expect(pageErrors).toEqual([])
})
