import type { CollectionConfig } from 'payload'

export const BusinessStartup: CollectionConfig = {
  slug: 'businessstartup',
  access: {
    read: () => true, // Allow anyone to read the collection
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      label: 'BusinessStartup Title',
      admin: {
        description: 'BusinessStartup Page Title.',
      },
    },
    {
      name: 'description',
      type: 'textarea',
      required: true,
      label: 'BusinessStartup Description',
      admin: {
        description: 'BusinessStartup Page Description.',
      },
    },
    {
      name: 'services',
      type: 'array',
      label: 'services',
      admin: {
        description: 'services',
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
    label: 'CTA Title',
    admin: {
      description: 'CTA Title.',
    },
  },
{
  name: 'ctadescription',
  type: 'textarea',
  required: true,
  label: 'CTA s Description',
  admin: {
    description: 'CTA Description.',
  },
},
  ],
}
