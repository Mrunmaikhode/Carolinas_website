import type { CollectionConfig } from 'payload'

export const SmallBusinessPage: CollectionConfig = {
  slug: 'smallbusinesspage',
  access: {
    read: () => true, // Allow anyone to read the collection
  },
  fields: [
    {
      name: 'description',
      type: 'textarea',
      required: true,
      label: 'Small Business Page Description one',
      admin: {
        description: 'Description for SEO and social media sharing.',
      },
    },
    {
      name: 'sectiontitle',
      type: 'text',
      required: true,
      unique:true,
      label: 'Title for Small Business Section',
      admin: {
        description: 'Title for Small Business Section.',
      },
    },
    {
      name: 'sectiondescription',
      type: 'textarea',
      required: true,
      label: ' Description for Small Business section',
      admin: {
        description: 'Description for Small Business section.',
      },
    },
  ],
  upload: {
    staticDir: 'public/smallbusiness', // Directory where files will be stored
  },
}
