import type { CollectionConfig } from 'payload'

export const StartupsPage: CollectionConfig = {
  slug: 'startupspage',
  access: {
    read: () => true, // Allow anyone to read the collection
  },
  fields: [
    {
      name: 'description',
      type: 'textarea',
      required: true,
      label: 'Startups Page Description one',
      admin: {
        description: 'Description for SEO and social media sharing.',
      },
    },
    {
      name: 'sectiontitle',
      type: 'text',
      required: true,
      unique:true,
      label: 'Title for Startups Section',
      admin: {
        description: 'Title for Startups Section.',
      },
    },
    {
      name: 'sectiondescription',
      type: 'textarea',
      required: true,
      label: ' Description for Startups section',
      admin: {
        description: 'Description for Startups section.',
      },
    },
  ],
  upload: {
    staticDir: 'public/startup', // Directory where files will be stored
  },
}
