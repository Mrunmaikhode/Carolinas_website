import type { CollectionConfig } from 'payload'

export const ScrollingCard: CollectionConfig = {
  slug: 'scrollingcard',
  access: {
    read: () => true, // Allow anyone to read the collection
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      unique:true,
      label: 'Title',
      admin: {
        description: 'Title',
      },
    },
    {
      name: 'description',
      type: 'textarea',
      required: true,
      label: ' Description',
      admin: {
        description: 'Description',
      },
    },
    {
      name: 'points',
      type: 'array',
      label: 'Add Points',
      admin: {
        description: 'Points',
      },
      fields: [
        {
          name: 'point',
          type: 'text',
          required: true,
        },
      ],
    },
    {
      name: 'ctatext',
      type: 'text',
      label: 'CTA Text',
      admin: {
        description: 'CTA Text',
      },
    },
    {
      name: 'ctalink',
      type: 'text',
      label: 'CTA Link',
      admin: {
        description: 'CTA Link',
      },
    },
  ],
  upload: {
    staticDir: 'public/scrollingcard', // Directory where files will be stored
  },
}
