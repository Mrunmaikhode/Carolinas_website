import type { CollectionConfig } from 'payload'

export const FAQ: CollectionConfig = {
  slug: 'faq',
  access: {
    read: () => true, // Allow anyone to read the collection
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      label: 'Title',
      admin: {
        description: 'Title For FAQ page',
      },
    },
    {
        name: 'description',
        type: 'textarea',
        required: true,
        label: 'Description For FAQ page',
        admin: {
          description: 'Description For FAQ page.',
        },
      },
    {
        name: 'faq',
        type: 'array',
        label: 'Add  FAQ',
        admin: {
          description: 'FAQ.',
        },
        fields: [
          {
            name: 'category',
            type: 'text',
          },
          {
            name: 'question',
            type: 'text',
          },
          {
            name: 'icon',
            type: 'text',
          },
          {
            name: 'answer',
            type: 'text',
          },
        ],  
    },
    {
        name: 'faqfeatures',
        type: 'array',
        label: 'Add  FAQ features',
        admin: {
          description: 'FAQ features.',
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
            name: 'icon',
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
