import { expect, test, type Page } from '@playwright/test'

import { languages } from '../src/lib/i18n'

test('the default locale prefix redirects to the unprefixed address, once', async ({ request }) => {
    for (const [from, to] of [
        ['/en', '/'],
        ['/en/icons', '/icons'],
        ['/en/blog', '/blog'],
        ['/en/blog/build-consistent-icon-system-react', '/blog/build-consistent-icon-system-react'],
    ] as const) {
        const response = await request.get(from, { maxRedirects: 5 })
        expect(response.status(), from).toBe(200)
        expect(new URL(response.url()).pathname, from).toBe(to)
    }
})

test('the header language menu keeps the current page and explorer query', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 844 })
    await page.goto('/icons?search=heart')

    const trigger = page.getByRole('button', { name: /Change language/ })
    await expect(async () => {
        await trigger.click()
        await expect(page.getByRole('link', { name: 'Français', exact: true })).toBeVisible({
            timeout: 1_000,
        })
    }).toPass()

    await page.getByRole('link', { name: 'Français', exact: true }).click()
    await expect(page).toHaveURL(/\/fr\/icons\?search=heart$/)
    await expect(page.locator('html')).toHaveAttribute('lang', 'fr')
    const localizedTrigger = page.getByRole('button', { name: /Changer de langue/ })
    await expect(localizedTrigger.locator('svg.iconify--circle-flags')).toBeVisible()
    await expect(localizedTrigger).toHaveText('')
    await expect(page.getByRole('button', { name: 'Ouvrir le menu' })).toBeInViewport({ ratio: 1 })

    const activeLanguage = page.getByRole('link', { name: 'Français', exact: true })
    await expect(async () => {
        await localizedTrigger.click()
        await expect(activeLanguage).toBeVisible({ timeout: 1_000 })
    }).toPass()
    await expect(activeLanguage).toHaveAttribute('aria-current', 'page')
    await expect(activeLanguage).toHaveText('Français')
    await expect(activeLanguage).toHaveCSS('font-weight', '600')

    const flagMasks = await page
        .locator('svg.iconify--circle-flags mask')
        .evaluateAll(masks => masks.map(mask => mask.id))
    expect(flagMasks).toHaveLength(languages.length + 1)
    expect(new Set(flagMasks).size).toBe(flagMasks.length)

    // The documentation keeps its own layout: no site header above it, and the
    // menu sits in the sidebar footer, next to GitHub and the theme switch.
    await page.setViewportSize({ width: 1280, height: 900 })
    await page.goto('/fr/docs/v2/packages/react#import-patterns')
    await expect(page.locator('[data-site-header]')).toHaveCount(0)
    await expect(page.getByRole('button', { name: /Changer de langue/ })).toHaveCount(1)
    await page.getByRole('button', { name: /Changer de langue/ }).click()
    await expect(page.getByRole('link', { name: 'English', exact: true })).toHaveAttribute(
        'href',
        '/docs/v2/packages/react#import-patterns'
    )
    await page.keyboard.press('Escape')
    await expect(page.getByRole('link', { name: 'English', exact: true })).toBeHidden()
})

test('the language menu fits the viewport and scrolls to every language', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('/')
    const menu = page.locator('[data-slot="popover-content"]')
    const openMenu = async (trigger: ReturnType<typeof page.getByRole>) => {
        // Triggers stay inert until hydration, like the click above.
        await expect(async () => {
            await trigger.click()
            await expect(menu).toBeVisible({ timeout: 1_000 })
        }).toPass()
    }
    await openMenu(page.getByRole('button', { name: /Change language/ }))

    // 21 locales at min-h-12 overflow an 844px viewport: the menu must cap
    // its height to the available space and scroll internally instead of
    // extending past the bottom of the screen.
    const box = await menu.boundingBox()
    expect(box).not.toBeNull()
    expect(box!.y).toBeGreaterThanOrEqual(0)
    expect(box!.y + box!.height).toBeLessThanOrEqual(844)

    const scroll = await menu.evaluate(el => ({
        scrollHeight: el.scrollHeight,
        clientHeight: el.clientHeight,
    }))
    expect(scroll.scrollHeight).toBeGreaterThan(scroll.clientHeight)

    const last = menu.locator('a[hreflang="ur"]')
    await last.focus()
    await expect(last).toBeVisible()
    const lastBox = await last.boundingBox()
    const menuBox = await menu.boundingBox()
    expect(lastBox!.y).toBeGreaterThanOrEqual(menuBox!.y)
    expect(lastBox!.y + lastBox!.height).toBeLessThanOrEqual(menuBox!.y + menuBox!.height + 1)

    await page.keyboard.press('Escape')
    await expect(menu).toBeHidden()
})

