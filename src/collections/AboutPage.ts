import type { CollectionConfig } from 'payload'

export const AboutPage: CollectionConfig = {
  slug: 'aboutpage',
  access: {
    read: () => true, // Allow anyone to read the collection
  },
  fields: [
    {
      name: 'description_one',
      type: 'textarea',
      required: true,
      label: 'About Page Description one',
      admin: {
        description: 'Description for SEO and social media sharing.',
      },
    },
    {
      name: 'description_two',
      type: 'textarea',
      required: true,
      label: 'About Page Description two',
      admin: {
        description: 'Description for SEO and social media sharing.',
      },
    },
    {
      name: 'CoreValueOne',
      type: 'text',
      required: true,
      label: 'Title of Core Value One',
      admin: {
        description: 'Title of Core Value One',
      },
    },
    {
      name: 'CoreValueDescriptionOne',
      type: 'textarea',
      required: true,
      label: 'Description of Core Value One',
      admin: {
        description: 'Description of Core Value One',
      },
    },
    {
      name: 'CoreValueTwo',
      type: 'text',
      required: true,
      label: 'Title of Core Value Two',
      admin: {
        description: 'Title of Core Value Two',
      },
    },
    {
      name: 'CoreValueDescriptionTwo',
      type: 'textarea',
      required: true,
      label: 'Description of Core Value Two',
      admin: {
        description: 'Description of Core Value Two',
      },
    },
    {
      name: 'CoreValueThree',
      type: 'text',
      required: true,
      label: 'Title of Core Value Three',
      admin: {
        description: 'Title of Core Value Three',
      },
    },
    {
      name: 'CoreValueDescriptionThree',
      type: 'textarea',
      required: true,
      label: 'Description of Core Value Three',
      admin: {
        description: 'Description of Core Value Three',
      },
    },
    {
        name: 'PhaseProcesses',
        type: 'array',
        label: 'Phase Processes',
        admin: {
          description: 'Phase Processes.',
        },
        fields: [
          {
            name: 'title',
            type: 'text',
          },
          {
            name: 'objective',
            type: 'text',
          },
          {
            name: 'activities',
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
