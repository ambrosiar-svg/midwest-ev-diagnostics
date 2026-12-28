import directoryJson from '../data/directory-data.json'
import type {
  DirectoryData,
  Metro,
  RankedShop,
  Shop,
} from './types'

export const directory = directoryJson as DirectoryData

export const CATEGORY_LETTERS = ['A', 'B', 'C', 'D', 'E'] as const

export const PILOT_METRO_KEYS = [
  'ann-arbor',
  'columbus-dublin',
  'metro-detroit',
] as const

export function isPilotMetro(metroKey: string): boolean {
  return (PILOT_METRO_KEYS as readonly string[]).includes(metroKey)
}

export function getMetro(metroKey: string): Metro | undefined {
  return directory.metadata.metros.find((metro) => metro.key === metroKey)
}

export function categoryLetter(index: number): string {
  return CATEGORY_LETTERS[index] ?? String(index + 1)
}

export function formatShopAddress(shop: Shop): string {
  if (shop.address.includes(shop.city) || shop.address.includes(shop.zip)) {
    return shop.address
  }
  return `${shop.address}, ${shop.city}, ${shop.state} ${shop.zip}`
}

export function extractHttpUrl(value: string): string | null {
  const match = value.match(/https?:\/\/[^\s)]+/i)
  if (!match) {
    return null
  }
  return match[0].replace(/[.,;]+$/, '')
}

export function approvedToledoUrls(): Set<string> {
  return new Set(directory.metadata.toledo_policy_lock.approved_links)
}

export function canRenderOutboundLink(shop: Shop, url: string): boolean {
  if (shop.metro !== 'greater-toledo') {
    return true
  }
  return approvedToledoUrls().has(url)
}

function comparePilotShops(a: Shop, b: Shop): number {
  if (b.total_score !== a.total_score) {
    return b.total_score - a.total_score
  }

  for (const category of directory.metadata.rubric.categories) {
    const delta =
      b.rubric_scores[category.key].points - a.rubric_scores[category.key].points
    if (delta !== 0) {
      return delta
    }
  }

  return a.name.localeCompare(b.name)
}

export function rankedShopsForMetro(metroKey: string): RankedShop[] {
  const shops = directory.shops.filter((shop) => shop.metro === metroKey)

  if (metroKey === 'greater-toledo') {
    return shops.map((shop) => ({
      ...shop,
      rank: shop.locked_rank ?? directory.metadata.toledo_policy_lock.locked_rank,
    }))
  }

  return [...shops].sort(comparePilotShops).map((shop, index) => ({
    ...shop,
    rank: index + 1,
  }))
}

export function topShopForMetro(metroKey: string): RankedShop | undefined {
  return rankedShopsForMetro(metroKey)[0]
}

export function shopsByMetroCounts(): Record<string, number> {
  return directory.metadata.metros.reduce<Record<string, number>>(
    (counts, metro) => {
      counts[metro.key] = directory.shops.filter(
        (shop) => shop.metro === metro.key,
      ).length
      return counts
    },
    {},
  )
}
