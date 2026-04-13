import { NavLink, useLocation } from 'react-router-dom'
import { cn } from '../lib/cn.js'
import Container from './ui/Container.jsx'

/** Listing: 35px px below md, 50px from md, 60px from lg */
const listingGutter = 'px-[35px] md:px-[50px] lg:px-[60px]'

export default function Layout({ children }) {
  const { pathname } = useLocation()
  const isListing = pathname === '/'

  return (
    <div className="flex min-h-dvh flex-col">
      <header className="sticky top-0 z-50 border-b border-purple-200/60 bg-white/75 pt-[env(safe-area-inset-top)] backdrop-blur-xl supports-[backdrop-filter]:bg-white/65">
        <Container
          fluid={isListing}
          className={cn(
            'flex flex-wrap items-center justify-between gap-3 py-3 sm:gap-4 sm:py-3.5',
            isListing && listingGutter,
          )}
        >
          <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
            <span
              className="size-8 shrink-0 rounded-xl bg-gradient-to-br from-purple-400 via-fuchsia-400 to-purple-500 shadow-md shadow-purple-400/30 ring-2 ring-white/80 sm:size-9"
              aria-hidden
            />
            <span className="truncate text-sm font-semibold tracking-tight text-purple-950 sm:text-base lg:text-lg">
              Dealers Auto Center
            </span>
          </div>
          <nav
            className="flex gap-0.5 rounded-xl border border-purple-200/50 bg-purple-50/90 p-0.5 shadow-sm sm:gap-1 sm:rounded-2xl sm:p-1"
            aria-label="Main navigation"
          >
            <NavLink
              to="/"
              className={({ isActive }) =>
                cn(
                  'rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-all sm:rounded-xl sm:px-3 sm:py-2 sm:text-sm',
                  isActive
                    ? 'bg-white text-purple-900 shadow-sm ring-1 ring-purple-100'
                    : 'text-purple-700/80 hover:bg-white/70 hover:text-purple-900',
                )
              }
              end
            >
              Listing
            </NavLink>
            <NavLink
              to="/form"
              className={({ isActive }) =>
                cn(
                  'rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-all sm:rounded-xl sm:px-3 sm:py-2 sm:text-sm',
                  isActive
                    ? 'bg-white text-purple-900 shadow-sm ring-1 ring-purple-100'
                    : 'text-purple-700/80 hover:bg-white/70 hover:text-purple-900',
                )
              }
            >
              Registration
            </NavLink>
          </nav>
        </Container>
      </header>
      <main
        className={cn('flex-1 pb-8 sm:pb-10', isListing ? 'pt-3 sm:pt-4' : 'pt-6 sm:pt-8 lg:pt-10')}
      >
        <Container
          fluid={isListing}
          className={cn('pb-[env(safe-area-inset-bottom)]', isListing && listingGutter)}
        >
          {children}
        </Container>
      </main>
    </div>
  )
}
