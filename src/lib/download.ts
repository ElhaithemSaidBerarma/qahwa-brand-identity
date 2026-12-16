import { logoSvg, VIEWBOX, type LogoColors, type LogoVariant } from '../brand/logoSvg'
import { COLORS, PALETTE, FONTS } from '../brand/tokens'
import { fmtCmyk, fmtRgb } from './color'

const SUBSET_TEXT = 'Qahwa&Co.SPECIALTYFEALGIRSWMNOD·✦ 0123456789قهوة'
const FONT_CSS_URL =
  'https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,600;1,9..144,400&family=Manrope:wght@700&family=Reem+Kufi:wght@600&display=block&text=' +
  encodeURIComponent(SUBSET_TEXT)

let fontCssCache: Promise<string> | null = null

function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const r = new FileReader()
    r.onload = () => resolve(String(r.result))
    r.onerror = () => reject(r.error)
    r.readAsDataURL(blob)
  })
}

/** Fetch the brand fonts once and inline them, so PNG renders keep the real typefaces. */
function embeddedFontCss(): Promise<string> {
  if (!fontCssCache) {
    fontCssCache = (async () => {
      try {
        let css = await (await fetch(FONT_CSS_URL)).text()
        const urls = Array.from(new Set(Array.from(css.matchAll(/url\((https:[^)]+)\)/g), (m) => m[1])))
        for (const url of urls) {
          const data = await blobToDataUrl(await (await fetch(url)).blob())
          css = css.split(url).join(data)
        }
        return css
      } catch {
        return ''
      }
    })()
  }
  return fontCssCache
}

export function saveBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

export function svgBlob(variant: LogoVariant, colors: LogoColors): Blob {
  return new Blob([logoSvg(variant, colors)], { type: 'image/svg+xml' })
}

export async function pngBlob(variant: LogoVariant, colors: LogoColors, width = 2048, background?: string): Promise<Blob> {
  const fontCss = variant === 'icon' ? undefined : await embeddedFontCss()
  const svg = logoSvg(variant, colors, { fontCss: fontCss || undefined, background })
  const { w, h } = VIEWBOX[variant]
  const height = Math.round((width * h) / w)
  const img = new Image()
  img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg)
  await img.decode()
  // Give embedded fonts a moment to settle inside the SVG image.
  await new Promise((r) => setTimeout(r, 120))
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('Canvas unavailable')
  ctx.drawImage(img, 0, 0, width, height)
  return new Promise((resolve, reject) =>
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('PNG export failed'))), 'image/png'),
  )
}

export function tokensCss(): string {
  const lines = Object.entries(COLORS).map(([k, v]) => `  --qc-${k}: ${v};`)
  return `/* Qahwa & Co. design tokens */\n:root {\n${lines.join('\n')}\n  --qc-font-display: '${FONTS.display.family}', ${FONTS.display.fallback};\n  --qc-font-text: '${FONTS.text.family}', ${FONTS.text.fallback};\n  --qc-font-arabic: '${FONTS.arabic.family}', ${FONTS.arabic.fallback};\n}\n`
}

export function tokensJson(): string {
  return JSON.stringify(
    {
      color: Object.fromEntries(
        PALETTE.map((s) => [s.token, { name: s.name, hex: COLORS[s.token], rgb: fmtRgb(COLORS[s.token]), cmyk: fmtCmyk(COLORS[s.token]), role: s.role }]),
      ),
      font: FONTS,
    },
    null,
    2,
  )
}

export async function downloadAll(colorways: { id: string; colors: LogoColors }[]) {
  const { default: JSZip } = await import('jszip')
  const zip = new JSZip()
  const variants: LogoVariant[] = ['primary', 'badge', 'icon']
  for (const cw of colorways) {
    for (const v of variants) {
      zip.file(`svg/qahwa-${v}-${cw.id}.svg`, logoSvg(v, cw.colors))
      zip.file(`png/qahwa-${v}-${cw.id}.png`, await pngBlob(v, cw.colors, 1600))
    }
  }
  zip.file('tokens/qahwa-tokens.css', tokensCss())
  zip.file('tokens/qahwa-tokens.json', tokensJson())
  zip.file(
    'README.txt',
    'Qahwa & Co. — brand assets\n\nSVG files reference Google Fonts (Fraunces, Manrope, Reem Kufi). For print, open in a vector editor and outline the text.\nPNG files are 1600px wide with transparent backgrounds.\n\nQahwa & Co. is a fictional brand created for a portfolio case study.\n',
  )
  saveBlob(await zip.generateAsync({ type: 'blob' }), 'qahwa-brand-assets.zip')
}
