import type { CollectionConfig } from 'payload'

export const Startups: CollectionConfig = {
  slug: 'startups',
  access: {
    read: () => true, // Allow anyone to read the collection
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      unique:true,
      label: 'Startup Title',
      admin: {
        description: 'Title for Startup.',
      },
    },
    {
      name: 'path',
      type: 'text',
      defaultValue: "",
      label: 'Path to redirect on page',
      admin: {
        description: 'path for Startup.',
      },
    },
    {
      name: 'description',
      type: 'textarea',
      required: true,
      label: 'Startup Description',
      admin: {
        description: 'Description for Startup.',
      },
    },
  ],
  upload: {
    staticDir: 'public/startup', // Directory where files will be stored
  },
}
