import type { CollectionConfig } from 'payload'

export const Metadata: CollectionConfig = {
  slug: 'metadata',
  access: {
    read: () => true, // Allow anyone to read the collection
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      label: 'Meta Title',
      admin: {
        description: 'Title for SEO and sharing purposes.',
      },
    },
    {
      name: 'description',
      type: 'textarea',
      required: true,
      label: 'Meta Description',
      admin: {
        description: 'Description for SEO and social media sharing.',
      },
    },
    {
      name: 'keywords',
      type: 'array',
      label: 'Meta Keywords',
      admin: {
        description: 'Comma-separated keywords for SEO.',
      },
      fields: [
        {
          name: 'keyword',
          type: 'text',
          required: true,
        },
      ],
    },
  ],
}