test('the docs sidebar language menu fits the viewport and scrolls', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('/docs/v2')
    const menu = page.locator('[data-slot="popover-content"]')
    const trigger = page.getByRole('button', { name: /Change language/ }).first()

    // On mobile the menu lives in the sidebar drawer.
    await expect(async () => {
        await page.getByRole('button', { name: 'Open Sidebar' }).click()
        await expect(trigger).toBeVisible({ timeout: 1_000 })
    }).toPass()
    await expect(async () => {
        await trigger.click()
        await expect(menu).toBeVisible({ timeout: 1_000 })
    }).toPass()

    const box = await menu.boundingBox()
    expect(box).not.toBeNull()
    expect(box!.y).toBeGreaterThanOrEqual(0)
    expect(box!.y + box!.height).toBeLessThanOrEqual(844)
    const scroll = await menu.evaluate(el => ({
        scrollHeight: el.scrollHeight,
        clientHeight: el.clientHeight,
    }))
    expect(scroll.scrollHeight).toBeGreaterThan(scroll.clientHeight)
})

test('the French site prerenders its pages and searches French documentation', async ({
    page,
    request,
}) => {
    for (const [path, title] of [
        ['/fr', 'Solar Icons'],
        ['/fr/blog', 'Blog'],
        ['/fr/blog/build-consistent-icon-system-react', 'Construire un système'],
        ['/fr/docs/v2/packages/react', 'React'],
    ] as const) {
        const response = await request.get(path)
        expect(response.status(), path).toBe(200)
        const html = await response.text()
        expect(html).toContain('<html lang="fr"')
        expect(html).toMatch(new RegExp(`<h1[^>]*>[^<]*${title}`))
        expect(html).not.toContain('[EN]')
        expect(html).not.toContain('traduction automatique')
    }

    const markdown = await request.get('/fr/docs/v2/packages/react.mdx')
    expect(markdown.headers()['content-type']).toContain('text/markdown')
    expect(await markdown.text()).toContain('/fr/docs/v2/packages/react')

    await page.goto('/fr/docs/v2')
    await expect(page.getByRole('link', { name: /Composants Blazor avec/ })).toHaveAttribute(
        'href',
        '/fr/docs/v2/packages/blazor'
    )
    const search = page.getByRole('combobox', { name: 'Rechercher' })
    await expect(async () => {
        if (!(await search.isVisible())) {
            await page
                .getByRole('button', { name: /Rechercher/ })
                .first()
                .click()
        }
        await expect(search).toBeVisible({ timeout: 1_000 })
    }).toPass()

    await search.fill('accessibilité')
    const result = page.getByRole('option', { name: /Accessibilité/ }).first()
    await expect(result).toBeVisible()
    await result.click()
    await expect(page).toHaveURL(/\/fr\/docs\/v2\/advanced\/accessibility(?:#.*)?$/)
})

test('the Spanish site prerenders its pages and searches Spanish documentation', async ({
    page,
    request,
}) => {
    for (const [path, title] of [
        ['/es', 'Solar Icons'],
        ['/es/blog', 'Blog'],
        ['/es/blog/build-consistent-icon-system-react', 'Cómo construir'],
        ['/es/docs/v2/packages/react', 'React'],
    ] as const) {
        const response = await request.get(path)
        expect(response.status(), path).toBe(200)
        const html = await response.text()
        expect(html).toContain('<html lang="es"')
        expect(html).toMatch(new RegExp(`<h1[^>]*>[^<]*${title}`))
        expect(html).not.toContain('[EN]')
    }

    const sitemap = await request.get('/sitemap.xml')
    const sitemapText = await sitemap.text()
    expect(sitemapText).toContain('https://solar-icons.dev/es/icons')
    expect(sitemapText).toContain(
        'https://solar-icons.dev/es/blog/build-consistent-icon-system-react'
    )
    expect(sitemapText).toContain('https://solar-icons.dev/es/docs/v2/packages/react')

    await page.goto('/es/docs/v2')
    const search = page.getByRole('combobox', { name: 'Buscar' })
    await expect(async () => {
        if (!(await search.isVisible())) {
            await page
                .getByRole('button', { name: /Buscar/ })
                .first()
                .click()
        }
        await expect(search).toBeVisible({ timeout: 1_000 })
    }).toPass()

    await search.fill('accesibilidad')
    const result = page.getByRole('option', { name: /Accesibilidad/ }).first()
    await expect(result).toBeVisible()
    await result.click()
    await expect(page).toHaveURL(/\/es\/docs\/v2\/advanced\/accessibility(?:#.*)?$/)
})

test('the pt-BR, Italian, Indonesian, German, Dutch and Polish sites prerender and are in the sitemap', async ({
    request,
}) => {
    const cases = [
        ['pt-br', 'Como criar'],
        ['pt-pt', 'Como criar um sistema'],
        ['it', 'Come costruire'],
        ['id', 'Cara Membangun'],
        ['de', 'Ein konsistentes Icon-System'],
        ['nl', 'Zo bouw je'],
        ['pl', 'Jak zbudować'],
        ['ja', 'Solar Icons で React', 'ブログ'],
        ['zh', '如何用 Solar Icons', '博客'],
        ['zh-tw', '如何用 Solar Icons 讓 React 介面中的圖示風格一致', '部落格'],
        ['ar', 'كيفية بناء نظام أيقونات', 'المدونة'],
    ] as const
    const sitemap = await (await request.get('/sitemap.xml')).text()

    for (const [locale, blogTitle, blogIndexTitle = 'Blog'] of cases) {
        for (const [path, title] of [
            [`/${locale}`, 'Solar Icons'],
            [`/${locale}/blog`, blogIndexTitle],
            [`/${locale}/blog/build-consistent-icon-system-react`, blogTitle],
            [`/${locale}/docs/v2/packages/react`, 'React'],
        ] as const) {
            const response = await request.get(path)
            expect(response.status(), path).toBe(200)
            const html = await response.text()
            expect(html).toContain(`<html lang="${locale}"`)
            expect(html).toContain(`dir="${locale === 'ar' ? 'rtl' : 'ltr'}"`)
            expect(html).toMatch(new RegExp(`<h1[^>]*>[^<]*${title}`))
            expect(html).not.toContain('[EN]')
            expect(sitemap).toContain(`https://solar-icons.dev${path}`)
        }
    }
})

test('the Brazilian Portuguese documentation searches in Portuguese', async ({ page }) => {
    await page.goto('/pt-br/docs/v2')
    const search = page.getByRole('combobox', { name: 'Buscar' })
    await expect(async () => {
        if (!(await search.isVisible())) {
            await page
                .getByRole('button', { name: /Buscar/ })
                .first()
                .click()
        }
        await expect(search).toBeVisible({ timeout: 1_000 })
    }).toPass()

    await search.fill('acessibilidade')
    const result = page.getByRole('option', { name: /Acessibilidade/ }).first()
    await expect(result).toBeVisible()
    await result.click()
    await expect(page).toHaveURL(/\/pt-br\/docs\/v2\/advanced\/accessibility(?:#.*)?$/)
})

test('the German documentation searches in German', async ({ page }) => {
    await page.goto('/de/docs/v2')
    const search = page.getByRole('combobox', { name: 'Suchen' })
    await expect(async () => {
        if (!(await search.isVisible())) {
            await page
                .getByRole('button', { name: /Suchen/ })
                .first()
                .click()
        }
        await expect(search).toBeVisible({ timeout: 1_000 })
    }).toPass()

    await search.fill('Barrierefreiheit')
    const result = page.getByRole('option', { name: /Barrierefreiheit/ }).first()
    await expect(result).toBeVisible()
    await result.click()
    await expect(page).toHaveURL(/\/de\/docs\/v2\/advanced\/accessibility(?:#.*)?$/)
})

test('the Japanese documentation searches in Japanese', async ({ page }) => {
    await page.goto('/ja/docs/v2')
    const search = page.getByRole('combobox', { name: '検索' })
    await expect(async () => {
        if (!(await search.isVisible())) {
            await page.getByRole('button', { name: /検索/ }).first().click()
        }
        await expect(search).toBeVisible({ timeout: 1_000 })
    }).toPass()

    await search.fill('アクセシビリティ')
    const result = page.getByRole('option', { name: /アクセシビリティ/ }).first()
    await expect(result).toBeVisible()
    await result.click()
    await expect(page).toHaveURL(/\/ja\/docs\/v2\/advanced\/accessibility(?:#.*)?$/)
})

test('the Chinese documentation searches in Chinese', async ({ page }) => {
    await page.goto('/zh/docs/v2')
    const search = page.getByRole('combobox', { name: '搜索' })
    await expect(async () => {
        if (!(await search.isVisible())) {
            await page.getByRole('button', { name: /搜索/ }).first().click()
        }
        await expect(search).toBeVisible({ timeout: 1_000 })
    }).toPass()

    await search.fill('无障碍')
    const result = page.getByRole('option', { name: /无障碍/ }).first()
    await expect(result).toBeVisible()
    await result.click()
    await expect(page).toHaveURL(/\/zh\/docs\/v2\/advanced\/accessibility(?:#.*)?$/)
})

test('the root sends a French browser to /fr and keeps an English one on /', async ({
    browser,
}) => {
    const french = await browser.newContext({ locale: 'fr-FR' })
    const frenchPage = await french.newPage()
    await frenchPage.goto('/')
    await expect(frenchPage).toHaveURL(/\/fr\/?$/)
    await expect(frenchPage.locator('html')).toHaveAttribute('lang', 'fr')
    await french.close()

    const english = await browser.newContext({ locale: 'en-US' })
    const englishPage = await english.newPage()
    await englishPage.goto('/')
    await expect(englishPage).toHaveURL(/\/$/)
    await english.close()
})

test('the root sends Hong Kong and Macau browsers to Traditional Chinese', async ({ browser }) => {
    for (const locale of ['zh-HK', 'zh-MO']) {
        const context = await browser.newContext({ locale })
        const page = await context.newPage()
        await page.goto('/')
        await expect(page).toHaveURL(/\/zh-tw\/?$/)
        await expect(page.locator('html')).toHaveAttribute('lang', 'zh-tw')
        await context.close()
    }
})

test('switching language goes through the router and is remembered on the root', async ({
    page,
}) => {
    await page.goto('/')
    await page.evaluate(() => {
        ;(window as unknown as { __noReloadMarker: string }).__noReloadMarker = 'still-here'
    })

    const trigger = page.getByRole('button', { name: /Change language/ })
    await expect(async () => {
        await trigger.click()
        await expect(page.getByRole('link', { name: 'Français', exact: true })).toBeVisible({
            timeout: 1_000,
        })
    }).toPass()
    await page.getByRole('link', { name: 'Français', exact: true }).click()

    await expect(page).toHaveURL(/\/fr\/?$/)
    await expect(page.locator('html')).toHaveAttribute('lang', 'fr')
    // A document reload would drop the marker; the router keeps it.
    const marker = await page.evaluate(
        () => (window as unknown as { __noReloadMarker?: string }).__noReloadMarker
    )
    expect(marker).toBe('still-here')
    const cookie = await page.evaluate(() => document.cookie)
    expect(cookie).toContain('si-lang=fr')

    // The remembered choice wins over the browser language on the next root visit.
    await page.goto('/')
    await expect(page).toHaveURL(/\/fr\/?$/)
})

// A native `scrollTo` is overridden by Lenis before it settles, so the
// reading position is reached with real wheel steps, like a reader would.
// Lenis only owns the scroll once the page has hydrated, which it signals
// with its class on `<html>`; wheeling earlier scrolls natively and the
// hydration resets the position to the top.
async function wheelTo(page: Page, target = 750) {
    await expect
        .poll(() => page.evaluate(() => document.documentElement.classList.contains('lenis')))
        .toBe(true)
    await page.mouse.move(640, 450)
    for (let i = 0; i < 40; i++) {
        if ((await page.evaluate(() => window.scrollY)) >= target) break
        await page.mouse.wheel(0, 150)
        await page.waitForTimeout(60)
    }
    await page.waitForTimeout(900)
}

test('switching language on the home page keeps the reading position', async ({ page }) => {
    await page.goto('/')
    await expect(page.getByRole('button', { name: /Change language/ })).toBeVisible()
    await wheelTo(page)
    const before = await page.evaluate(() => window.scrollY)
    expect(before).toBeGreaterThanOrEqual(700)

    const trigger = page.getByRole('button', { name: /Change language/ })
    await expect(async () => {
        await trigger.click()
        await expect(page.getByRole('link', { name: 'Français', exact: true })).toBeVisible({
            timeout: 1_000,
        })
    }).toPass()
    await page.getByRole('link', { name: 'Français', exact: true }).click()

    await expect(page).toHaveURL(/\/fr\/?$/)
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThanOrEqual(700)
})

test('switching language on a docs page keeps position and layout', async ({ page }) => {
    await page.goto('/docs/v2/packages/react')
    await expect(page.getByRole('button', { name: /Change language/ }).first()).toBeVisible()
    await page.evaluate(() => {
        ;(window as unknown as { __noReloadMarker: string }).__noReloadMarker = 'still-here'
        ;(window as unknown as { __sidebar: Element | null }).__sidebar =
            document.querySelector('aside')
    })
    await wheelTo(page)
    expect(await page.evaluate(() => window.scrollY)).toBeGreaterThanOrEqual(700)

    const trigger = page.getByRole('button', { name: /Change language/ }).first()
    await expect(async () => {
        await trigger.click()
        await expect(page.getByRole('link', { name: 'Français', exact: true })).toBeVisible({
            timeout: 1_000,
        })
    }).toPass()
    await page.getByRole('link', { name: 'Français', exact: true }).click()

    await expect(page).toHaveURL(/\/fr\/docs\/v2\/packages\/react$/)
    const marker = await page.evaluate(
        () => (window as unknown as { __noReloadMarker?: string }).__noReloadMarker
    )
    expect(marker).toBe('still-here')
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThanOrEqual(700)

    // Between two prefixed locales the docs layout route does not change, so
    // its sidebar stays mounted: only the article and the texts swap.
    await page.evaluate(() => {
        ;(window as unknown as { __sidebar: Element | null }).__sidebar =
            document.querySelector('aside')
    })
    const frTrigger = page.getByRole('button', { name: /Changer de langue/ })
    await expect(async () => {
        await frTrigger.click()
        await expect(page.getByRole('link', { name: 'Deutsch', exact: true })).toBeVisible({
            timeout: 1_000,
        })
    }).toPass()
    await page.getByRole('link', { name: 'Deutsch', exact: true }).click()

    await expect(page).toHaveURL(/\/de\/docs\/v2\/packages\/react$/)
    const sidebarKept = await page.evaluate(
        () => (window as unknown as { __sidebar: Element | null }).__sidebar?.isConnected === true
    )
    expect(sidebarKept).toBe(true)
})

test('a language switch superseded by another navigation does not navigate back', async ({
    page,
}) => {
    // Slow the French copy chunks (production assets and dev modules) so the
    // switch handlers stay in their preload window while the test navigates
    // elsewhere; a stale handler must not yank the reader back afterwards.
    await page.route(/\/fr(-[A-Za-z0-9_-]+\.js|\.ts)(\?|$)/, async route => {
        await new Promise(resolve => setTimeout(resolve, 1_500))
        await route.continue()
    })
    await page.goto('/')

    const trigger = page.getByRole('button', { name: /Change language/ })
    await expect(async () => {
        await trigger.click()
        await expect(page.getByRole('link', { name: 'Français', exact: true })).toBeVisible({
            timeout: 1_000,
        })
    }).toPass()
    await page.getByRole('link', { name: 'Français', exact: true }).click()

    await page.locator('[data-site-header] a[href="/blog"]').click()
    await expect(page).toHaveURL(/\/blog\/?$/)
    // Let the delayed preloads finish: the superseded switch must stay silent.
    await page.waitForTimeout(2_500)
    await expect(page).toHaveURL(/\/blog\/?$/)
})

test('a language switch superseded by a round trip home does not navigate back', async ({
    page,
}) => {
    await page.route(/\/fr(-[A-Za-z0-9_-]+\.js|\.ts)(\?|$)/, async route => {
        await new Promise(resolve => setTimeout(resolve, 1_500))
        await route.continue()
    })
    await page.goto('/')

    const trigger = page.getByRole('button', { name: /Change language/ })
    await expect(async () => {
        await trigger.click()
        await expect(page.getByRole('link', { name: 'Français', exact: true })).toBeVisible({
            timeout: 1_000,
        })
    }).toPass()
    await page.getByRole('link', { name: 'Français', exact: true }).click()

    // Leave and come back to the origin page while the switch preloads: the
    // intervening location must cancel it even though the URL matches again.
    await page.locator('[data-site-header] a[href="/blog"]').click()
    await expect(page).toHaveURL(/\/blog\/?$/)
    await page.locator('[data-site-header] a[href="/"]').first().click()
    await expect(page).toHaveURL(/\/$/)
    await page.waitForTimeout(2_500)
    await expect(page).toHaveURL(/\/$/)
})
