import { Link } from 'react-router-dom'
import {
  directory,
  formatShopAddress,
  rankedShopsForMetro,
  topShopForMetro,
} from '../lib/directory'

export function HomePage() {
  const { metadata } = directory

  return (
    <div>
      <section className="overflow-hidden rounded-3xl bg-navy px-6 py-10 text-white shadow-sm md:px-10">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-200">
          Independent directory
        </p>
        <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight md:text-5xl">
          {metadata.brand_name}
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-7 text-slate-200">
          The Midwest Independent EV & L1 Diagnostic Directory lists independent
          shops from cited public evidence. Every rubric score is taken from the
          locked dataset. Unverified signals stay at 0 and display NEEDS
          VERIFICATION. Payment never changes a shop&apos;s score or score tier.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            to="/methodology"
            className="rounded-lg bg-teal-400 px-4 py-2 text-sm font-semibold text-navy hover:bg-teal-300"
          >
            Read the 100-point methodology
          </Link>
          <Link
            to="/metro/greater-toledo"
            className="rounded-lg border border-white/20 px-4 py-2 text-sm font-semibold text-white hover:bg-white/8"
          >
            Greater Toledo locked listing
          </Link>
        </div>
      </section>

      <section className="mt-8 grid gap-4 md:grid-cols-3">
        <article className="rounded-2xl border border-line bg-white p-5">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-muted">
            Zero fabrication
          </h2>
          <p className="mt-2 text-sm leading-6 text-ink">
            A cert, tool, warranty, or review mention scores only when a cited
            public URL states it. Missing evidence is not a negative judgment of
            the shop.
          </p>
        </article>
        <article className="rounded-2xl border border-line bg-white p-5">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-muted">
            Rubric v{metadata.rubric.version}
          </h2>
          <p className="mt-2 text-sm leading-6 text-ink">
            Five categories, {metadata.rubric.total_points} points. ASE L3 is
            counted once, in HV/EV readiness only.
          </p>
        </article>
        <article className="rounded-2xl border border-line bg-white p-5">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-muted">
            Payment stays separate
          </h2>
          <p className="mt-2 text-sm leading-6 text-ink">
            Paid placement, when offered later, is labeled as placement. It never
            awards a Verified score tier.
          </p>
        </article>
      </section>

      <section className="mt-10">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold text-ink">Metros in this directory</h2>
            <p className="mt-1 text-sm text-muted">
              Greater Toledo plus the three locked pilot metros. {metadata.generated.shop_count}{' '}
              vetted shops.
            </p>
          </div>
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {metadata.metros.map((metro) => {
            const top = topShopForMetro(metro.key)
            const count = rankedShopsForMetro(metro.key).length
            return (
              <Link
                key={metro.key}
                to={`/metro/${metro.key}`}
                data-testid={`metro-card-${metro.key}`}
                className="rounded-2xl border border-line bg-white p-5 shadow-sm transition hover:border-teal/40 hover:shadow-md"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-semibold text-ink">{metro.label}</h3>
                    <p className="mt-1 text-sm leading-6 text-muted">{metro.scope}</p>
                  </div>
                  <span className="tabular rounded-full bg-paper px-2.5 py-1 text-xs font-semibold text-navy">
                    {count} {count === 1 ? 'shop' : 'shops'}
                  </span>
                </div>
                {top ? (
                  <div className="mt-4 rounded-xl bg-paper p-3">
                    <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                      {metro.key === 'greater-toledo'
                        ? 'Locked #1 house listing'
                        : 'Top-ranked shop'}
                    </p>
                    <p className="mt-1 font-medium text-ink">{top.name}</p>
                    <p className="text-sm text-muted">{formatShopAddress(top)}</p>
                    <p className="tabular mt-1 text-sm font-semibold text-navy">
                      {top.total_score}/100 · {top.tier}
                    </p>
                  </div>
                ) : null}
              </Link>
            )
          })}
        </div>
      </section>
    </div>
  )
}
