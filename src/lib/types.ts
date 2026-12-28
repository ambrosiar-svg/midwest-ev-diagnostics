export type SignalScore = {
  points: number
  max_points: number
  status: string
  evidence_urls: string[]
  source_type: string
  note: string
}

export type CategoryScore = {
  points: number
  max_points: number
  status: string
  evidence_urls: string[]
  signals: Record<string, SignalScore>
}

export type ApprovedLink = {
  url: string
  label: string
}

export type Shop = {
  id: string
  metro: string
  name: string
  address: string
  city: string
  state: string
  zip: string
  phone: string
  website: string | null
  owner_name: string | null
  owner_name_status: string
  contact_email: string | null
  contact_email_status: string
  locked_rank: number | null
  rubric_scores: Record<string, CategoryScore>
  total_score: number
  tier: string
  verification_status: string
  approved_links?: ApprovedLink[]
  sources: string[]
  notes: string
  last_verified_date: string
}

export type RubricSignal = {
  key: string
  label: string
  points: number
}

export type RubricCategory = {
  key: string
  label: string
  max_points: number
  signals: RubricSignal[]
}

export type ScoreTier = {
  tier: string
  min: number
  max: number
}

export type MonetizationTier = {
  id: string
  name: string
  price_monthly_usd: number
  price_annual_usd: number | null
  cap_per_metro: number | null
  live_checkout: boolean
  available_in_greater_toledo: boolean
  notes: string
}

export type Metro = {
  key: string
  label: string
  scope: string
  shop_count: number
  ranking: string
}

export type ToledoPolicyLock = {
  metro: string
  scope: string
  locked_to: string
  address: string
  shop_id: string
  locked_rank: number
  badge: string
  paid_tiers_offered: boolean
  approved_links: string[]
}

export type DirectoryMetadata = {
  brand_name: string
  domain: {
    name: string
    status: string
    purchased: boolean
    pricing_note: string
  }
  rubric: {
    version: string
    status: string
    total_points: number
    source_file: string
    categories: RubricCategory[]
  }
  score_tiers: ScoreTier[]
  monetization_tiers: MonetizationTier[]
  toledo_policy_lock: ToledoPolicyLock
  metros: Metro[]
  gates: string[]
  generated: {
    by: string
    date: string
    status: string
    shop_count: number
  }
}

export type DirectoryData = {
  bundle_type: string
  metadata: DirectoryMetadata
  shops: Shop[]
}

export type RankedShop = Shop & {
  rank: number
}
