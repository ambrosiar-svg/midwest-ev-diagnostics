import { directory } from '../lib/directory'

export function PricingPreview() {
  const paidTiers = directory.metadata.monetization_tiers.filter(
    (tier) => tier.id !== 'free_basic',
  )

  return (
    <section
      data-testid="preview-pricing"
      className="mt-10 rounded-2xl border border-line bg-white p-6 shadow-sm"
    >
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal">
        Preview Pricing
      </p>
      <h2 className="mt-2 text-2xl font-semibold text-ink">Paid placement preview</h2>
      <p className="mt-2 max-w-3xl text-sm leading-6 text-muted">
        Preview pricing — no checkout. Paid tiers never change a shop&apos;s rubric
        score or score tier. &quot;Verified Specialist&quot; is a score tier earned
        only by cited public evidence, never by payment.
      </p>

      <div className="mt-5 grid gap-4 md:grid-cols-2">
        {paidTiers.map((tier) => {
          const price =
            tier.price_annual_usd != null
              ? `$${tier.price_monthly_usd}/mo or $${tier.price_annual_usd}/yr`
              : `$${tier.price_monthly_usd}/mo`

          return (
            <article
              key={tier.id}
              className="rounded-xl border border-line bg-paper p-5"
            >
              <h3 className="text-lg font-semibold text-ink">{tier.name}</h3>
              <p className="tabular mt-2 text-2xl font-semibold text-navy">{price}</p>
              {tier.cap_per_metro === 1 ? (
                <p className="mt-1 text-sm text-muted">Limited to 1 shop per metro</p>
              ) : null}
              <p className="mt-3 text-sm leading-6 text-muted">{tier.notes}</p>
              <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-amber">
                Preview pricing — no checkout
              </p>
            </article>
          )
        })}
      </div>
    </section>
  )
}
