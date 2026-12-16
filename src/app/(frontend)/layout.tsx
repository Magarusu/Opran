import type { Metadata } from 'next'
import { cn } from '@/utilities/ui'
import { GeistMono } from 'geist/font/mono'
import { GeistSans } from 'geist/font/sans'
import { Lora, Plus_Jakarta_Sans } from 'next/font/google'
import React from 'react'
import { Providers } from '@/providers'
import { InitTheme } from '@/providers/Theme/InitTheme'
import { mergeOpenGraph } from '@/utilities/mergeOpenGraph'
import './globals.css'
import { getServerSideURL } from '@/utilities/getURL'

const lora = Lora({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap',
})

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
})

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      className={cn(lora.variable, jakarta.variable, GeistSans.variable, GeistMono.variable)}
      lang="ro"
      suppressHydrationWarning
    >
      <head>
        <InitTheme />
        <link href="/favicon.ico" rel="icon" sizes="32x32" />
        <link href="/brand/sigla-opran-color.svg" rel="icon" type="image/svg+xml" />
      </head>
      <body className="bg-[#FAF9F6] text-[#182320] antialiased selection:bg-[#DCECE4] selection:text-[#133A2E]">
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}

export const metadata: Metadata = {
  metadataBase: new URL(getServerSideURL()),
  title: 'Clinica Stomatologică Opran | București — Est. 2000',
  description:
    'Tratamente stomatologice personalizate, implantologie, estetică dentară și laborator propriu în București. Proiect cofinanțat UE MySMIS 339392.',
  openGraph: mergeOpenGraph(),
}
