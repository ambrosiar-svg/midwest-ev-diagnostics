import { categoryLetter, directory } from '../lib/directory'

export function MethodologyPage() {
  const { rubric, score_tiers: scoreTiers } = directory.metadata

  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal">
        Rubric v{rubric.version}
      </p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight text-ink">
        100-point diagnostic verification methodology
      </h1>
      <p className="mt-3 max-w-3xl text-sm leading-6 text-muted">
        {rubric.status}. Total {rubric.total_points} points. Scores come exclusively
        from cited public evidence. Payment never changes a shop&apos;s score or
        score tier.
      </p>

      <section className="mt-8 rounded-2xl border border-line bg-white p-6">
        <h2 className="text-xl font-semibold text-ink">Zero-fabrication rule</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-ink">
          <li>
            Any cert, OEM tool, warranty, owner name, or email that is not backed
            by a cited public URL scores 0 and is marked NEEDS VERIFICATION.
          </li>
          <li>
            Every non-zero score carries at least one evidence URL: the public
            page where the fact appears.
          </li>
          <li>
            A shop&apos;s own website counts as a public source for what the shop
            claims. Third-party sources are recorded separately. Neither is
            upgraded beyond what the page actually says.
          </li>
          <li>
            Never infer a tool or cert from a specialty. Missing evidence is not a
            negative judgment of the shop.
          </li>
        </ul>
      </section>

      <section className="mt-6 space-y-4">
        {rubric.categories.map((category, index) => (
          <article
            key={category.key}
            className="rounded-2xl border border-line bg-white p-6"
            data-testid={`rubric-category-${category.key}`}
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="text-xl font-semibold text-ink">
                {categoryLetter(index)}. {category.label}
              </h2>
              <p className="tabular text-lg font-semibold text-navy">
                {category.max_points} pts
              </p>
            </div>
            <ul className="mt-4 divide-y divide-line">
              {category.signals.map((signal) => (
                <li
                  key={signal.key}
                  className="flex items-start justify-between gap-4 py-3 text-sm"
                >
                  <span className="text-ink">
                    {signal.key.slice(0, 2).toUpperCase()}. {signal.label}
                  </span>
                  <span className="tabular shrink-0 font-semibold text-navy">
                    {signal.points}
                  </span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      <section className="mt-6 rounded-2xl border border-line bg-white p-6">
        <h2 className="text-xl font-semibold text-ink">Score tiers</h2>
        <p className="mt-2 text-sm leading-6 text-muted">
          Tier is earned by score only. Payment never changes a rubric score or a
          tier. Paid placement is labeled separately as placement, not as
          verification.
        </p>
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          {scoreTiers.map((tier) => (
            <article key={tier.tier} className="rounded-xl border border-line bg-paper p-4">
              <p className="tabular text-sm font-semibold text-navy">
                {tier.min}–{tier.max}
              </p>
              <h3 className="mt-1 text-lg font-semibold text-ink">{tier.tier}</h3>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
