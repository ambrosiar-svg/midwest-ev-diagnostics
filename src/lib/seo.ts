export const SITE_ORIGIN = 'https://midwestevdiagnostics.com'

export type PageSeo = {
  title: string
  description: string
  path: string
}

export const PAGE_SEO: Record<string, PageSeo> = {
  '/': {
    path: '/',
    title: 'Midwest EV Diagnostics — Independent EV & L1 Diagnostic Directory',
    description:
      'Independent EV, hybrid, and L1 diagnostic shop directory for Greater Toledo, Ann Arbor, Columbus/Dublin, and Metro Detroit. Scores come only from cited public evidence.',
  },
  '/methodology': {
    path: '/methodology',
    title: '100-Point Methodology | Midwest EV Diagnostics',
    description:
      'Rubric v1.1 methodology for Midwest EV Diagnostics: five categories, 100 points, zero fabrication, and score tiers that payment never changes.',
  },
  '/metro/greater-toledo': {
    path: '/metro/greater-toledo',
    title: 'Greater Toledo, OH | Midwest EV Diagnostics',
    description:
      "Greater Toledo EV and diagnostic listing locked #1 to Ambrosia's Automotive. Coverage: Toledo, Sylvania, Perrysburg, and Maumee.",
  },
  '/metro/ann-arbor': {
    path: '/metro/ann-arbor',
    title: 'Ann Arbor, MI | Midwest EV Diagnostics',
    description:
      'Vetted independent EV, hybrid, and diagnostic shops in Ann Arbor and Ypsilanti, ranked by the 100-point public-evidence rubric.',
  },
  '/metro/columbus-dublin': {
    path: '/metro/columbus-dublin',
    title: 'Columbus / Dublin, OH | Midwest EV Diagnostics',
    description:
      'Vetted independent EV, hybrid, and diagnostic shops in Columbus, Dublin, and Powell, ranked by the 100-point public-evidence rubric.',
  },
  '/metro/metro-detroit': {
    path: '/metro/metro-detroit',
    title: 'Metro Detroit — Royal Oak / Troy, MI | Midwest EV Diagnostics',
    description:
      'Vetted independent EV, hybrid, and diagnostic shops in Royal Oak, Troy, Berkley, and Oak Park, ranked by the 100-point public-evidence rubric.',
  },
}

export function seoForPath(pathname: string): PageSeo {
  return (
    PAGE_SEO[pathname] ?? {
      path: pathname,
      title: 'Midwest EV Diagnostics',
      description:
        'Independent EV and L1 diagnostic directory. Scores come only from cited public evidence.',
    }
  )
}

export function canonicalUrl(path: string): string {
  if (path === '/') {
    return `${SITE_ORIGIN}/`
  }
  return `${SITE_ORIGIN}${path}`
}
