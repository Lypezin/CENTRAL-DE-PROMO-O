'use client'

import { useEffect } from 'react'

export default function RankingThemeForcer() {
  useEffect(() => {
    const forceRankingEvent = new CustomEvent('force_theme_change', { detail: 'ranking' })
    window.dispatchEvent(forceRankingEvent)

    return () => {
      const restoreThemeEvent = new CustomEvent('force_theme_change', { detail: null })
      window.dispatchEvent(restoreThemeEvent)
    }
  }, [])

  return null
}
