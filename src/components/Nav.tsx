import { useEffect, useState } from 'react'
import { Logo } from '../brand/Logo'
import { REVERSED_COLORS, DEFAULT_COLORS } from '../brand/logoSvg'

export const SECTIONS = [
  ['idea', 'Idea'],
  ['logo', 'Logo'],
  ['clearspace', 'Clear space'],
  ['misuse', 'Misuse'],
  ['color', 'Colour'],
  ['type', 'Type'],
  ['icons', 'Icons'],
  ['stationery', 'Stationery'],
  ['packaging', 'Packaging'],
  ['voice', 'Voice'],
  ['downloads', 'Downloads'],
] as const

export function scrollToId(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
  el.focus({ preventScroll: true })
}

export function Nav({ theme, onToggleTheme }: { theme: 'light' | 'dark'; onToggleTheme: () => void }) {
  const [active, setActive] = useState<string>('')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id)
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    SECTIONS.forEach(([id]) => {
      const el = document.getElementById(id)
      if (el) obs.observe(el)
    })
    return () => {
      window.removeEventListener('scroll', onScroll)
      obs.disconnect()
    }
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled ? 'border-b border-line bg-bg/85 backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <nav aria-label="Guidelines sections" className="mx-auto flex h-16 max-w-6xl items-center gap-4 px-5 md:px-8">
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex shrink-0 items-center gap-2 rounded-md"
          aria-label="Back to top"
        >
          <Logo variant="icon" colors={theme === 'dark' ? REVERSED_COLORS : DEFAULT_COLORS} className="h-9 w-9" label="" />
          <span className="hidden font-display text-lg font-semibold sm:inline">
            Qahwa <em className="font-normal text-cedar dark:text-clay">&amp; Co.</em>
          </span>
        </button>
        <ul className="no-scrollbar -mx-1 flex min-w-0 flex-1 items-center gap-1 overflow-x-auto px-1 lg:justify-center">
          {SECTIONS.map(([id, label]) => (
            <li key={id}>
              <button
                type="button"
                onClick={() => scrollToId(id)}
                aria-current={active === id ? 'true' : undefined}
                className={`whitespace-nowrap rounded-full px-3 py-1.5 text-[13px] font-semibold transition-colors ${
                  active === id ? 'bg-ink text-bg' : 'text-muted hover:text-ink'
                }`}
              >
                {label}
              </button>
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line hover:border-ink/40"
        >
          {theme === 'dark' ? (
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" aria-hidden>
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" aria-hidden>
              <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" />
            </svg>
          )}
        </button>
      </nav>
    </header>
  )
}
