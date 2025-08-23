import type { CollectionConfig } from 'payload'

export const SmallBusinessesSubpages: CollectionConfig = {
  slug: 'smallbusinessessubpages',
  access: {
    read: () => true, // Allow anyone to read the collection
  },
  fields: [
    {
      name: 'titleone',
      type: 'text',
      required: true,
      label: 'Small Businesses Title one',
      admin: {
        description: 'Title for Small Businesses Subpages one.',
      },
    },
    {
        name: 'descriptionone',
        type: 'textarea',
        required: true,
        label: 'Small Businesses Subpages Description one ',
        admin: {
          description: 'Description one for Small Businesses Subpages.',
        },
      },
    {
        name: 'descriptiontwo',
        type: 'textarea',
        required: true,
        label: 'Small Businesses Subpages Description two',
        admin: {
          description: 'Description  Two for Small Businesses Subpages.',
        },
      },
      {
        name: 'titletwo',
        type: 'text',
        required: true,
        label: 'Small Businesses Title two',
        admin: {
          description: 'Title for Small Businesses Subpages two.',
        },
      },
    {
        name: 'SmallBusinessesSubpages',
        type: 'array',
        label: 'Add  Cards',
        admin: {
          description: 'Small Businesses Subpages Cards.',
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
        ],  
    },
    {
        name: 'ctatitle',
        type: 'text',
        required: true,
        label: 'Small Businesses Subpages CTA Title',
        admin: {
          description: 'Small Businesses Subpages CTA Title.',
        },
      },
    {
      name: 'ctadescription',
      type: 'textarea',
      required: true,
      label: 'Small Businesses Subpages CTA s Description',
      admin: {
        description: 'Small Businesses Subpages CTA Description.',
      },
    },
  ],
  upload: {
    staticDir: 'public/smallbusinesssubpages', // Directory where files will be stored
  },
 
}
