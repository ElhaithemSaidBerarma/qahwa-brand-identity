import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { loadJSON, saveJSON } from '../storage'

const ease = [0.22, 1, 0.36, 1] as const

export function Reveal({
  children,
  delay = 0,
  className,
  as = 'div',
}: {
  children: ReactNode
  delay?: number
  className?: string
  as?: 'div' | 'li'
}) {
  const M = as === 'li' ? motion.li : motion.div
  return (
    <M
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, ease, delay }}
    >
      {children}
    </M>
  )
}

export function Section({
  id,
  index,
  eyebrow,
  title,
  intro,
  children,
}: {
  id: string
  index: string
  eyebrow: string
  title: ReactNode
  intro?: ReactNode
  children: ReactNode
}) {
  return (
    <section id={id} tabIndex={-1} aria-labelledby={`${id}-title`} className="scroll-mt-20 outline-none border-t border-line py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal className="mb-12 grid gap-4 md:mb-16 md:grid-cols-12 md:gap-8">
          <p className="pt-3 text-xs font-bold uppercase tracking-[0.2em] text-muted md:col-span-3">
            <span className="text-clay">{index}</span> — {eyebrow}
          </p>
          <div className="md:col-span-9">
            <h2 id={`${id}-title`} className="font-display text-4xl leading-[1.02] font-semibold tracking-tight text-balance md:text-6xl">
              {title}
            </h2>
            {intro && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{intro}</p>}
          </div>
        </Reveal>
        {children}
      </div>
    </section>
  )
}

/* ---------- Toast ---------- */
const ToastCtx = createContext<(msg: string) => void>(() => {})
export const useToast = () => useContext(ToastCtx)

export function ToastProvider({ children }: { children: ReactNode }) {
  const [msg, setMsg] = useState<string | null>(null)
  const timer = useRef<number | undefined>(undefined)
  const show = useCallback((m: string) => {
    setMsg(m)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setMsg(null), 1800)
  }, [])
  return (
    <ToastCtx.Provider value={show}>
      {children}
      <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center px-4">
        <AnimatePresence>
          {msg && (
            <motion.div
              key={msg}
              initial={{ opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8 }}
              className="rounded-full bg-espresso px-5 py-2.5 text-sm font-semibold text-cream shadow-xl ring-1 ring-cream/10"
            >
              {msg}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </ToastCtx.Provider>
  )
}

export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    try {
      const ta = document.createElement('textarea')
      ta.value = text
      ta.style.position = 'fixed'
      ta.style.opacity = '0'
      document.body.appendChild(ta)
      ta.select()
      const ok = document.execCommand('copy')
      ta.remove()
      return ok
    } catch {
      return false
    }
  }
}

/* ---------- Theme ---------- */
type Theme = 'light' | 'dark'
const THEME_KEY = 'qahwa-brand:theme'

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = loadJSON<Theme | null>(THEME_KEY, null, (v) => v === 'light' || v === 'dark')
    if (saved) return saved
    return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  })
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    saveJSON(THEME_KEY, theme)
  }, [theme])
  return [theme, () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))] as const
}

export function Button({
  children,
  onClick,
  variant = 'solid',
  className = '',
  ariaLabel,
}: {
  children: ReactNode
  onClick?: () => void
  variant?: 'solid' | 'ghost' | 'outline'
  className?: string
  ariaLabel?: string
}) {
  const styles = {
    solid: 'bg-ink text-bg hover:bg-clay hover:text-espresso',
    outline: 'border border-ink/25 hover:border-ink hover:bg-ink/5',
    ghost: 'hover:bg-ink/5',
  }[variant]
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors duration-200 ${styles} ${className}`}
    >
      {children}
    </button>
  )
}
