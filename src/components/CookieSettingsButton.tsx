'use client'

import React from 'react'

export const CookieSettingsButton: React.FC<{ label: string }> = ({ label }) => {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new CustomEvent('opran:open-cookie-settings'))}
      className="hover:text-white transition-colors underline underline-offset-4 text-left"
    >
      {label}
    </button>
  )
}
