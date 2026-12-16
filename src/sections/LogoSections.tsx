import type { CSSProperties, ReactNode } from 'react'
import { Logo } from '../brand/Logo'
import { DEFAULT_COLORS, ICON_PATHS, REVERSED_COLORS } from '../brand/logoSvg'
import { ZelligePattern } from '../brand/Pattern'
import { COLORS } from '../brand/tokens'
import { Reveal, Section } from '../components/ui'

function Card({ bg, children, label, note, className = '' }: { bg: string; children: ReactNode; label: string; note: string; className?: string }) {
  return (
    <figure className={className}>
      <div className="grid aspect-[4/3] place-items-center rounded-3xl p-8 ring-1 ring-line md:p-12" style={{ background: bg }}>
        {children}
      </div>
      <figcaption className="mt-4 flex items-baseline justify-between gap-4">
        <span className="font-display text-xl font-semibold">{label}</span>
        <span className="text-right text-sm text-muted">{note}</span>
      </figcaption>
    </figure>
  )
}

export function LogoSection() {
  return (
    <Section
      id="logo"
      index="02"
      eyebrow="Logo"
      title="One mark, three ways to wear it."
      intro="The primary lock-up leads everywhere there is room. The badge is for stamps, cups and stickers. The icon works alone when the brand is already known: app icons, favicons, latte stencils."
    >
      <div className="grid gap-8 md:grid-cols-2">
        <Reveal className="md:col-span-2">
          <Card bg={COLORS.cream} label="Primary lock-up" note="Signage, web, print headers" className="[&>div]:aspect-[16/7]">
            <Logo variant="primary" className="w-full max-w-2xl" />
          </Card>
        </Reveal>
        <Reveal>
          <Card bg={COLORS.espresso} label="Secondary · Badge" note="Cups, stamps, stickers">
            <Logo variant="badge" colors={REVERSED_COLORS} className="h-full max-h-64 w-auto" />
          </Card>
        </Reveal>
        <Reveal delay={0.08}>
          <Card bg={COLORS.clay} label="Icon" note="Favicon, social avatar, stencil">
            <Logo variant="icon" colors={{ ink: COLORS.espresso, accent: COLORS.cream }} className="h-full max-h-56 w-auto" />
          </Card>
        </Reveal>
      </div>

      <div className="mt-16 grid gap-10 md:grid-cols-12">
        <Reveal className="md:col-span-5">
          <h3 className="font-display text-3xl font-semibold">Construction</h3>
          <p className="mt-4 leading-relaxed text-muted">
            The icon sits on a 120-unit grid. The arch is a single circle (r = 30) cut by two pillars, so it opens wider at the
            top than at the base — the signature of Maghrebi horseshoe arches. The star keystone sits on the arch’s vertical
            axis and the steam rises in two identical strokes, 10 units apart.
          </p>
          <dl className="mt-6 grid grid-cols-2 gap-4 text-sm">
            {[
              ['Grid', '120 × 120'],
              ['Stroke', '5 u · round'],
              ['Arch radius', '30 u'],
              ['Star', '8 points · r 10'],
            ].map(([k, v]) => (
              <div key={k} className="rounded-2xl border border-line p-4">
                <dt className="text-muted">{k}</dt>
                <dd className="mt-1 font-semibold">{v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
        <Reveal delay={0.1} className="md:col-span-7">
          <div className="relative aspect-square overflow-hidden rounded-3xl bg-surface ring-1 ring-line">
            <svg viewBox="0 0 120 120" className="absolute inset-0 h-full w-full" aria-label="Icon construction grid" role="img">
              <g stroke="currentColor" strokeWidth={0.15} opacity={0.35}>
                {Array.from({ length: 13 }, (_, i) => (
                  <g key={i}>
                    <line x1={i * 10} y1={0} x2={i * 10} y2={120} />
                    <line x1={0} y1={i * 10} x2={120} y2={i * 10} />
                  </g>
                ))}
              </g>
              <g fill="none" stroke={COLORS.clay} strokeWidth={0.4} strokeDasharray="1.5 1">
                <circle cx={60} cy={57} r={30} />
                <circle cx={60} cy={47} r={10} />
                <line x1={60} y1={14} x2={60} y2={112} />
                <line x1={34} y1={72} x2={86} y2={72} />
              </g>
              <g opacity={0.9}>
                <g fill="none" stroke="currentColor" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round">
                  <path d={ICON_PATHS.arch} />
                  <path d={ICON_PATHS.saucer} />
                  <path d={ICON_PATHS.handle} />
                </g>
                <path d={ICON_PATHS.cup} fill="currentColor" />
                <g fill="none" stroke={COLORS.clay} strokeWidth={4} strokeLinecap="round">
                  <path d={ICON_PATHS.steamLeft} />
                  <path d={ICON_PATHS.steamRight} />
                </g>
                <path d={ICON_PATHS.star} fill={COLORS.clay} />
              </g>
              <g fontSize={3} fill={COLORS.clay} fontFamily="Manrope" fontWeight={700}>
                <text x={92} y={40}>r 30</text>
                <text x={72} y={38}>r 10</text>
                <text x={87} y={75}>spring line</text>
              </g>
            </svg>
          </div>
        </Reveal>
      </div>

      <Reveal className="mt-16">
        <h3 className="font-display text-3xl font-semibold">Approved colourways</h3>
        <ul className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            { bg: COLORS.cream, c: DEFAULT_COLORS, label: 'Espresso on cream' },
            { bg: COLORS.espresso, c: REVERSED_COLORS, label: 'Cream on espresso' },
            { bg: COLORS.clay, c: { ink: COLORS.espresso, accent: COLORS.cream }, label: 'Espresso on clay' },
            { bg: COLORS.teal, c: { ink: COLORS.cream, accent: COLORS.saffron }, label: 'Cream on teal' },
          ].map((cw) => (
            <li key={cw.label}>
              <div className="relative grid aspect-square place-items-center overflow-hidden rounded-2xl ring-1 ring-line" style={{ background: cw.bg }}>
                <ZelligePattern stroke={cw.c.ink} opacity={0.06} className="absolute inset-0" />
                <Logo variant="icon" colors={cw.c} className="relative w-1/2" label="" />
              </div>
              <p className="mt-2 text-sm font-semibold">{cw.label}</p>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  )
}

export function ClearSpaceSection() {
  return (
    <Section
      id="clearspace"
      index="03"
      eyebrow="Clear space & size"
      title="Give it room to breathe."
      intro="Clear space is measured in x — the height of the cup body. Keep at least 1x free on every side. Nothing else (text, edges, other logos) enters that zone."
    >
      <div className="grid gap-8 md:grid-cols-12">
        <Reveal className="md:col-span-8">
          <div className="grid place-items-center rounded-3xl bg-[#FBF7F0] px-10 py-12 ring-1 ring-line md:p-14">
            <div className="relative w-full max-w-xl">
              <div className="absolute -inset-[9%] rounded-sm border border-dashed border-clay/70 bg-clay/[0.06]" aria-hidden />
              {(['top', 'bottom', 'left', 'right'] as const).map((side) => (
                <span
                  key={side}
                  aria-hidden
                  className={`absolute grid h-6 w-6 place-items-center rounded-full bg-clay text-[10px] font-bold text-espresso ${
                    side === 'top'
                      ? '-top-[9%] left-1/2 -translate-x-1/2 -translate-y-1/2'
                      : side === 'bottom'
                        ? '-bottom-[9%] left-1/2 -translate-x-1/2 translate-y-1/2'
                        : side === 'left'
                          ? 'top-1/2 -left-[9%] -translate-x-1/2 -translate-y-1/2'
                          : 'top-1/2 -right-[9%] translate-x-1/2 -translate-y-1/2'
                  }`}
                >
                  x
                </span>
              ))}
              <Logo variant="primary" className="relative w-full" />
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.1} className="md:col-span-4">
          <h3 className="font-display text-2xl font-semibold">Minimum sizes</h3>
          <ul className="mt-6 space-y-6">
            {[
              { v: 'primary' as const, w: 120, label: 'Primary', spec: '120 px · 30 mm' },
              { v: 'badge' as const, w: 56, label: 'Badge', spec: '56 px · 18 mm' },
              { v: 'icon' as const, w: 24, label: 'Icon', spec: '24 px · 8 mm' },
            ].map((s) => (
              <li key={s.label} className="flex items-center justify-between gap-4 border-b border-line pb-5">
                <div>
                  <p className="font-semibold">{s.label}</p>
                  <p className="text-sm text-muted">{s.spec}</p>
                </div>
                <span className="grid shrink-0 place-items-center rounded-xl bg-[#FBF7F0] p-3 ring-1 ring-line">
                  <Logo variant={s.v} className="h-auto" label="" style={{ width: s.w }} />
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  )
}

const MISUSE: { label: string; style?: CSSProperties; colors?: typeof DEFAULT_COLORS; bg?: string; extra?: string }[] = [
  { label: 'Don’t stretch or squash', style: { transform: 'scaleX(1.45)' } },
  { label: 'Don’t recolour outside the palette', colors: { ink: '#2F6FEB', accent: '#E3348A' } },
  { label: 'Don’t rotate', style: { transform: 'rotate(-14deg)' } },
  { label: 'Don’t add shadows or glows', style: { filter: `drop-shadow(0 0 8px ${'#C4673A'}) drop-shadow(4px 6px 0 rgba(0,0,0,.35))` } },
  { label: 'Don’t place on busy backgrounds', bg: 'repeating-linear-gradient(45deg,#D9A441 0 10px,#1E5B58 10px 20px,#C4673A 20px 30px)' },
  { label: 'Don’t outline the mark', style: { filter: 'none' }, extra: 'outline' },
]

export function MisuseSection() {
  return (
    <Section id="misuse" index="04" eyebrow="Misuse" title="Please don’t." intro="The mark is drawn with care. Use the supplied artwork and avoid these common mistakes.">
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {MISUSE.map((m, i) => (
          <Reveal as="li" key={m.label} delay={(i % 3) * 0.06}>
              <div
                className="relative grid aspect-[4/3] place-items-center overflow-hidden rounded-3xl bg-[#FBF7F0] ring-1 ring-line"
                style={m.bg ? { background: m.bg } : undefined}
              >
                {m.extra === 'outline' ? (
                  <svg viewBox="0 0 120 120" className="w-2/5" aria-hidden>
                    <g fill="none" stroke={COLORS.espresso} strokeWidth={1.2}>
                      <path d={ICON_PATHS.arch} strokeWidth={8} stroke={COLORS.espresso} opacity={0.15} />
                      <path d={ICON_PATHS.arch} />
                      <path d={ICON_PATHS.cup} />
                      <path d={ICON_PATHS.star} />
                      <path d={ICON_PATHS.steamLeft} />
                      <path d={ICON_PATHS.steamRight} />
                    </g>
                  </svg>
                ) : (
                  <div className="w-2/5" style={m.style}>
                    <Logo variant="icon" colors={m.colors} className="w-full" label="" />
                  </div>
                )}
                <span className="absolute top-4 right-4 grid h-8 w-8 place-items-center rounded-full bg-[#B3261E] text-white" aria-hidden>
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round">
                    <path d="M6 6l12 12M18 6L6 18" />
                  </svg>
                </span>
              </div>
              <p className="mt-3 font-semibold">{m.label}</p>
          </Reveal>
        ))}
      </ul>
    </Section>
  )
}
