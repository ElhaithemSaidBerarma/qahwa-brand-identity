import { useState } from 'react'
import { motion } from 'framer-motion'
import { ICONS, Icon, iconSvgString } from '../brand/icons'
import { Logo } from '../brand/Logo'
import { REVERSED_COLORS, logoInner, VIEWBOX } from '../brand/logoSvg'
import { ZelligePattern } from '../brand/Pattern'
import { BRAND, COLORS } from '../brand/tokens'
import { Reveal, Section, copyText, useToast } from '../components/ui'

export function IconsSection() {
  const toast = useToast()
  return (
    <Section
      id="icons"
      index="07"
      eyebrow="Iconography & pattern"
      title="Drawn with the same pen."
      intro="Twelve icons on a 24 px grid with a 1.75 stroke and round ends — the same line quality as the logo. The zellige pattern is a quiet texture, never a background for text. Click an icon to copy its SVG."
    >
      <ul className="grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-6">
        {ICONS.map((ic, i) => (
          <Reveal as="li" key={ic.id} delay={(i % 6) * 0.04}>
            <button
              type="button"
              onClick={async () => toast((await copyText(iconSvgString(ic))) ? `Copied “${ic.label}” SVG` : 'Copy failed')}
              className="group flex aspect-square w-full flex-col items-center justify-center gap-3 rounded-2xl bg-surface ring-1 ring-line transition-colors hover:bg-espresso hover:text-cream"
              aria-label={`Copy ${ic.label} icon SVG`}
            >
              <Icon icon={ic} className="h-9 w-9 transition-transform duration-300 group-hover:scale-110" />
              <span className="text-xs font-semibold text-muted group-hover:text-cream/80">{ic.label}</span>
            </button>
          </Reveal>
        ))}
      </ul>

      <div className="mt-14 grid gap-4 md:grid-cols-3">
        {[
          { bg: COLORS.espresso, stroke: COLORS.clay, op: 0.55, label: 'Clay on espresso' },
          { bg: COLORS.cream, stroke: COLORS.cedar, op: 0.35, label: 'Cedar on cream' },
          { bg: COLORS.teal, stroke: COLORS.saffron, op: 0.5, label: 'Saffron on teal' },
        ].map((p, i) => (
          <Reveal key={p.label} delay={i * 0.06}>
            <figure>
              <div className="h-56 overflow-hidden rounded-3xl ring-1 ring-line" style={{ background: p.bg }}>
                <ZelligePattern stroke={p.stroke} opacity={p.op} size={56} />
              </div>
              <figcaption className="mt-3 text-sm font-semibold">{p.label}</figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

function CardFace({ side }: { side: 'front' | 'back' }) {
  if (side === 'front') {
    return (
      <div className="@container relative h-full w-full overflow-hidden rounded-xl bg-espresso ring-1 ring-cream/10">
        <ZelligePattern stroke={COLORS.clay} opacity={0.18} size={40} className="absolute inset-0" />
        <div className="absolute inset-0 grid place-items-center">
          <Logo variant="icon" colors={REVERSED_COLORS} className="w-[28%]" label="" />
        </div>
        <p className="absolute inset-x-0 bottom-[9%] text-center font-display text-[4.2cqw] italic text-cream/80">
          {BRAND.tagline.en}
        </p>
      </div>
    )
  }
  return (
    <div className="@container relative flex h-full w-full flex-col justify-between overflow-hidden rounded-xl bg-cream p-[7%] text-espresso">
      <div className="flex items-start justify-between">
        <div>
          <p className="font-display text-[8cqw] leading-tight font-semibold">Yasmine Benali</p>
          <p className="mt-[1cqw] text-[3.3cqw] font-bold uppercase tracking-[0.18em] text-cedar">Head roaster</p>
        </div>
        <Logo variant="icon" className="w-[16%]" label="" />
      </div>
      <div className="text-[4cqw] leading-[1.45]">
        <p>{BRAND.phone}</p>
        <p>yasmine@{BRAND.website}</p>
        <p>{BRAND.address}</p>
        <p className="pt-[1.5cqw] font-semibold text-cedar">{BRAND.instagram}</p>
      </div>
      <div className="absolute inset-x-0 bottom-0 h-[4%] bg-clay" />
    </div>
  )
}

export function StationerySection() {
  const [flipped, setFlipped] = useState(false)
  return (
    <Section
      id="stationery"
      index="08"
      eyebrow="Stationery"
      title="A card worth keeping in your wallet."
      intro="85 × 55 mm on 450 gsm uncoated cream stock. Front: the icon on espresso with a blind-debossed zellige pattern. Back: contact details set in Manrope with a clay foot rule."
    >
      <div className="grid items-center gap-10 md:grid-cols-12">
        <Reveal className="md:col-span-7">
          <div className="grid place-items-center rounded-3xl bg-sand p-8 md:p-16 dark:bg-[#2a1d16]">
            <button
              type="button"
              onClick={() => setFlipped((f) => !f)}
              aria-label={flipped ? 'Show card front' : 'Show card back'}
              aria-pressed={flipped}
              className="w-full max-w-md rounded-xl [perspective:1400px]"
            >
              <motion.div
                animate={{ rotateY: flipped ? 180 : 0 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="relative aspect-[85/55] w-full [transform-style:preserve-3d]"
              >
                <div className="absolute inset-0 shadow-[0_30px_60px_-20px_rgba(43,27,20,.55)] [backface-visibility:hidden]">
                  <CardFace side="front" />
                </div>
                <div className="absolute inset-0 shadow-[0_30px_60px_-20px_rgba(43,27,20,.55)] [backface-visibility:hidden] [transform:rotateY(180deg)]">
                  <CardFace side="back" />
                </div>
              </motion.div>
            </button>
            <p className="mt-6 text-sm font-semibold text-espresso/70 dark:text-cream/70">Click or press Enter to flip</p>
          </div>
        </Reveal>
        <Reveal delay={0.1} className="space-y-6 md:col-span-5">
          <div className="grid grid-cols-2 gap-4">
            <div className="aspect-[85/55] -rotate-3 shadow-lg">
              <CardFace side="front" />
            </div>
            <div className="aspect-[85/55] rotate-2 shadow-lg">
              <CardFace side="back" />
            </div>
          </div>
          <dl className="grid grid-cols-2 gap-4 text-sm">
            {[
              ['Format', '85 × 55 mm'],
              ['Stock', '450 gsm, uncoated'],
              ['Front', 'Espresso flood + deboss'],
              ['Back', '2-colour, clay rule'],
            ].map(([k, v]) => (
              <div key={k} className="rounded-2xl border border-line p-4">
                <dt className="text-muted">{k}</dt>
                <dd className="mt-1 font-semibold">{v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </Section>
  )
}

function Nested({ variant, x, y, width, colors }: { variant: 'primary' | 'badge' | 'icon'; x: number; y: number; width: number; colors?: typeof REVERSED_COLORS }) {
  const vb = VIEWBOX[variant]
  return (
    <svg
      x={x}
      y={y}
      width={width}
      height={(width * vb.h) / vb.w}
      viewBox={`0 0 ${vb.w} ${vb.h}`}
      dangerouslySetInnerHTML={{ __html: logoInner(variant, colors) }}
    />
  )
}

function CupMockup() {
  return (
    <svg viewBox="0 0 300 400" className="h-full w-auto" role="img" aria-label="Take-away cup mockup">
      <defs>
        <linearGradient id="cupShade" x1="0" x2="1">
          <stop offset="0" stopColor="#000" stopOpacity=".28" />
          <stop offset=".25" stopColor="#000" stopOpacity="0" />
          <stop offset=".7" stopColor="#fff" stopOpacity=".08" />
          <stop offset="1" stopColor="#000" stopOpacity=".3" />
        </linearGradient>
        <clipPath id="cupBody">
          <path d="M58 92h184l-22 290a12 12 0 0 1-12 11H92a12 12 0 0 1-12-11z" />
        </clipPath>
      </defs>
      <ellipse cx="150" cy="392" rx="90" ry="8" fill="#000" opacity=".18" />
      <g clipPath="url(#cupBody)">
        <rect x="40" y="80" width="220" height="320" fill={COLORS.cream} />
        <rect x="40" y="170" width="220" height="150" fill={COLORS.espresso} />
        <foreignObject x="40" y="170" width="220" height="150">
          <div style={{ width: '100%', height: '100%', opacity: 0.25 }}>
            <ZelligePattern stroke={COLORS.clay} size={32} />
          </div>
        </foreignObject>
        <rect x="40" y="316" width="220" height="5" fill={COLORS.clay} />
        <rect x="40" y="80" width="220" height="320" fill="url(#cupShade)" />
      </g>
      <Nested variant="badge" x={100} y={196} width={100} colors={REVERSED_COLORS} />
      <rect x="48" y="70" width="204" height="26" rx="8" fill={COLORS.espresso} />
      <rect x="62" y="58" width="176" height="16" rx="6" fill="#3a2820" />
      <rect x="48" y="70" width="204" height="26" rx="8" fill="url(#cupShade)" />
    </svg>
  )
}

function BagMockup() {
  return (
    <svg viewBox="0 0 300 400" className="h-full w-auto" role="img" aria-label="Coffee bag mockup">
      <defs>
        <linearGradient id="bagShade" x1="0" x2="1">
          <stop offset="0" stopColor="#000" stopOpacity=".22" />
          <stop offset=".18" stopColor="#000" stopOpacity="0" />
          <stop offset=".85" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity=".25" />
        </linearGradient>
      </defs>
      <ellipse cx="150" cy="390" rx="110" ry="9" fill="#000" opacity=".18" />
      <path d="M50 40h200l8 340a8 8 0 0 1-8 8H50a8 8 0 0 1-8-8z" fill={COLORS.cedar} />
      <path d="M50 40h200v26H50z" fill="#5a2f1b" />
      <g stroke="#4a2616" strokeWidth="1.2">
        {Array.from({ length: 24 }, (_, i) => (
          <line key={i} x1={54 + i * 8.2} y1={46} x2={54 + i * 8.2} y2={60} />
        ))}
      </g>
      <circle cx="150" cy="92" r="6" fill="#5a2f1b" />
      <rect x="72" y="120" width="156" height="214" rx="6" fill={COLORS.cream} />
      <Nested variant="icon" x={124} y={132} width={52} />
      <text x="150" y="208" textAnchor="middle" fontFamily="Fraunces, serif" fontSize="20" fontWeight="600" fill={COLORS.espresso}>
        Guji, Ethiopia
      </text>
      <text x="150" y="226" textAnchor="middle" fontFamily="Manrope, sans-serif" fontSize="7" fontWeight="700" letterSpacing="1.2" fill={COLORS.cedar}>
        WASHED · 1,950 M · LIGHT ROAST
      </text>
      <line x1="92" y1="240" x2="208" y2="240" stroke={COLORS.espresso} strokeOpacity=".2" />
      <text x="150" y="258" textAnchor="middle" fontFamily="Fraunces, serif" fontStyle="italic" fontSize="12" fill={COLORS.clay}>
        apricot · jasmine · honey
      </text>
      <text x="150" y="300" textAnchor="middle" fontFamily="'Reem Kufi', sans-serif" fontSize="14" fill={COLORS.espresso}>
        قهوة
      </text>
      <text x="150" y="320" textAnchor="middle" fontFamily="Manrope, sans-serif" fontSize="7" fontWeight="700" letterSpacing="1.2" fill={COLORS.espresso}>
        250 G · ROASTED IN ALGIERS
      </text>
      <path d="M50 40h200l8 340a8 8 0 0 1-8 8H50a8 8 0 0 1-8-8z" fill="url(#bagShade)" />
    </svg>
  )
}

export function PackagingSection() {
  return (
    <Section
      id="packaging"
      index="09"
      eyebrow="Packaging"
      title="Carry the arch out the door."
      intro="Take-away cups wear the badge on an espresso sleeve. Retail bags are kraft-brown with a cream label that names the origin, process and tasting notes — in the same order a barista would tell you."
    >
      <div className="grid gap-6 md:grid-cols-2">
        <Reveal>
          <figure className="relative grid h-[420px] place-items-center overflow-hidden rounded-3xl bg-clay/90 p-10 md:h-[520px]">
            <ZelligePattern stroke={COLORS.espresso} opacity={0.08} className="absolute inset-0" />
            <motion.div className="relative h-full" whileHover={{ rotate: -3, y: -6 }} transition={{ type: 'spring', stiffness: 160, damping: 14 }}>
              <CupMockup />
            </motion.div>
            <figcaption className="absolute bottom-5 left-6 text-sm font-semibold text-espresso">12 oz take-away cup</figcaption>
          </figure>
        </Reveal>
        <Reveal delay={0.08}>
          <figure className="relative grid h-[420px] place-items-center overflow-hidden rounded-3xl bg-sand p-10 md:h-[520px] dark:bg-[#2a1d16]">
            <motion.div className="relative h-full" whileHover={{ rotate: 3, y: -6 }} transition={{ type: 'spring', stiffness: 160, damping: 14 }}>
              <BagMockup />
            </motion.div>
            <figcaption className="absolute bottom-5 left-6 text-sm font-semibold text-espresso dark:text-cream">250 g retail bag</figcaption>
          </figure>
        </Reveal>
      </div>
    </Section>
  )
}
