import { motion } from 'framer-motion'
import { AnimatedMark } from '../brand/Logo'
import { REVERSED_COLORS } from '../brand/logoSvg'
import { ZelligePattern } from '../brand/Pattern'
import { COLORS, BRAND } from '../brand/tokens'
import { Button, Reveal, Section } from '../components/ui'
import { scrollToId } from '../components/Nav'

const ease = [0.22, 1, 0.36, 1] as const

export function Hero() {
  return (
    <header className="relative overflow-hidden pt-28 pb-16 md:pt-36 md:pb-24">
      <div className="mx-auto grid max-w-6xl items-end gap-12 px-5 md:grid-cols-12 md:px-8">
        <div className="md:col-span-7">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="text-xs font-bold uppercase tracking-[0.22em] text-muted"
          >
            Brand guidelines · v1.0 · December 2026
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.1 }}
            className="mt-6 font-display text-[clamp(3.6rem,11vw,8.5rem)] leading-[0.88] font-semibold tracking-[-0.035em]"
          >
            Qahwa
            <br />
            <em className="font-normal text-clay">&amp; Co.</em>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.3 }}
            className="mt-8 max-w-xl text-lg leading-relaxed text-muted md:text-xl"
          >
            A specialty café behind a horseshoe arch in Alger Centre. This is how it looks, sounds and pours — everything a
            designer, barista or printer needs to keep the brand consistent.
          </motion.p>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="mt-10 flex flex-wrap gap-3"
          >
            <Button onClick={() => scrollToId('idea')}>Explore the identity</Button>
            <Button variant="outline" onClick={() => scrollToId('downloads')}>
              Download assets
            </Button>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, ease, delay: 0.15 }}
          className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-t-full bg-espresso md:col-span-5"
        >
          <ZelligePattern stroke={COLORS.cream} opacity={0.07} className="absolute inset-0" />
          <div className="absolute inset-0 grid place-items-center p-14">
            <AnimatedMark colors={REVERSED_COLORS} className="w-full max-w-[220px]" />
          </div>
          <p className="absolute inset-x-0 bottom-8 text-center font-arabic text-2xl text-clay" lang="ar" dir="rtl">
            {BRAND.tagline.ar}
          </p>
        </motion.div>
      </div>

      <Reveal className="mx-auto mt-16 max-w-6xl px-5 md:px-8">
        <dl className="grid grid-cols-2 gap-6 border-t border-line pt-8 text-sm md:grid-cols-4">
          {[
            ['Client', 'Qahwa & Co., Algiers'],
            ['Sector', 'Specialty coffee & pastry'],
            ['Deliverables', 'Identity, stationery, packaging, voice'],
            ['Design', 'El haithem Said Berarma'],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="text-xs font-bold uppercase tracking-[0.18em] text-muted">{k}</dt>
              <dd className="mt-2 font-semibold">{v}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </header>
  )
}

export function Idea() {
  return (
    <Section
      id="idea"
      index="01"
      eyebrow="Brand idea"
      title={
        <>
          The arch is the door of the Kasbah. <em className="font-normal text-clay">The cup is what waits inside.</em>
        </>
      }
    >
      <div className="grid gap-10 md:grid-cols-12">
        <div className="grid gap-8 sm:grid-cols-3 md:col-span-9 md:col-start-4">
          {[
            ['The brief', 'A new specialty café needed an identity that felt as rooted in Algiers as the qahwa served at home, and as precise as a modern espresso bar.'],
            ['The insight', 'Algerians already have a coffee ritual. We didn’t need to import a “third wave” look: we needed to honour the ritual and slow it down.'],
            ['The idea', 'Every visit is a threshold. The horseshoe arch, the zellige star and the warm clay palette turn a coffee stop into a small homecoming.'],
          ].map(([t, b], i) => (
            <Reveal key={t} delay={i * 0.08}>
              <h3 className="font-display text-2xl font-semibold">{t}</h3>
              <p className="mt-3 leading-relaxed text-muted">{b}</p>
            </Reveal>
          ))}
        </div>
        <Reveal className="md:col-span-9 md:col-start-4">
          <ul className="flex flex-wrap gap-2" aria-label="Brand values">
            {['Heritage', 'Craft', 'Warmth', 'Unhurried', 'Trilingual'].map((k) => (
              <li key={k} className="rounded-full border border-line px-4 py-2 text-sm font-semibold">
                {k}
              </li>
            ))}
          </ul>
          <blockquote className="mt-10 border-l-2 border-clay pl-6 text-xl leading-relaxed md:text-2xl">
            <p className="font-display">
              For people in Algiers who want great coffee without the rush, Qahwa &amp; Co. is the neighbourhood café that roasts with
              care and serves it like family.
            </p>
            <footer className="mt-3 text-sm font-semibold text-muted">Positioning statement</footer>
          </blockquote>
        </Reveal>
      </div>
    </Section>
  )
}
