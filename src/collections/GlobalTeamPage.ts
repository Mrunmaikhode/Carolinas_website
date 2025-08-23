import type { CollectionConfig } from 'payload'

export const GlobalTeamPage: CollectionConfig = {
  slug: 'globalteampage',
  access: {
    read: () => true, // Allow anyone to read the collection
  },
  fields: [
    {
      name: 'description',
      type: 'textarea',
      required: true,
      label: 'Global Team  Page Description one',
      admin: {
        description: 'Description for SEO and social media sharing.',
      },
    },
    {
      name: 'sectiontitle',
      type: 'text',
      required: true,
      unique:true,
      label: 'Title for GlobalTeam Section',
      admin: {
        description: 'Title for GlobalTeam Section.',
      },
    },
    {
      name: 'sectiondescription',
      type: 'textarea',
      required: true,
      label: ' Description for GlobalTeam section',
      admin: {
        description: 'Description for GlobalTeam section.',
      },
    },
    
  ],
  upload: {
    staticDir: 'public/globalteam', // Directory where files will be stored
  },
}
