/** Qahwa & Co. icon set: 24px grid, 1.75 stroke, round caps and joins. */
export interface BrandIcon {
  id: string
  label: string
  paths: string[]
}

export const ICONS: BrandIcon[] = [
  { id: 'cup', label: 'Coffee', paths: ['M5 10h11v3.5A5.5 5.5 0 0 1 10.5 19 5.5 5.5 0 0 1 5 13.5z', 'M16 11.5h1.5a2.5 2.5 0 0 1 0 5H16', 'M4 21h14', 'M9 3.5c-.9 1 .9 2 0 3.5', 'M12.5 3.5c-.9 1 .9 2 0 3.5'] },
  { id: 'bean', label: 'Beans', paths: ['M12 3.5c4.4 0 7.5 3.8 7.5 8.5S16.4 20.5 12 20.5 4.5 16.7 4.5 12 7.6 3.5 12 3.5z', 'M12 3.5c-2.4 3-2.4 6 0 8.5s2.4 5.5 0 8.5'] },
  { id: 'cezve', label: 'Djezva', paths: ['M6.5 9h9l-1.2 9.2A2 2 0 0 1 12.3 20H9.7a2 2 0 0 1-2-1.8z', 'M15.5 10.5l5-2.5', 'M5.5 9h11', 'M10 6c-.7-.9.7-1.6 0-2.5', 'M12.5 6c-.7-.9.7-1.6 0-2.5'] },
  { id: 'pourover', label: 'Pour-over', paths: ['M4.5 5h15l-5 8h-5z', 'M10 13v2.5h4V13', 'M7 15.5h10v4a1.5 1.5 0 0 1-1.5 1.5h-7A1.5 1.5 0 0 1 7 19.5z', 'M17 17h1.5a1.5 1.5 0 0 1 0 3H17'] },
  { id: 'mint', label: 'Mint tea', paths: ['M6 9h10l-1 9.5A2 2 0 0 1 13 20.3H9a2 2 0 0 1-2-1.8z', 'M5.5 9h11', 'M13.5 3.5c3 0 4.5 1.8 4.5 4.5-2.8 0-4.5-1.6-4.5-4.5z', 'M13.5 3.5L11 7'] },
  { id: 'croissant', label: 'Pastry', paths: ['M3.5 14.5c1.5-5 5-8 8.5-8s7 3 8.5 8', 'M3.5 14.5c2 1.5 4 1.5 5 0l1.2-4', 'M20.5 14.5c-2 1.5-4 1.5-5 0l-1.2-4', 'M9.7 10.5L12 6.5l2.3 4', 'M8.7 14.5c1 1.6 5.6 1.6 6.6 0'] },
  { id: 'pin', label: 'Location', paths: ['M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z', 'M12 7.5l1 1.5 1.7-.3-.3 1.7 1.5 1-1.5 1 .3 1.7-1.7-.3-1 1.5-1-1.5-1.7.3.3-1.7-1.5-1 1.5-1-.3-1.7 1.7.3z'] },
  { id: 'clock', label: 'Hours', paths: ['M12 3.5a8.5 8.5 0 1 1 0 17 8.5 8.5 0 0 1 0-17z', 'M12 7.5V12l3 2'] },
  { id: 'bag', label: 'Take-away', paths: ['M5 8h14l-1.2 11.2A2 2 0 0 1 15.8 21H8.2a2 2 0 0 1-2-1.8z', 'M9 10V6.5a3 3 0 0 1 6 0V10'] },
  { id: 'arch', label: 'Visit us', paths: ['M6 21v-9.5a6 6 0 1 1 12 0V21', 'M3.5 21h17', 'M12 7.8l.8 1.2 1.4-.3-.3 1.4 1.2.8-1.2.8.3 1.4-1.4-.3-.8 1.2-.8-1.2-1.4.3.3-1.4-1.2-.8 1.2-.8-.3-1.4 1.4.3z'] },
  { id: 'wifi', label: 'Wi-Fi', paths: ['M3 9.5a13 13 0 0 1 18 0', 'M6 12.8a8.5 8.5 0 0 1 12 0', 'M9 16a4 4 0 0 1 6 0', 'M12 19.5h.01'] },
  { id: 'heart', label: 'Loyalty', paths: ['M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z'] },
]

export function iconSvgString(icon: BrandIcon, color = 'currentColor'): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${icon.paths
    .map((d) => `<path d="${d}"/>`)
    .join('')}</svg>`
}

export function Icon({ icon, className, title }: { icon: BrandIcon; className?: string; title?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      {icon.paths.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  )
}
