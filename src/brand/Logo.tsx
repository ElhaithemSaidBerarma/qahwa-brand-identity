import type { CSSProperties } from 'react'
import { motion } from 'framer-motion'
import { ICON_PATHS, VIEWBOX, logoInner, DEFAULT_COLORS, type LogoColors, type LogoVariant } from './logoSvg'

interface LogoProps {
  variant?: LogoVariant
  colors?: LogoColors
  className?: string
  label?: string
  style?: CSSProperties
}

/** Renders the brand logo from the shared SVG builder. */
export function Logo({ variant = 'primary', colors = DEFAULT_COLORS, className, label = 'Qahwa & Co. logo', style }: LogoProps) {
  const { w, h } = VIEWBOX[variant]
  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      className={className}
      style={style}
      role={label ? 'img' : undefined}
      aria-hidden={label ? undefined : true}
      aria-label={label || undefined}
      dangerouslySetInnerHTML={{ __html: logoInner(variant, colors) }}
    />
  )
}

/** Icon mark that draws itself in: arch → cup → steam → star. */
export function AnimatedMark({ colors = DEFAULT_COLORS, className }: { colors?: LogoColors; className?: string }) {
  const draw = (delay: number, duration = 1.1) => ({
    initial: { pathLength: 0, opacity: 0 },
    animate: { pathLength: 1, opacity: 1 },
    transition: { pathLength: { delay, duration, ease: [0.65, 0, 0.35, 1] as const }, opacity: { delay, duration: 0.01 } },
  })
  const p = ICON_PATHS
  return (
    <svg viewBox="0 0 120 120" className={className} role="img" aria-label="Qahwa & Co. icon">
      <g fill="none" stroke={colors.ink} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round">
        <motion.path d={p.arch} {...draw(0.1, 1.4)} />
        <motion.path d={p.saucer} {...draw(1.1, 0.5)} />
        <motion.path d={p.handle} {...draw(1.3, 0.5)} />
      </g>
      <motion.path
        d={p.cup}
        fill={colors.ink}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.1, duration: 0.6 }}
      />
      <g fill="none" stroke={colors.accent} strokeWidth={4} strokeLinecap="round">
        <motion.path d={p.steamLeft} {...draw(1.7, 0.8)} />
        <motion.path d={p.steamRight} {...draw(1.9, 0.8)} />
      </g>
      <motion.path
        d={p.star}
        fill={colors.accent}
        style={{ transformOrigin: '60px 47px' }}
        initial={{ scale: 0, rotate: -90 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ delay: 2.2, type: 'spring', stiffness: 180, damping: 14 }}
      />
    </svg>
  )
}
