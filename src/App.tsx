import { LazyMotion, MotionConfig, domAnimation } from 'framer-motion'
import { Navigate, Route, Routes } from 'react-router-dom'
import { Nav } from './components/Nav'
import { ToastProvider, useTheme } from './components/ui'
import { Hero, Idea } from './sections/Hero'
import { ClearSpaceSection, LogoSection, MisuseSection } from './sections/LogoSections'
import { ColorSection, TypeSection } from './sections/ColorType'
import { IconsSection, PackagingSection, StationerySection } from './sections/Applications'
import { DownloadsSection, Footer, VoiceSection } from './sections/VoiceDownloads'

function Guidelines() {
  const [theme, toggleTheme] = useTheme()
  return (
    <>
      <a href="#main" onClick={(e) => { e.preventDefault(); document.getElementById('main')?.focus() }} className="sr-only z-50 rounded bg-ink px-4 py-2 text-bg focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
        Skip to content
      </a>
      <Nav theme={theme} onToggleTheme={toggleTheme} />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Idea />
        <LogoSection />
        <ClearSpaceSection />
        <MisuseSection />
        <ColorSection />
        <TypeSection />
        <IconsSection />
        <StationerySection />
        <PackagingSection />
        <VoiceSection />
        <DownloadsSection />
      </main>
      <Footer />
    </>
  )
}

export default function App() {
  return (
    <LazyMotion features={domAnimation} strict>
    <MotionConfig reducedMotion="user">
      <ToastProvider>
        <Routes>
          <Route path="/" element={<Guidelines />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </ToastProvider>
    </MotionConfig>
    </LazyMotion>
  )
}
