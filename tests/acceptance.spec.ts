import { expect, test } from '@playwright/test'
import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const directory = JSON.parse(
  readFileSync(resolve(root, 'src/data/directory-data.json'), 'utf8'),
) as {
  metadata: {
    metros: { key: string; shop_count: number }[]
    toledo_policy_lock: { approved_links: string[]; badge: string }
  }
  shops: {
    id: string
    metro: string
    name: string
    total_score: number
    website: string | null
    approved_links?: { url: string; label: string }[]
  }[]
}

const METROS = [
  { key: 'greater-toledo', count: 1 },
  { key: 'ann-arbor', count: 13 },
  { key: 'columbus-dublin', count: 11 },
  { key: 'metro-detroit', count: 11 },
] as const

const SPOT_SCORES = [
  { name: "Ambrosia's Automotive", score: 43, metro: 'greater-toledo' },
  { name: 'Stadium Auto Service', score: 49, metro: 'ann-arbor' },
  { name: 'ArborMotion', score: 41, metro: 'ann-arbor' },
  { name: 'Hoover Street Auto Repair', score: 25, metro: 'ann-arbor' },
  { name: 'Blackstone Complete Auto Care', score: 26, metro: 'columbus-dublin' },
  { name: 'First Call Auto Care', score: 26, metro: 'metro-detroit' },
] as const

const PUBLIC_PATHS = [
  '/',
  '/methodology',
  '/metro/greater-toledo',
  '/metro/ann-arbor',
  '/metro/columbus-dublin',
  '/metro/metro-detroit',
] as const

async function expectPublicChrome(page: import('@playwright/test').Page) {
  await expect(page.getByTestId('preview-banner')).toHaveCount(0)
  await expect(page.getByText('Preview — not live')).toHaveCount(0)
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    'content',
    'index, follow',
  )
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    'href',
    /https:\/\/midwestevdiagnostics\.com/,
  )
}

test('dataset has 36 shops in the locked metro counts', () => {
  expect(directory.shops).toHaveLength(36)
  for (const metro of METROS) {
    expect(directory.shops.filter((shop) => shop.metro === metro.key)).toHaveLength(
      metro.count,
    )
  }
})

test('public pages drop the staging banner and allow indexing', async ({ page }) => {
  for (const path of PUBLIC_PATHS) {
    await page.goto(path)
    await expectPublicChrome(page)
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      path === '/'
        ? 'https://midwestevdiagnostics.com/'
        : `https://midwestevdiagnostics.com${path}`,
    )
    await expect(page).toHaveTitle(/Midwest EV Diagnostics/)
  }

  await page.goto('/')
  await expect(page.getByText('Independent directory')).toBeVisible()
  await expect(page.getByText('midwestevdiagnostics.com')).toBeVisible()
  await expect(page.getByText('staging preview')).toHaveCount(0)
  await expect(page.getByText('not purchased')).toHaveCount(0)
  await expect(page.getByText('not indexed')).toHaveCount(0)
})

test('robots.txt allows crawling and points at the sitemap', async ({ request }) => {
  const response = await request.get('/robots.txt')
  expect(response.ok()).toBeTruthy()
  const body = await response.text()
  expect(body).toContain('User-agent: *')
  expect(body).toContain('Allow: /')
  expect(body).not.toContain('Disallow: /')
  expect(body).toContain('Sitemap: https://midwestevdiagnostics.com/sitemap.xml')
})

test('sitemap.xml lists the public directory pages', async ({ request }) => {
  const response = await request.get('/sitemap.xml')
  expect(response.ok()).toBeTruthy()
  const body = await response.text()
  expect(body).toContain('<urlset')
  for (const path of PUBLIC_PATHS) {
    const loc =
      path === '/'
        ? 'https://midwestevdiagnostics.com/'
        : `https://midwestevdiagnostics.com${path}`
    expect(body).toContain(`<loc>${loc}</loc>`)
  }
})

test('all 36 shops render on their metro pages', async ({ page }) => {
  let rendered = 0
  for (const metro of METROS) {
    await page.goto(`/metro/${metro.key}`)
    const cards = page.getByTestId('shop-card')
    await expect(cards).toHaveCount(metro.count)
    rendered += metro.count
  }
  expect(rendered).toBe(36)
})

test('spot-check scores match directory-data.json exactly', async ({ page }) => {
  for (const spot of SPOT_SCORES) {
    const shop = directory.shops.find((item) => item.name === spot.name)
    expect(shop?.total_score).toBe(spot.score)
    await page.goto(`/metro/${spot.metro}`)
    const card = page.locator(`[data-shop-name="${spot.name}"]`)
    await expect(card).toHaveAttribute('data-total-score', String(spot.score))
    await expect(card.getByText(`${spot.score}/100`, { exact: true })).toBeVisible()
  }
})

test('every rendered shop score matches the dataset', async ({ page }) => {
  for (const metro of METROS) {
    await page.goto(`/metro/${metro.key}`)
    const shops = directory.shops.filter((shop) => shop.metro === metro.key)
    for (const shop of shops) {
      const card = page.locator(`[data-shop-id="${shop.id}"]`)
      await expect(card).toHaveAttribute('data-total-score', String(shop.total_score))
    }
  }
})

