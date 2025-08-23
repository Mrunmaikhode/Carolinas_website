import type { CollectionConfig } from 'payload'

export const ServiceSection: CollectionConfig = {
  slug: 'servicesection',
  access: {
    read: () => true, // Allow anyone to read the collection
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      unique:true,
      label: 'Service Title',
      admin: {
        description: 'Title for Service.',
      },
    },
    {
      name: 'description',
      type: 'textarea',
      required: true,
      label: 'Service Description',
      admin: {
        description: 'Description for Service.',
      },
    },
    {
      name: 'services',
      type: 'array',
      label: 'Add  Sub-Services',
      admin: {
        description: 'Service Services.',
      },
      fields: [
        {
          name: 'services',
          type: 'text',
          required: true,
        },
      ],
    },
  ],
  upload: {
    staticDir: 'public/servicesection', // Directory where files will be stored
  },
}
