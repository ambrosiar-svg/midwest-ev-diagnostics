import { useState } from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import { directory } from '../lib/directory'
import { PageMeta } from './PageMeta'

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  [
    'rounded-md px-3 py-2 text-sm font-medium transition',
    isActive
      ? 'bg-white/12 text-white'
      : 'text-slate-200 hover:bg-white/8 hover:text-white',
  ].join(' ')

export function Layout() {
  const [open, setOpen] = useState(false)
  const brand = directory.metadata.brand_name

  return (
    <div className="min-h-screen bg-paper text-ink">
      <PageMeta />
      <header className="relative border-b border-white/10 bg-navy text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4">
          <NavLink to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-navy-2 ring-1 ring-teal-300/40">
              <svg viewBox="0 0 32 32" className="h-6 w-6" aria-hidden="true">
                <path
                  d="M8 21 16 6l8 15H8Z"
                  fill="none"
                  stroke="#5eead4"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
                <circle cx="16" cy="24.5" r="1.8" fill="#f59e0b" />
              </svg>
            </span>
            <span>
              <span className="block text-base font-semibold tracking-tight">{brand}</span>
              <span className="block text-xs text-slate-300">
                Midwest Independent EV & L1 Diagnostic Directory
              </span>
            </span>
          </NavLink>

          <button
            type="button"
            className="rounded-md border border-white/20 px-3 py-2 text-sm md:hidden"
            aria-expanded={open}
            aria-controls="site-nav"
            onClick={() => setOpen((value) => !value)}
          >
            Menu
          </button>

          <nav
            id="site-nav"
            className={`${open ? 'flex' : 'hidden'} absolute left-0 right-0 top-full z-40 flex-col gap-1 border-b border-white/10 bg-navy px-4 py-3 md:static md:flex md:flex-row md:items-center md:border-0 md:bg-transparent md:p-0`}
          >
            <NavLink to="/" className={navLinkClass} onClick={() => setOpen(false)} end>
              Directory
            </NavLink>
            <NavLink to="/methodology" className={navLinkClass} onClick={() => setOpen(false)}>
              Methodology
            </NavLink>
            {directory.metadata.metros.map((metro) => (
              <NavLink
                key={metro.key}
                to={`/metro/${metro.key}`}
                className={navLinkClass}
                onClick={() => setOpen(false)}
              >
                {metro.label.replace(', MI', '').replace(', OH', '')}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl px-4 py-8">
        <Outlet />
      </main>

      <footer className="border-t border-line bg-white">
        <div className="mx-auto max-w-6xl space-y-2 px-4 py-6 text-sm text-muted">
          <p>
            {brand} is the live public directory at midwestevdiagnostics.com.
            Scores come only from cited public evidence. Payment never changes a
            shop&apos;s rubric score or score tier.
          </p>
          <p>
            Checkout, payment links, and shop-owner outreach stay off. Claiming a
            listing and sending proof to close NEEDS VERIFICATION gaps remains
            free.
          </p>
        </div>
      </footer>
    </div>
  )
}
