export const GTM_ID = 'GTM-5KHVPXB9'

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown> | unknown[]>
    gtag?: (...args: unknown[]) => void
  }
}

let gtmLoaded = false

export function isGtmLoaded(): boolean {
  return gtmLoaded
}

export function pushDataLayer(payload: Record<string, unknown>): void {
  if (typeof window === 'undefined') return
  window.dataLayer = window.dataLayer || []
  window.dataLayer.push(payload)
}

export function loadGtm(): void {
  if (typeof window === 'undefined' || gtmLoaded) return
  if (document.getElementById('gtm-script')) {
    gtmLoaded = true
    return
  }

  window.dataLayer = window.dataLayer || []
  if (typeof window.gtag === 'function') {
    window.gtag('js', new Date())
  }

  const script = document.createElement('script')
  script.id = 'gtm-script'
  script.async = true
  script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`
  document.head.appendChild(script)
  gtmLoaded = true
}
