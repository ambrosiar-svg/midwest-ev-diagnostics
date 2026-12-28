import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { canonicalUrl, seoForPath } from '../lib/seo'

function upsertMeta(selector: string, attributes: Record<string, string>) {
  let element = document.head.querySelector(selector)
  if (!element) {
    element = document.createElement('meta')
    document.head.appendChild(element)
  }
  for (const [key, value] of Object.entries(attributes)) {
    element.setAttribute(key, value)
  }
}

function upsertCanonical(href: string) {
  let element = document.head.querySelector('link[rel="canonical"]')
  if (!element) {
    element = document.createElement('link')
    element.setAttribute('rel', 'canonical')
    document.head.appendChild(element)
  }
  element.setAttribute('href', href)
}

export function PageMeta() {
  const { pathname } = useLocation()

  useEffect(() => {
    const seo = seoForPath(pathname)
    document.title = seo.title
    upsertMeta('meta[name="description"]', {
      name: 'description',
      content: seo.description,
    })
    upsertMeta('meta[name="robots"]', {
      name: 'robots',
      content: 'index, follow',
    })
    upsertCanonical(canonicalUrl(seo.path === pathname ? seo.path : pathname))
  }, [pathname])

  return null
}
