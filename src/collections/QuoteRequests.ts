import type { CollectionConfig } from 'payload'
import { authenticated } from '../access/authenticated'

/**
 * Persisted cost-estimate requests submitted from /[locale]/calculator-costuri.
 * Admin-only access; public submissions enter via the validated /api/quote-requests endpoint.
 */
export const QuoteRequests: CollectionConfig = {
  slug: 'quote-requests',
  admin: {
    defaultColumns: ['patientName', 'mode', 'estimatedTotalRon', 'locale', 'status'],
    useAsTitle: 'patientName',
  },
  access: {
    create: authenticated,
    delete: authenticated,
    read: authenticated,
    update: authenticated,
  },
  fields: [
    {
      name: 'referenceCode',
      type: 'text',
      required: true,
      index: true,
    },
    {
      name: 'mode',
      type: 'select',
      required: true,
      options: [
        { label: 'Pornind de la nevoie', value: 'by_need' },
        { label: 'Selectare pe proceduri', value: 'by_procedure' },
      ],
    },
    {
      name: 'selectedNeed',
      type: 'text',
    },
    {
      name: 'itemsJson',
      type: 'textarea',
      required: true,
    },
    {
      name: 'estimatedTotalRon',
      type: 'number',
      required: true,
    },
    {
      name: 'estimatedTotalEur',
      type: 'number',
      required: true,
    },
    {
      name: 'patientName',
      type: 'text',
      required: true,
    },
    {
      name: 'email',
      type: 'email',
      required: true,
    },
    {
      name: 'phone',
      type: 'text',
      required: true,
    },
    {
      name: 'locale',
      type: 'select',
      required: true,
      options: ['ro', 'en', 'fr'],
      defaultValue: 'ro',
    },
    {
      name: 'notes',
      type: 'textarea',
    },
    {
      name: 'gdprConsent',
      type: 'checkbox',
      required: true,
      defaultValue: false,
    },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'new',
      options: [
        { label: 'Nouă', value: 'new' },
        { label: 'Evaluare transmisă', value: 'reviewed' },
        { label: 'Arhivată', value: 'archived' },
      ],
    },
  ],
  timestamps: true,
}
