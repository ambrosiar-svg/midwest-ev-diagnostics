import { Link, useParams } from 'react-router-dom'
import { PricingPreview } from '../components/PricingPreview'
import { ShopCard } from '../components/ShopCard'
import {
  directory,
  getMetro,
  isPilotMetro,
  rankedShopsForMetro,
} from '../lib/directory'

export function MetroPage() {
  const { metroKey = '' } = useParams()
  const metro = getMetro(metroKey)

  if (!metro) {
    return (
      <div className="rounded-2xl border border-line bg-white p-6">
        <h1 className="text-2xl font-semibold">Metro not in this directory</h1>
        <p className="mt-2 text-sm text-muted">
          This directory covers Greater Toledo and the three locked pilot metros
          only.
        </p>
        <Link to="/" className="mt-4 inline-block text-sm font-semibold text-teal">
          Back to directory
        </Link>
      </div>
    )
  }

  const shops = rankedShopsForMetro(metro.key)
  const isToledo = metro.key === 'greater-toledo'
  const lock = directory.metadata.toledo_policy_lock

  return (
    <div data-testid={`metro-page-${metro.key}`}>
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal">
        {isToledo ? 'Locked house territory' : 'Pilot metro'}
      </p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight text-ink">
        {metro.label}
      </h1>
      <p className="mt-2 max-w-3xl text-sm leading-6 text-muted">{metro.scope}</p>
      <p className="mt-1 text-sm text-muted">{metro.ranking}</p>

      {isToledo ? (
        <section
          data-testid="toledo-lock-panel"
          className="mt-6 rounded-2xl border border-amber-300 bg-amber-soft/60 p-5"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-lock">
            {lock.badge}
          </p>
          <h2 className="mt-2 text-xl font-semibold text-ink">
            Rank #1 by policy lock
          </h2>
          <p className="mt-2 text-sm leading-6 text-ink">
            {lock.scope} is permanently locked #1 to {lock.locked_to},{' '}
            {lock.address}. The #1 rank is a policy lock. The honest rubric score
            is shown underneath. Greater Toledo is excluded from all paid tiers.
          </p>
        </section>
      ) : null}

      <p className="mt-6 text-sm font-medium text-ink">
        {shops.length} vetted {shops.length === 1 ? 'shop' : 'shops'}
      </p>

      <div className="mt-4 space-y-5">
        {shops.map((shop) => (
          <ShopCard key={shop.id} shop={shop} />
        ))}
      </div>

      {isPilotMetro(metro.key) ? <PricingPreview /> : null}
    </div>
  )
}
