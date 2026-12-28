import { categoryLetter, directory } from '../lib/directory'
import type { Shop } from '../lib/types'

export function ScoreBars({ shop }: { shop: Shop }) {
  return (
    <div className="grid gap-3 sm:grid-cols-5" data-testid="category-scores">
      {directory.metadata.rubric.categories.map((category, index) => {
        const score = shop.rubric_scores[category.key]
        const width = `${Math.round((score.points / category.max_points) * 100)}%`
        return (
          <div key={category.key} className="rounded-lg border border-line bg-paper p-3">
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-xs font-semibold uppercase tracking-wide text-muted">
                {categoryLetter(index)}
              </span>
              <span className="tabular text-sm font-semibold text-ink">
                {score.points}/{category.max_points}
              </span>
            </div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-200">
              <div
                className="h-full rounded-full bg-teal"
                style={{ width }}
              />
            </div>
            <p className="mt-2 text-[11px] leading-4 text-muted">{category.label}</p>
          </div>
        )
      })}
    </div>
  )
}
