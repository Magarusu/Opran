import type { CollectionConfig } from 'payload'
import { authenticated } from '../access/authenticated'

/**
 * Persisted contact messages submitted from /[locale]/contact.
 * Admin-only access; public submissions enter via the validated /api/contact-messages endpoint.
 */
export const ContactMessages: CollectionConfig = {
  slug: 'contact-messages',
  admin: {
    defaultColumns: ['senderName', 'subject', 'email', 'locale', 'status'],
    useAsTitle: 'subject',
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
      name: 'senderName',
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
    },
    {
      name: 'subject',
      type: 'text',
      required: true,
    },
    {
      name: 'message',
      type: 'textarea',
      required: true,
    },
    {
      name: 'locale',
      type: 'select',
      defaultValue: 'ro',
      options: [
        { label: 'RO', value: 'ro' },
        { label: 'EN', value: 'en' },
        { label: 'FR', value: 'fr' },
      ],
    },
    {
      name: 'gdprConsent',
      type: 'checkbox',
      required: true,
    },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'new',
      options: [
        { label: 'Nou', value: 'new' },
        { label: 'Răspuns', value: 'replied' },
        { label: 'Arhivat', value: 'archived' },
      ],
    },
  ],
}