test('Toledo shows LOCKED_HOUSE at #1, Google Reviews, and no paid CTAs', async ({
  page,
}) => {
  const toledo = directory.shops.find((shop) => shop.metro === 'greater-toledo')
  expect(toledo?.approved_links?.[5]?.label).toBe('Google Reviews')

  await page.goto('/metro/greater-toledo')
  await expect(page.getByTestId('locked-house-badge')).toHaveText('LOCKED_HOUSE')
  await expect(page.getByText('Rank #1 by policy lock').first()).toBeVisible()
  await expect(page.locator('[data-shop-name="Ambrosia\'s Automotive"]')).toHaveAttribute(
    'data-rank',
    '1',
  )
  await expect(page.getByText('43/100', { exact: true })).toBeVisible()

  const approved = page.getByTestId('toledo-approved-links')
  await expect(approved.getByText('Google Reviews', { exact: true })).toBeVisible()
  await expect(approved.getByText('/workspace/')).toHaveCount(0)

  await expect(page.getByTestId('preview-pricing')).toHaveCount(0)
  await expect(page.getByText('Pro Listing Upgrade')).toHaveCount(0)
  await expect(page.getByText('Exclusive Metro #1 Featured Partner')).toHaveCount(0)
  await expect(page.getByText('$49/mo')).toHaveCount(0)
  await expect(page.getByText('$199/mo')).toHaveCount(0)

  const hrefs = await page.locator('a[href^="http"]').evaluateAll((anchors) =>
    anchors.map((anchor) => (anchor as HTMLAnchorElement).href),
  )
  const approvedUrls = new Set(directory.metadata.toledo_policy_lock.approved_links)
  for (const href of hrefs) {
    expect(approvedUrls.has(href)).toBeTruthy()
  }
})

test('pilot metros show preview pricing and never tie Verified Specialist to payment', async ({
  page,
}) => {
  for (const metro of ['ann-arbor', 'columbus-dublin', 'metro-detroit'] as const) {
    await page.goto(`/metro/${metro}`)
    const pricing = page.getByTestId('preview-pricing')
    await expect(pricing).toBeVisible()
    await expect(pricing.getByText('Pro Listing Upgrade')).toBeVisible()
    await expect(pricing.getByText('$49/mo or $490/yr', { exact: true })).toBeVisible()
    await expect(pricing.getByText('Exclusive Metro #1 Featured Partner')).toBeVisible()
    await expect(pricing.getByText('$199/mo', { exact: true })).toBeVisible()
    await expect(pricing.getByText('Preview pricing — no checkout').first()).toBeVisible()
    await expect(
      pricing.getByText("Paid tiers never change a shop's rubric score or score tier."),
    ).toBeVisible()
  }

  await page.goto('/methodology')
  await expect(page.getByRole('heading', { name: 'Verified Specialist' })).toBeVisible()
  await expect(page.getByText('65–84')).toBeVisible()

  const html = await page.content()
  expect(html).not.toMatch(/Verified Specialist[^<]{0,40}\$49/)
  expect(html).not.toMatch(/\$49[^<]{0,40}Verified Specialist/)
})

test('Euro Ace European Auto Repair shows Website: NEEDS VERIFICATION', async ({
  page,
}) => {
  const euroAce = directory.shops.find(
    (shop) => shop.name === 'Euro Ace European Auto Repair',
  )
  expect(euroAce?.website).toBeNull()
  await page.goto('/metro/metro-detroit')
  const card = page.locator('[data-shop-name="Euro Ace European Auto Repair"]')
  await expect(card.getByTestId('website-needs-verification')).toHaveText(
    'Website: NEEDS VERIFICATION',
  )
})

test('zero-point signals show NEEDS VERIFICATION and claim stays non-transactional', async ({
  page,
}) => {
  await page.goto('/metro/ann-arbor')
  const firstCard = page.getByTestId('shop-card').first()
  await firstCard.getByText('Signal-by-signal breakdown').click()
  const zeroSignals = firstCard.locator('[data-points="0"]')
  const zeroCount = await zeroSignals.count()
  expect(zeroCount).toBeGreaterThan(0)
  for (let index = 0; index < zeroCount; index += 1) {
    await expect(
      zeroSignals.nth(index).getByText('NEEDS VERIFICATION', { exact: true }),
    ).toBeVisible()
  }

  await firstCard.getByTestId('claim-preview-button').click()
  await expect(page.getByTestId('claim-preview-modal')).toBeVisible()
  await expect(page.getByTestId('claim-preview-modal')).toContainText(
    'Verification requests',
  )
  await expect(page.getByTestId('claim-preview-modal')).toContainText('opening soon')
  await expect(page.locator('form')).toHaveCount(0)
})

test('no checkout, payment, Stripe, or outbound form submission exists', async ({
  page,
  request,
}) => {
  for (const path of PUBLIC_PATHS) {
    await page.goto(path)
    await expect(page.locator('form')).toHaveCount(0)
    const hrefs = await page.locator('a').evaluateAll((anchors) =>
      anchors.map((anchor) => (anchor as HTMLAnchorElement).getAttribute('href') ?? ''),
    )
    for (const href of hrefs) {
      expect(href.toLowerCase()).not.toMatch(
        /stripe|checkout|paypal|buy\.stripe|pay\.|mailto:|payment/,
      )
    }
  }

  const home = await request.get('/')
  const html = await home.text()
  expect(html.toLowerCase()).not.toContain('js.stripe.com')
  expect(html.toLowerCase()).not.toContain('checkout.stripe.com')
  expect(html).not.toContain('noindex')
})
