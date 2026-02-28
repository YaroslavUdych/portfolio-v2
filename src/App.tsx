import { type FC, lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { Toaster } from 'sonner'

import { Footer } from '@/components/layout/footer/Footer'
import { Header } from '@/components/layout/header/Header'
import { MobileNavBar } from '@/components/layout/mobile-nav-bar/MobileNavBar'
import { Hero } from '@/components/sections/hero/Hero'
import { GridPattern } from '@/components/ui/grid-pattern/GridPattern'
import { useScreenBreakpoint } from '@/hooks/useScreenBreakpoint'
import { useTheme } from '@/hooks/useTheme'

const Work = lazy(() => import('@/components/sections/work/Work').then((m) => ({ default: m.Work })))
const Skills = lazy(() => import('@/components/sections/skills/Skills').then((m) => ({ default: m.Skills })))
const Contacts = lazy(() => import('@/components/sections/contacts/Contacts').then((m) => ({ default: m.Contacts })))

type LazySectionProps = {
  children: React.ReactNode
  /** how early to start loading before user reaches section */
  rootMargin?: string
  /** optional minimum height placeholder to reduce layout shifts */
  minHeight?: number | string
}

/**
 * Renders children only when wrapper is near/in viewport.
 * This prevents React.lazy imports from being fetched on initial render.
 */
const LazySection: FC<LazySectionProps> = ({ children, rootMargin = '600px 0px', minHeight = 200 }) => {
  const ref = useRef<HTMLDivElement | null>(null)
  const [shouldRender, setShouldRender] = useState(false)

  useEffect(() => {
    if (shouldRender) return
    const el = ref.current
    if (!el) return

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShouldRender(true)
          io.disconnect()
        }
      },
      { root: null, rootMargin, threshold: 0.01 },
    )

    io.observe(el)
    return () => io.disconnect()
  }, [rootMargin, shouldRender])

  return (
    <div
      ref={ref}
      style={{ width: '100%', minHeight: shouldRender ? undefined : minHeight }}
    >
      {shouldRender ? children : null}
    </div>
  )
}

const SectionFallback: FC = () => (
  <div
    style={{ width: '100%', padding: '2rem 0', opacity: 0.6 }}
    aria-hidden='true'
  >
    {/* lightweight placeholder */}
  </div>
)

export const App: FC = () => {
  const isMobile = useScreenBreakpoint(768)
  const { theme, toggleTheme } = useTheme()

  const mainStyle = useMemo(
    () => ({
      display: 'flex',
      flexDirection: 'column' as const,
      alignItems: 'center',
      justifyContent: 'center',
      width: '100%',
    }),
    [],
  )

  return (
    <>
      <Toaster
        position='top-center'
        closeButton
        toastOptions={{
          duration: 3000,
          style: {
            background: 'var(--color-dropdown-bg)',
            color: 'var(--color-text-primary)',
            fontFamily: 'var(--font-body)',
            fontSize: 'var(--fs-caption)',
            fontWeight: '600',
            border: 'none',
            boxShadow: 'var(--box-shadow-button)',
            padding: '1.2rem',
          },
        }}
      />

      <GridPattern />

      {!isMobile ? (
        <Header
          theme={theme}
          handleToggleTheme={toggleTheme}
        />
      ) : (
        <MobileNavBar />
      )}

      <main style={mainStyle}>
        <Hero />

        <LazySection
          rootMargin='400px 0px'
          minHeight={520}
        >
          <Suspense fallback={<SectionFallback />}>
            <Work />
          </Suspense>
        </LazySection>

        <LazySection
          rootMargin='400px 0px'
          minHeight={520}
        >
          <Suspense fallback={<SectionFallback />}>
            <Skills />
          </Suspense>
        </LazySection>

        <LazySection
          rootMargin='400px 0px'
          minHeight={420}
        >
          <Suspense fallback={<SectionFallback />}>
            <Contacts />
          </Suspense>
        </LazySection>
      </main>

      <Footer />
    </>
  )
}
