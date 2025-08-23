import type { CollectionConfig } from 'payload'

export const StartupSubpages: CollectionConfig = {
  slug: 'startupsubpages',
  access: {
    read: () => true, // Allow anyone to read the collection
  },
  fields: [
    {
      name: 'titleone',
      type: 'text',
      required: true,
      label: 'Startup Subpages Title one',
      admin: {
        description: 'Title for Startup Subpages one.',
      },
    },
    {
        name: 'StartupSubpagesCard',
        type: 'array',
        label: 'Add  Cards',
        admin: {
          description: 'Startup Subpages Cards.',
        },
        fields: [
          {
            name: 'title',
            type: 'text',
          },
          {
            name: 'description',
            type: 'text',
          },
          {
            name: 'image',
            type: 'upload',
            label: 'Card Image',
            relationTo: 'media', 
          },
          
          
        ],
        
    },
    {
        name: 'titletwo',
        type: 'text',
        required: true,
        label: 'Startup Subpages Title two',
        admin: {
          description: 'Title for Startup Subpages two.',
        },
      },
    {
      name: 'description',
      type: 'textarea',
      required: true,
      label: 'Startup Subpages Description',
      admin: {
        description: 'Description for Startup Subpages.',
      },
    },
    {
      name: 'why',
      type: 'array',
      label: 'Add Why With Carolinas Dev',
      admin: {
        description: 'Why With Carolinas Dev.',
      },
      fields: [
        {
          name: 'why',
          type: 'text',
          required: true,
        },
      ],
    },
    {
        name: 'ctatitle',
        type: 'text',
        required: true,
        label: 'Startup Subpages CTA Title',
        admin: {
          description: 'Startup Subpages CTA Title.',
        },
      },
    {
      name: 'ctadescription',
      type: 'textarea',
      required: true,
      label: 'Startup Subpages CTA s Description',
      admin: {
        description: 'Startup Subpages CTA Description.',
      },
    },
  ],
 
}
