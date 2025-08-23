import type { CollectionConfig } from 'payload'

export const Solutions: CollectionConfig = {
  slug: 'solutions',
  access: {
    read: () => true, // Allow anyone to read the collection
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      label: 'Solution Sub-Page Title',
      admin: {
        description: 'Solution Sub-Page Title.',
      },
    },
    {
      name: 'description',
      type: 'textarea',
      required: true,
      label: 'Solution Sub-Page Description',
      admin: {
        description: 'Solution Sub-Page Description.',
      },
    },
  ],
}
