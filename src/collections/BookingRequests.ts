import type { CollectionConfig } from 'payload'
import { authenticated } from '../access/authenticated'

/**
 * Persisted appointment and video consultation requests submitted from /[locale]/programari.
 * Admin-only access; public submissions enter via the validated /api/booking-requests endpoint.
 */
export const BookingRequests: CollectionConfig = {
  slug: 'booking-requests',
  admin: {
    defaultColumns: ['patientName', 'consultationType', 'specialty', 'preferredDate', 'status'],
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
      name: 'consultationType',
      type: 'select',
      required: true,
      options: [
        { label: 'Vizită în clinică', value: 'clinic' },
        { label: 'Consultație video online', value: 'video' },
      ],
    },
    {
      name: 'specialty',
      type: 'text',
      required: true,
    },
    {
      name: 'doctor',
      type: 'text',
      required: true,
    },
    {
      name: 'preferredDate',
      type: 'text',
      required: true,
    },
    {
      name: 'preferredSlot',
      type: 'text',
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
        { label: 'Confirmată de recepție', value: 'confirmed' },
        { label: 'Finalizată', value: 'completed' },
        { label: 'Anulată', value: 'cancelled' },
      ],
    },
  ],
  timestamps: true,
}
