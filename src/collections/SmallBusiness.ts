import type { CollectionConfig } from 'payload'

export const SmallBusiness: CollectionConfig = {
  slug: 'smallbusiness',
  access: {
    read: () => true, // Allow anyone to read the collection
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      unique:true,
      label: 'SmallBusiness Title',
      admin: {
        description: 'Title for SmallBusiness.',
      },
    },
    {
      name: 'path',
      type: 'text',
      defaultValue:" ",
      unique:true,
      label: 'Path for SmallBusiness pages ',
      admin: {
        description: 'Path for SmallBusiness.',
      },
    },
    {
      name: 'description',
      type: 'textarea',
      required: true,
      label: 'SmallBusiness Description',
      admin: {
        description: 'Description for SmallBusiness.',
      },
    },
  ],
  upload: {
    staticDir: 'public/smallbusiness', // Directory where files will be stored
  },
}
