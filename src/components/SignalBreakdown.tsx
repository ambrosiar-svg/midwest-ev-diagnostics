import { canRenderOutboundLink, categoryLetter, directory } from '../lib/directory'
import type { Shop } from '../lib/types'

function EvidenceLinks({ shop, urls }: { shop: Shop; urls: string[] }) {
  if (urls.length === 0) {
    return null
  }

  return (
    <ul className="mt-2 space-y-1">
      {urls.map((url) => {
        const allowed = canRenderOutboundLink(shop, url)
        return (
          <li key={url} className="break-all text-xs">
            {allowed ? (
              <a
                href={url}
                target="_blank"
                rel="noreferrer"
                className="text-teal underline decoration-teal/30 underline-offset-2 hover:text-navy"
              >
                {url}
              </a>
            ) : (
              <span className="text-muted">{url}</span>
            )}
          </li>
        )
      })}
    </ul>
  )
}

export function SignalBreakdown({ shop }: { shop: Shop }) {
  return (
    <details className="mt-4 rounded-xl border border-line bg-paper p-4">
      <summary className="cursor-pointer text-sm font-semibold text-ink">
        Signal-by-signal breakdown
      </summary>
      <div className="mt-4 space-y-5">
        {directory.metadata.rubric.categories.map((category, index) => {
          const score = shop.rubric_scores[category.key]
          return (
            <section key={category.key}>
              <h4 className="text-sm font-semibold text-ink">
                {categoryLetter(index)}. {category.label}{' '}
                <span className="tabular text-muted">
                  {score.points}/{category.max_points}
                </span>
              </h4>
              <ul className="mt-2 space-y-3">
                {category.signals.map((signal) => {
                  const signalScore = score.signals[signal.key]
                  const needsVerification = signalScore.points === 0
                  return (
                    <li
                      key={signal.key}
                      className="rounded-lg border border-line bg-white p-3"
                      data-signal={signal.key}
                      data-points={signalScore.points}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="text-sm font-medium text-ink">
                          {signal.key.slice(0, 2).toUpperCase()}. {signal.label}
                        </p>
                        <p className="tabular text-sm font-semibold text-navy">
                          {signalScore.points}/{signalScore.max_points}
                        </p>
                      </div>
                      {needsVerification ? (
                        <p className="mt-2 inline-flex rounded-full bg-amber-soft px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-amber">
                          NEEDS VERIFICATION
                        </p>
                      ) : (
                        <EvidenceLinks shop={shop} urls={signalScore.evidence_urls} />
                      )}
                      <p className="mt-2 text-xs leading-5 text-muted">{signalScore.note}</p>
                    </li>
                  )
                })}
              </ul>
            </section>
          )
        })}
      </div>
    </details>
  )
}
