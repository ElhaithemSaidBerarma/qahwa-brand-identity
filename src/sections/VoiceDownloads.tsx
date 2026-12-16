import { useState } from 'react'
import { Logo } from '../brand/Logo'
import { DEFAULT_COLORS, REVERSED_COLORS, type LogoColors, type LogoVariant } from '../brand/logoSvg'
import { BRAND, COLORS, VOICE } from '../brand/tokens'
import { Button, Reveal, Section, useToast } from '../components/ui'
import { downloadAll, pngBlob, saveBlob, svgBlob, tokensCss, tokensJson } from '../lib/download'

export function VoiceSection() {
  const [lang, setLang] = useState<'en' | 'fr' | 'ar'>('fr')
  return (
    <Section
      id="voice"
      index="10"
      eyebrow="Tone of voice"
      title={
        <>
          Talk like a good barista. <em className="font-normal text-clay">Not a brochure.</em>
        </>
      }
      intro={VOICE.summary}
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {VOICE.principles.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.05}>
            <article className="h-full rounded-3xl bg-surface p-6 ring-1 ring-line">
              <p className="font-display text-4xl text-clay">0{i + 1}</p>
              <h3 className="mt-4 text-lg font-bold">{p.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{p.body}</p>
            </article>
          </Reveal>
        ))}
      </div>

      <div className="mt-10 grid gap-4 md:grid-cols-2">
        <Reveal>
          <div className="h-full rounded-3xl bg-teal p-6 text-cream md:p-8">
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-cream/80">We say</h3>
            <ul className="mt-5 space-y-3">
              {VOICE.weSay.map((s) => (
                <li key={s} className="font-display text-xl md:text-2xl">
                  “{s}”
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
        <Reveal delay={0.06}>
          <div className="h-full rounded-3xl p-6 ring-1 ring-line md:p-8">
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-muted">We avoid</h3>
            <ul className="mt-5 space-y-3">
              {VOICE.weAvoid.map((s) => (
                <li key={s} className="font-display text-xl text-muted line-through decoration-clay/70 md:text-2xl">
                  “{s}”
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>

      <Reveal className="mt-10">
        <div className="rounded-3xl bg-espresso p-6 text-cream md:p-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h3 className="font-display text-2xl font-semibold">Tagline in three languages</h3>
            <div role="tablist" aria-label="Language" className="flex rounded-full bg-cream/10 p-1">
              {(['fr', 'en', 'ar'] as const).map((l) => (
                <button
                  key={l}
                  role="tab"
                  type="button"
                  aria-selected={lang === l}
                  onClick={() => setLang(l)}
                  className={`rounded-full px-4 py-1.5 text-sm font-bold uppercase transition-colors ${lang === l ? 'bg-cream text-espresso' : 'text-cream/80 hover:text-cream'}`}
                >
                  {l}
                </button>
              ))}
            </div>
          </div>
          <p
            key={lang}
            lang={lang}
            dir={lang === 'ar' ? 'rtl' : 'ltr'}
            className={`mt-8 text-4xl leading-tight md:text-6xl ${lang === 'ar' ? 'font-arabic' : 'font-display italic'}`}
          >
            {BRAND.tagline[lang]}
          </p>
          <div className="mt-10 grid gap-6 border-t border-cream/15 pt-6 text-sm sm:grid-cols-3">
            <div>
              <p className="font-bold uppercase tracking-[0.14em] text-cream/80">Menu board</p>
              <p className="mt-2 font-display text-lg">Café du jour — ask us where it grew.</p>
            </div>
            <div>
              <p className="font-bold uppercase tracking-[0.14em] text-cream/80">Instagram</p>
              <p className="mt-2 font-display text-lg">New on the bar: a Guji that tastes like apricot jam. Come slow.</p>
            </div>
            <div>
              <p className="font-bold uppercase tracking-[0.14em] text-cream/80">Receipt footer</p>
              <p className="mt-2 font-display text-lg">Saha, and see you tomorrow at 7:30.</p>
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  )
}

const COLORWAYS: { id: string; label: string; colors: LogoColors; preview: string }[] = [
  { id: 'espresso', label: 'Espresso', colors: DEFAULT_COLORS, preview: COLORS.cream },
  { id: 'reversed', label: 'Reversed', colors: REVERSED_COLORS, preview: COLORS.espresso },
]

const VARIANTS: { id: LogoVariant; label: string }[] = [
  { id: 'primary', label: 'Primary lock-up' },
  { id: 'badge', label: 'Badge' },
  { id: 'icon', label: 'Icon' },
]

export function DownloadsSection() {
  const toast = useToast()
  const [busy, setBusy] = useState<string | null>(null)

  async function run(key: string, fn: () => Promise<void> | void) {
    if (busy) return
    setBusy(key)
    try {
      await fn()
      toast('Download started')
    } catch {
      toast('Something went wrong — please try again')
    } finally {
      setBusy(null)
    }
  }

  return (
    <Section
      id="downloads"
      index="11"
      eyebrow="Downloads"
      title="Everything, ready to use."
      intro="Vector SVG for screens and print, transparent PNG at 2048 px, and design tokens for developers. Need it all? Grab the zip."
    >
      <Reveal className="mb-8 flex flex-wrap gap-3">
        <Button onClick={() => run('zip', () => downloadAll(COLORWAYS))}>{busy === 'zip' ? 'Packing…' : 'Download all (.zip)'}</Button>
        <Button variant="outline" onClick={() => run('css', () => saveBlob(new Blob([tokensCss()], { type: 'text/css' }), 'qahwa-tokens.css'))}>
          Tokens · CSS
        </Button>
        <Button variant="outline" onClick={() => run('json', () => saveBlob(new Blob([tokensJson()], { type: 'application/json' }), 'qahwa-tokens.json'))}>
          Tokens · JSON
        </Button>
      </Reveal>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {COLORWAYS.flatMap((cw) =>
          VARIANTS.map((v) => {
            const key = `${v.id}-${cw.id}`
            return (
              <Reveal as="li" key={key}>
                <div className="overflow-hidden rounded-3xl bg-surface ring-1 ring-line">
                  <div className="grid h-44 place-items-center p-8" style={{ background: cw.preview }}>
                    <Logo variant={v.id} colors={cw.colors} className="max-h-28 w-full" label="" />
                  </div>
                  <div className="flex items-center justify-between gap-2 p-4">
                    <div>
                      <p className="font-semibold">{v.label}</p>
                      <p className="text-sm text-muted">{cw.label}</p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => run(key + 'svg', () => saveBlob(svgBlob(v.id, cw.colors), `qahwa-${key}.svg`))}
                        className="rounded-full border border-line px-3 py-1.5 text-xs font-bold hover:border-ink"
                        aria-label={`Download ${v.label} ${cw.label} as SVG`}
                      >
                        SVG
                      </button>
                      <button
                        type="button"
                        onClick={() => run(key + 'png', async () => saveBlob(await pngBlob(v.id, cw.colors), `qahwa-${key}.png`))}
                        className="rounded-full bg-ink px-3 py-1.5 text-xs font-bold text-bg hover:bg-clay hover:text-espresso"
                        aria-label={`Download ${v.label} ${cw.label} as PNG`}
                      >
                        {busy === key + 'png' ? '…' : 'PNG'}
                      </button>
                    </div>
                  </div>
                </div>
              </Reveal>
            )
          }),
        )}
      </ul>
    </Section>
  )
}

export function Footer() {
  return (
    <footer className="border-t border-line bg-espresso text-cream">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-12 md:px-8">
        <div className="md:col-span-6">
          <Logo variant="primary" colors={REVERSED_COLORS} className="w-full max-w-sm" label="Qahwa & Co." />
          <p className="mt-6 max-w-md text-sm leading-relaxed text-cream/80">
            Qahwa &amp; Co. is a fictional café created for a brand identity case study. Any resemblance to a real business is
            coincidental.
          </p>
        </div>
        <div className="text-sm md:col-span-3">
          <p className="font-bold uppercase tracking-[0.16em] text-cream/80">Visit</p>
          <p className="mt-3">{BRAND.address}</p>
          <p className="mt-1 text-cream/80">{BRAND.hours}</p>
        </div>
        <div className="text-sm md:col-span-3">
          <p className="font-bold uppercase tracking-[0.16em] text-cream/80">Identity by</p>
          <p className="mt-3">El haithem Said Berarma</p>
          <a className="mt-1 inline-block text-saffron underline-offset-4 hover:underline" href="https://github.com/ElhaithemSaidBerarma">
            github.com/ElhaithemSaidBerarma
          </a>
        </div>
      </div>
    </footer>
  )
}
