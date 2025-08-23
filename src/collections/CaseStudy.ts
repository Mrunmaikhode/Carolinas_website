import type { CollectionConfig } from 'payload'

export const CaseStudy: CollectionConfig = {
  slug: 'casestudy',
  access: {
    read: () => true, // Allow anyone to read the collection
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      label: 'CaseStudy Title',
      admin: {
        description: 'CaseStudy Page Title.',
      },
    },
    {
      name: 'description',
      type: 'textarea',
      required: true,
      label: 'CaseStudy Description',
      admin: {
        description: 'CaseStudy Page Description.',
      },
    },
  ],
}
