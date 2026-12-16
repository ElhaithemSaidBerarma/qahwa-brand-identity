import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { COLORS, FONTS, PALETTE, TYPE_SCALE } from '../brand/tokens'
import { contrast, fmtCmyk, fmtRgb } from '../lib/color'
import { Reveal, Section, copyText, useToast } from '../components/ui'
import { loadJSON, saveJSON } from '../storage'

function CopyChip({ value, label }: { value: string; label: string }) {
  const toast = useToast()
  return (
    <button
      type="button"
      onClick={async () => toast((await copyText(value)) ? `Copied ${value}` : 'Copy failed — select and copy manually')}
      className="group flex w-full items-center justify-between gap-3 rounded-lg px-2 py-1.5 text-left text-sm hover:bg-ink/5"
      aria-label={`Copy ${label} ${value}`}
    >
      <span className="text-xs font-bold uppercase tracking-[0.14em] text-muted">{label}</span>
      <span className="font-mono text-[13px] tabular-nums">{value}</span>
    </button>
  )
}

export function ColorSection() {
  const toast = useToast()
  const pairs = [
    [COLORS.espresso, COLORS.cream],
    [COLORS.cream, COLORS.cedar],
    [COLORS.espresso, COLORS.clay],
    [COLORS.cream, COLORS.teal],
    [COLORS.espresso, COLORS.saffron],
    [COLORS.clay, COLORS.cream],
  ] as const

  return (
    <Section
      id="color"
      index="05"
      eyebrow="Colour"
      title="Warm earth, one cool note."
      intro="Espresso and cream do the heavy lifting. Clay is the signature accent, used sparingly like a spice. Teal — borrowed from the zellige of old Algiers — is the only cool tone. Click any value to copy it."
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {PALETTE.map((s, i) => {
          const hex = COLORS[s.token]
          return (
            <Reveal key={s.token} delay={(i % 4) * 0.05} className={i === 0 ? 'sm:col-span-2' : ''}>
              <div className="overflow-hidden rounded-3xl bg-surface ring-1 ring-line">
                <button
                  type="button"
                  onClick={async () => toast((await copyText(hex)) ? `Copied ${hex}` : 'Copy failed')}
                  className="group relative flex h-40 w-full flex-col justify-between p-5 text-left md:h-48"
                  style={{ background: hex, color: s.onColor }}
                  aria-label={`Copy ${s.name} ${hex}`}
                >
                  <span className="text-xs font-bold uppercase tracking-[0.16em] opacity-80">{s.usage}% of surface</span>
                  <span>
                    <span className="block font-display text-2xl font-semibold">{s.name}</span>
                    <span className="mt-1 block font-mono text-sm opacity-80 transition-opacity group-hover:opacity-100">
                      {hex} · click to copy
                    </span>
                  </span>
                </button>
                <div className="p-3">
                  <p className="px-2 pb-2 text-sm text-muted">{s.role}</p>
                  <CopyChip label="Hex" value={hex} />
                  <CopyChip label="RGB" value={fmtRgb(hex)} />
                  <CopyChip label="CMYK" value={fmtCmyk(hex)} />
                </div>
              </div>
            </Reveal>
          )
        })}
      </div>

      <Reveal className="mt-14">
        <h3 className="font-display text-2xl font-semibold">Proportion</h3>
        <div className="mt-5 flex h-14 overflow-hidden rounded-2xl ring-1 ring-line" role="img" aria-label="Colour proportions bar">
          {PALETTE.map((s) => (
            <motion.div
              key={s.token}
              initial={{ flexGrow: 0 }}
              whileInView={{ flexGrow: s.usage }}
              viewport={{ once: true }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
              style={{ background: COLORS[s.token], flexBasis: 0 }}
              title={`${s.name} ${s.usage}%`}
            />
          ))}
        </div>
      </Reveal>

      <Reveal className="mt-14">
        <h3 className="font-display text-2xl font-semibold">Accessible pairings</h3>
        <p className="mt-2 text-muted">WCAG contrast ratios. AA needs 4.5 for body text and 3 for large text and graphics.</p>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {pairs.map(([fg, bg]) => {
            const ratio = contrast(fg, bg)
            const grade = ratio >= 7 ? 'AAA' : ratio >= 4.5 ? 'AA' : ratio >= 3 ? 'AA Large' : 'Decorative'
            return (
              <li key={fg + bg} className="flex items-center gap-4 rounded-2xl p-4 ring-1 ring-line" style={{ background: bg, color: fg }}>
                <span className="font-display text-4xl font-semibold">Aa</span>
                <span className="text-sm">
                  <span className="block font-bold">{ratio.toFixed(1)} : 1</span>
                  <span className="block opacity-80">{grade}</span>
                </span>
              </li>
            )
          })}
        </ul>
      </Reveal>
    </Section>
  )
}

const TESTER_KEY = 'qahwa-brand:type-tester'
const fontClass = { display: 'font-display', text: 'font-sans', arabic: 'font-arabic' } as const

export function TypeSection() {
  const [text, setText] = useState(() => loadJSON<string>(TESTER_KEY, 'Un café, s’il vous plaît — on prend notre temps.', (v) => typeof v === 'string'))
  const [size, setSize] = useState(48)
  const [font, setFont] = useState<keyof typeof FONTS>('display')
  useEffect(() => {
    const t = setTimeout(() => saveJSON(TESTER_KEY, text), 300)
    return () => clearTimeout(t)
  }, [text])

  return (
    <Section
      id="type"
      index="06"
      eyebrow="Typography"
      title={
        <>
          A soft serif with <em className="font-normal">good manners.</em>
        </>
      }
      intro="Fraunces brings warmth and a little old-world wobble to headlines. Manrope keeps menus and interfaces crisp. Reem Kufi carries Arabic with a geometry that echoes the arch. All three are free on Google Fonts."
    >
      <div className="grid gap-4 md:grid-cols-3">
        {(Object.keys(FONTS) as (keyof typeof FONTS)[]).map((k, i) => {
          const f = FONTS[k]
          return (
            <Reveal key={k} delay={i * 0.06}>
              <article className="flex h-full flex-col rounded-3xl bg-surface p-6 ring-1 ring-line md:p-8">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted">{f.role}</p>
                <p
                  className={`${fontClass[k]} mt-6 text-8xl leading-none font-semibold ${k === 'display' ? 'italic text-clay' : ''}`}
                  lang={k === 'arabic' ? 'ar' : undefined}
                  dir={k === 'arabic' ? 'rtl' : undefined}
                >
                  {k === 'arabic' ? 'قهوة' : 'Aa'}
                </p>
                <h3 className={`${fontClass[k]} mt-6 text-3xl font-semibold`}>{f.family}</h3>
                <p className="mt-1 text-sm text-muted">Weights {f.weights}</p>
                <p
                  className={`${fontClass[k]} mt-auto pt-6 text-lg leading-snug break-words`}
                  lang={k === 'arabic' ? 'ar' : undefined}
                  dir={k === 'arabic' ? 'rtl' : undefined}
                >
                  {k === 'arabic' ? 'أ ب ت ث ج ح خ د ذ ر ز س ش ص ض ط ظ ع غ ف ق ك ل م ن ه و ي ١٢٣' : 'ABCDEFGHIJKLM abcdefghijklm 0123456789 & ؟ ! « »'}
                </p>
              </article>
            </Reveal>
          )
        })}
      </div>

      <Reveal className="mt-14">
        <h3 className="font-display text-2xl font-semibold">Type scale</h3>
        <div className="mt-6 divide-y divide-line border-y border-line">
          {TYPE_SCALE.map((t) => (
            <div key={t.name} className="grid items-baseline gap-2 py-5 md:grid-cols-12 md:gap-6">
              <div className="text-sm md:col-span-3">
                <p className="font-semibold">{t.name}</p>
                <p className="text-muted">
                  {t.font === 'display' ? 'Fraunces' : 'Manrope'} {t.weight} · {t.size}/{t.line}
                </p>
              </div>
              <p
                className={`${t.font === 'display' ? 'font-display' : 'font-sans'} truncate md:col-span-9`}
                style={{
                  fontSize: `clamp(${Math.min(t.size, 16)}px, ${t.size / 12}vw, ${t.size}px)`,
                  lineHeight: `${t.line / t.size}`,
                  fontWeight: t.weight,
                  letterSpacing: t.tracking,
                }}
              >
                {t.sample}
              </p>
            </div>
          ))}
        </div>
      </Reveal>

      <Reveal className="mt-14">
        <div className="rounded-3xl bg-espresso p-6 text-cream md:p-10">
          <div className="flex flex-wrap items-center gap-4">
            <h3 className="mr-auto font-display text-2xl font-semibold">Type tester</h3>
            <div role="radiogroup" aria-label="Typeface" className="flex rounded-full bg-cream/10 p-1">
              {(Object.keys(FONTS) as (keyof typeof FONTS)[]).map((k) => (
                <button
                  key={k}
                  type="button"
                  role="radio"
                  aria-checked={font === k}
                  onClick={() => setFont(k)}
                  className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-colors ${font === k ? 'bg-cream text-espresso' : 'text-cream/80 hover:text-cream'}`}
                >
                  {FONTS[k].family}
                </button>
              ))}
            </div>
            <label className="flex items-center gap-3 text-sm">
              <span className="text-cream/80">Size</span>
              <input type="range" min={16} max={120} value={size} onChange={(e) => setSize(Number(e.target.value))} className="accent-[#C4673A]" />
              <span className="w-10 tabular-nums">{size}px</span>
            </label>
          </div>
          <label htmlFor="tester" className="sr-only">
            Preview text
          </label>
          <textarea
            id="tester"
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={2}
            dir="auto"
            placeholder="Type something to preview…"
            className={`${fontClass[font]} mt-6 w-full resize-none bg-transparent leading-[1.1] text-cream placeholder:text-cream/40 focus:outline-none`}
            style={{ fontSize: size }}
          />
        </div>
      </Reveal>
    </Section>
  )
}
