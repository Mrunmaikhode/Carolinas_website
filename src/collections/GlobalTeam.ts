import type { CollectionConfig } from 'payload'

export const GlobalTeam: CollectionConfig = {
  slug: 'globalteam',
  access: {
    read: () => true, // Allow anyone to read the collection
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      unique:true,
      label: 'GlobalTeam Title',
      admin: {
        description: 'Title for GlobalTeam.',
      },
    },
    {
      name: 'path',
      type: 'text',
      required: true,
      unique:true,
      label: 'Path for GlobalTeam page',
      admin: {
        description: 'Path for GlobalTeam page.',
      },
    },
    {
      name: 'description',
      type: 'textarea',
      required: true,
      label: 'GlobalTeam Description',
      admin: {
        description: 'Description for GlobalTeam.',
      },
    },
  ],
  upload: {
    staticDir: 'public/globalteam', // Directory where files will be stored
  },
}
