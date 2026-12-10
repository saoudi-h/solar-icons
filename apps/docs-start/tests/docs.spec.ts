import { expect, test } from '@playwright/test'

test('a docs page renders its content, its table of contents and its sidebar', async ({ page }) => {
    await page.goto('/docs/v2/packages/react')

    await expect(page.getByRole('heading', { name: 'React', level: 1 })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Import patterns', level: 2 })).toBeVisible()
    await expect(
        page.locator('#nd-toc').getByRole('link', { name: 'Import patterns' })
    ).toBeVisible()
    await expect(page.getByRole('button', { name: 'Copy Markdown' })).toBeVisible()
    await expect(page.locator('#nd-sidebar')).toBeVisible()

    const canonical = await page.locator('link[rel="canonical"]').getAttribute('href')
    expect(canonical).toBe('https://solar-icons.dev/docs/v2/packages/react')
})

test('the v1 documentation keeps its banner and the link to v2', async ({ page }) => {
    await page.goto('/docs/v1/getting-started/installation')

    await expect(page.getByText('You are viewing the v1 documentation')).toBeVisible()
    await expect(page.getByRole('link', { name: 'Explore v2' })).toBeVisible()
})

test('the search dialog finds a page from the static index', async ({ page }) => {
    await page.goto('/docs/v2')

    const search = page.getByRole('combobox', { name: 'Search' })
    // A prerendered button can receive the first click before hydration attaches its handler.
    await expect(async () => {
        if (!(await search.isVisible()))
            await page.getByRole('button', { name: /Search Ctrl K/ }).click()
        await expect(search).toBeVisible({ timeout: 1_000 })
    }).toPass({ timeout: 15_000 })
    await search.fill('React Native')

    const result = page.getByRole('option', { name: /Docs V2 Packages React Native/ }).first()
    await expect(result).toBeVisible()
    await result.click()
    await expect(page).toHaveURL(/\/docs\/v2\/packages\/react-native$/)
})

test('the static files are served with the expected content type', async ({ request }) => {
    const markdown = await request.get('/docs/v2/packages/react.mdx')
    expect(markdown.status()).toBe(200)
    expect(markdown.headers()['content-type']).toContain('text/markdown')
    expect(await markdown.text()).toContain('# React (/docs/v2/packages/react)')

    const llms = await request.get('/llms.txt')
    expect(llms.status()).toBe(200)
    expect(llms.headers()['content-type']).toContain('text/plain')
    expect(await llms.text()).toContain('/docs/v2/packages/react')

    const sitemap = await request.get('/sitemap.xml')
    expect(sitemap.status()).toBe(200)
    expect(sitemap.headers()['content-type']).toContain('application/xml')
    expect(await sitemap.text()).toContain('https://solar-icons.dev/docs/v2/packages/react')

    // The index is split per locale: a reader downloads the language they read,
    // and the aggregated export that held every language is not published.
    const search = await request.get('/search-index/fr.json')
    expect(search.status()).toBe(200)
    expect(search.headers()['content-type']).toContain('application/json')
    expect(await search.text()).toContain('page_id')

    const aggregated = await request.get('/api/search')
    expect(aggregated.status()).toBe(404)

    const rss = await request.get('/blog/rss.xml')
    expect(rss.status()).toBe(200)
    expect(rss.headers()['content-type']).toContain('application/rss+xml')
})

test('the docs index redirects to the v2 documentation', async ({ request }) => {
    const response = await request.get('/docs', { maxRedirects: 0 })

    expect(response.status()).toBe(308)
    expect(response.headers()['location']).toBe('/docs/v2')
})

test('seo metadata distinguishes v1 noindex, icons h1, and blog og:image', async ({ request }) => {
    const v1Html = await (await request.get('/docs/v1')).text()
    expect(v1Html).toContain('name="robots" content="noindex, nofollow"')

    const sitemap = await (await request.get('/sitemap.xml')).text()
    expect(sitemap).not.toContain('/docs/v1')

    const iconsHtml = await (await request.get('/icons')).text()
    expect(iconsHtml).toContain('<h1')

    const postHtml = await (await request.get('/blog/build-consistent-icon-system-react')).text()
    expect(postHtml).toContain('property="og:image"')
    expect(postHtml).toContain('property="og:image:width" content="1200"')
    expect(postHtml).toContain('property="og:image:height" content="630"')
    expect(postHtml).toContain('"@type":"BlogPosting"')
})

test('the project guide serves its custom cover with matching share metadata', async ({
    request,
}) => {
    const path = '/blog/solar-icons-design-to-code'
    const response = await request.get(path)
    expect(response.status()).toBe(200)
    const html = await response.text()
    expect(html).toContain('Solar Icons: from Figma to web and mobile')
    expect(html).toContain('https://solar-icons.dev/blog/solar-icons-design-to-code')
    expect(html).toContain('property="og:image:width" content="1600"')
    expect(html).toContain('property="og:image:height" content="900"')
    expect(html).toContain('"@type":"BlogPosting"')
    expect(html).toContain('/images/blog/solar-icons-design-to-code/cover.png')
    expect(html).toContain('/images/blog/solar-icons-design-to-code/six-styles.png')

    for (const filename of ['cover.png', 'six-styles.png']) {
        const image = await request.get(`/images/blog/solar-icons-design-to-code/${filename}`)
        expect(image.status()).toBe(200)
        expect(image.headers()['content-type']).toContain('image/png')
    }
})

test('the blog lists its articles and opens one', async ({ page }) => {
    await page.goto('/blog')

    await expect(page.getByRole('heading', { name: 'Blog', level: 1 })).toBeVisible()
    await page
        .getByRole('link', { name: /How to Build a Consistent Icon System/ })
        .first()
        .click()

    await expect(
        page.getByRole('heading', { name: /How to Build a Consistent Icon System/ })
    ).toBeVisible()
})

test('the SolidJS docs page puts Solid 2 first and switches synced tabs to Solid 1', async ({
    page,
}) => {
    await page.goto('/docs/v2/packages/solid')

    await expect(page.getByRole('heading', { name: 'SolidJS', level: 1 })).toBeVisible()

    const solid2Tab = page.getByRole('tab', { name: 'Solid 2 (@solar-icons/solid-v2)' }).first()
    const solid1Tab = page.getByRole('tab', { name: 'Solid 1 (@solar-icons/solid)' }).first()

    await expect(solid2Tab).toHaveAttribute('aria-selected', 'true')
    await expect(page.getByRole('tabpanel').first()).toContainText('@solar-icons/solid-v2')

    // A prerendered tab can receive the first click before hydration attaches its handler.
    await expect(async () => {
        await solid1Tab.click()
        await expect(solid1Tab).toHaveAttribute('aria-selected', 'true', { timeout: 1_000 })
    }).toPass({ timeout: 15_000 })
    await expect(page.getByRole('tabpanel').first()).toContainText('@solar-icons/solid')
})
