import type { CollectionConfig } from 'payload'

export const GlobalTeamSubpages: CollectionConfig = {
  slug: 'globalteamsubpages',
  access: {
    read: () => true, // Allow anyone to read the collection
  },
  fields: [
    {
      name: 'titleone',
      type: 'text',
      required: true,
      label: 'Global Team Subpages Title one',
      admin: {
        description: 'Title for Global Team Subpages one.',
      },
    },
    {
        name: 'descriptionone',
        type: 'textarea',
        required: true,
        label: 'Global Team Subpages Description one ',
        admin: {
          description: 'Description one for Global Team Subpages.',
        },
      },
    {
        name: 'descriptiontwo',
        type: 'textarea',
        required: true,
        label: 'Global Team Subpages Description two',
        admin: {
          description: 'Description  Two for Global Team Subpages.',
        },
      },
    {
        name: 'keycapabilities',
        type: 'array',
        label: 'Add  KEY CAPABILITIES',
        admin: {
          description: 'KEY CAPABILITIES.',
        },
        fields: [
          {
            name: 'KEYCAPABILITIES',
            type: 'text',
          },
          
        ],  
    },
    {
      name: 'titletwo',
      type: 'text',
      required: true,
      label: 'Global Team Subpages Title two',
      admin: {
        description: 'Title for Global Team Subpages two',
      },
    },
    {
        name: 'experts',
        type: 'array',
        required: true,
        label: 'Global Team Subpages experts Title one',
        admin: {
          description: 'Title for Global Team  experts Subpages one',
        },
        fields: [
            {
              name: 'expertstitle',
              type: 'text',
              required: true,
              label: 'Global Team Subpages experts section Title',
              admin: {
                description: 'Title for Global Team  experts section',
              },
            },
            {
              name: 'expertsdescription',
              type: 'textarea',
              required: true,
              label: 'Global Team Subpages Description experts section.',
              admin: {
                description: 'Global Team Subpages Description experts section.',
              },
          },
          {
            name: 'image',
            type: 'upload',
            label: 'Card Image for experts section',
            relationTo: 'media', 
          },
        ]
      },   
    {
        name: 'ctatitle',
        type: 'text',
        required: true,
        label: 'Global Team Subpages CTA Title',
        admin: {
          description: 'Global Team Subpages CTA Title.',
        },
      },
    {
      name: 'ctadescription',
      type: 'textarea',
      required: true,
      label: 'Global Team Subpages CTA s Description',
      admin: {
        description: 'Global Team Subpages CTA Description.',
      },
    },
  ],
 
}
