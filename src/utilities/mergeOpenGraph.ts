import type { Metadata } from 'next'
import { getServerSideURL } from './getURL'

const defaultOpenGraph: Metadata['openGraph'] = {
  type: 'website',
  description:
    'Clinica Stomatologică Opran — Estetică dentară, implantologie și laborator propriu în București (din 2000).',
  images: [
    {
      url: `${getServerSideURL()}/images/clinic/opran-og.jpg`,
    },
  ],
  siteName: 'Clinica Stomatologică Opran',
  title: 'Clinica Stomatologică Opran | București — Est. 2000',
}

export const mergeOpenGraph = (og?: Metadata['openGraph']): Metadata['openGraph'] => {
  return {
    ...defaultOpenGraph,
    ...og,
    images: og?.images ? og.images : defaultOpenGraph.images,
  }
}
