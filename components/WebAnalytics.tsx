'use client'

import { inject, pageview } from '@vercel/analytics'
import { usePathname } from 'next/navigation'
import { useEffect, useRef } from 'react'

const hosts = ['labo-paris.com', 'www.labo-paris.com', 'paris-2026-ia.vercel.app']

function canMeasure() {
  const browser = window as Window & { pbAudienceDisabled?: boolean; doNotTrack?: string }
  const query = new URLSearchParams(location.search)
  if (!hosts.includes(location.hostname) || window !== window.top || query.has('embed') ||
      query.get('audience') === 'off' || browser.pbAudienceDisabled ||
      (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl ||
      [navigator.doNotTrack, browser.doNotTrack].some(v => v === '1' || v === 'yes')) return false

  try {
    // The SDK adds document.referrer independently of the sanitized event URL.
    if (document.referrer) {
      const ref = new URL(document.referrer)
      if (ref.origin !== location.origin && ref.href !== ref.origin + '/') return false
    }
    return localStorage.getItem('pb-audience-optout') !== '1' &&
      localStorage.getItem('pb-audience-opt-out') !== '1'
  } catch {
    return false
  }
}

export default function WebAnalytics({ pages }: { pages: string[] }) {
  const path = usePathname()
  const lastPage = useRef<string | null>(null)
  useEffect(() => {
    if (!pages.includes(path) || !canMeasure()) {
      lastPage.current = null
      return
    }
    if (lastPage.current === path) return
    lastPage.current = path
    inject({
      mode: 'production',
      framework: 'next',
      disableAutoTrack: true,
      beforeSend(event) {
        if (event.type !== 'pageview' || !canMeasure()) return null
        const url = new URL(event.url)
        return pages.includes(url.pathname) ? { ...event, url: location.origin + url.pathname } : null
      },
    })
    pageview({ path, route: path })
  }, [path, pages])
  return null
}
