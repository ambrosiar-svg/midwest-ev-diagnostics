import { useState } from 'react'
import {
  canRenderOutboundLink,
  directory,
  extractHttpUrl,
  formatShopAddress,
} from '../lib/directory'
import type { RankedShop } from '../lib/types'
import { ClaimModal } from './ClaimModal'
import { ScoreBars } from './ScoreBars'
import { SignalBreakdown } from './SignalBreakdown'

type ShopCardProps = {
  shop: RankedShop
}

function SourceList({ shop }: { shop: RankedShop }) {
  return (
    <ul className="mt-2 space-y-1">
      {shop.sources.map((source) => {
        const url = extractHttpUrl(source)
        const allowed = url ? canRenderOutboundLink(shop, url) : false
        return (
          <li key={source} className="break-all text-xs leading-5 text-muted">
            {url && allowed ? (
              <a
                href={url}
                target="_blank"
                rel="noreferrer"
                className="text-teal underline decoration-teal/30 underline-offset-2 hover:text-navy"
              >
                {source}
              </a>
            ) : (
              source
            )}
          </li>
        )
      })}
    </ul>
  )
}

export function ShopCard({ shop }: ShopCardProps) {
  const [claimOpen, setClaimOpen] = useState(false)
  const isToledo = shop.metro === 'greater-toledo'
  const lock = directory.metadata.toledo_policy_lock
  const websiteAllowed =
    shop.website != null && canRenderOutboundLink(shop, shop.website)

  return (
    <article
      data-testid="shop-card"
      data-shop-id={shop.id}
      data-shop-name={shop.name}
      data-total-score={shop.total_score}
      data-rank={shop.rank}
      className={`rounded-2xl border bg-white p-5 shadow-sm ${
        isToledo ? 'border-amber-300 ring-1 ring-amber-200' : 'border-line'
      }`}
    >
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="tabular rounded-full bg-navy px-2.5 py-1 text-xs font-semibold text-white">
              Rank #{shop.rank}
            </span>
            {isToledo ? (
              <>
                <span
                  data-testid="locked-house-badge"
                  className="rounded-full bg-amber-soft px-2.5 py-1 text-xs font-semibold uppercase tracking-wide text-lock"
                >
                  {lock.badge}
                </span>
                <span className="rounded-full bg-navy/8 px-2.5 py-1 text-xs font-semibold text-navy">
                  Rank #1 by policy lock
                </span>
              </>
            ) : null}
            <span
              data-testid="score-tier-badge"
              className="rounded-full bg-teal-soft px-2.5 py-1 text-xs font-semibold text-teal"
            >
              {shop.tier}
            </span>
          </div>

          <h2 className="mt-3 text-xl font-semibold tracking-tight text-ink">
            {shop.name}
          </h2>
          <p className="mt-1 text-sm text-muted">{formatShopAddress(shop)}</p>
          <p className="mt-1 text-sm text-muted">Phone: {shop.phone}</p>
          <p className="mt-1 text-sm">
            {shop.website == null ? (
              <span data-testid="website-needs-verification" className="font-medium text-amber">
                Website: NEEDS VERIFICATION
              </span>
            ) : websiteAllowed ? (
              <a
                href={shop.website}
                target="_blank"
                rel="noreferrer"
                className="text-teal underline decoration-teal/30 underline-offset-2 hover:text-navy"
              >
                {shop.website}
              </a>
            ) : (
              <span>{shop.website}</span>
            )}
          </p>
        </div>

        <div className="shrink-0 rounded-xl border border-line bg-paper px-4 py-3 text-right">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted">
            Rubric score
          </p>
          <p className="tabular mt-1 text-3xl font-semibold text-navy">
            {shop.total_score}
            <span className="text-lg text-muted">/100</span>
          </p>
          {isToledo ? (
            <p className="mt-1 text-xs text-muted">Honest score under the policy lock</p>
          ) : null}
        </div>
      </div>

      <div className="mt-5">
        <ScoreBars shop={shop} />
      </div>

      {isToledo && shop.approved_links ? (
        <div className="mt-5" data-testid="toledo-approved-links">
          <h3 className="text-sm font-semibold text-ink">Approved links</h3>
          <ul className="mt-2 grid gap-2 sm:grid-cols-2">
            {shop.approved_links.map((link) => (
              <li key={link.url}>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  className="block rounded-lg border border-line bg-paper px-3 py-2 text-sm text-teal hover:border-teal/40"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <SignalBreakdown shop={shop} />

      <details className="mt-3 rounded-xl border border-line bg-paper p-4">
        <summary className="cursor-pointer text-sm font-semibold text-ink">
          Cited sources
        </summary>
        <SourceList shop={shop} />
        {shop.notes ? (
          <p className="mt-3 text-xs leading-5 text-muted">{shop.notes}</p>
        ) : null}
        <p className="mt-2 text-xs text-muted">
          Last verified date: {shop.last_verified_date}
        </p>
      </details>

      <div className="mt-4">
        <button
          type="button"
          data-testid="claim-preview-button"
          className="rounded-lg border border-navy/15 bg-navy px-4 py-2 text-sm font-semibold text-white hover:bg-navy-2"
          onClick={() => setClaimOpen(true)}
        >
          Claim / Verify Your Score
        </button>
      </div>

      {claimOpen ? (
        <ClaimModal shopName={shop.name} onClose={() => setClaimOpen(false)} />
      ) : null}
    </article>
  )
}
