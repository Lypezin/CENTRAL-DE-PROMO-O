'use client'

import { useEffect, useState } from 'react'
import { SITE_THEME_CHANGE_EVENT, normalizeSiteTheme, type SiteTheme } from '@/lib/siteTheme'

type ActiveBackgroundTheme = SiteTheme | 'ranking'

interface DynamicBackgroundProps {
  temaAtivo: SiteTheme
}

/** Slow, composited light movement behind the content. */
function ThemeBackground({ theme }: { theme: ActiveBackgroundTheme }) {
  const gradient = theme === 'ninja'
    ? 'radial-gradient(ellipse at 76% 8%, rgba(44,103,234,0.18) 0%, transparent 68%)'
    : theme === 'ranking'
      ? 'radial-gradient(ellipse at 74% 8%, rgba(245,158,11,0.22) 0%, rgba(44,103,234,0.10) 45%, transparent 72%)'
      : 'radial-gradient(ellipse at 76% 8%, rgba(78,128,237,0.12), transparent 68%)'

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#07132c]" aria-hidden="true">
      <div className="absolute inset-0 opacity-40" style={{ background: gradient }} />
      <div className="site-backdrop-glow site-backdrop-glow-left" aria-hidden="true" />
      <div className="site-backdrop-glow site-backdrop-glow-right" aria-hidden="true" />
      <div className="site-backdrop-arena" aria-hidden="true" />
      <div className="site-backdrop-beam" aria-hidden="true" />
      <div className="site-backdrop-light" aria-hidden="true" />
    </div>
  )
}

export default function DynamicBackground({ temaAtivo }: DynamicBackgroundProps) {
  const [siteThemeOverride, setSiteThemeOverride] = useState<SiteTheme | null>(null)
  const [forcedTheme, setForcedTheme] = useState<'ninja' | 'ranking' | null>(null)

  useEffect(() => {
    const handleForceTheme = (e: Event) => {
      const customEvent = e as CustomEvent<unknown>
      setForcedTheme(customEvent.detail === 'ninja' || customEvent.detail === 'ranking' ? customEvent.detail : null)
    }
    const handleSiteTheme = (e: Event) => {
      const customEvent = e as CustomEvent<unknown>
      setSiteThemeOverride(normalizeSiteTheme(customEvent.detail))
    }

    window.addEventListener('force_theme_change', handleForceTheme)
    window.addEventListener(SITE_THEME_CHANGE_EVENT, handleSiteTheme)
    return () => {
      window.removeEventListener('force_theme_change', handleForceTheme)
      window.removeEventListener(SITE_THEME_CHANGE_EVENT, handleSiteTheme)
    }
  }, [])

  const currentTheme: ActiveBackgroundTheme = forcedTheme || siteThemeOverride || normalizeSiteTheme(temaAtivo)

  useEffect(() => {
    document.body.classList.remove('tema-copa', 'tema-raios', 'tema-ninja', 'tema-ranking')
    if (currentTheme === 'ninja') {
      document.body.classList.add('tema-ninja')
    } else if (currentTheme === 'ranking') {
      document.body.classList.add('tema-ranking')
    } else {
      document.body.classList.add('tema-raios')
    }
  }, [currentTheme])

  return <ThemeBackground theme={currentTheme} />
}
