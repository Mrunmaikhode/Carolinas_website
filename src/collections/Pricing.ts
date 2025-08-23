import type { CollectionConfig } from 'payload'

export const Pricing: CollectionConfig = {
  slug: 'pricing',
  access: {
    read: () => true, // Allow anyone to read the collection
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      label: 'Pricing',
      admin: {
        description: 'Pricing title.',
      },
    },
    {
      name: 'description',
      type: 'textarea',
      required: true,
      label: 'Pricing Description ',
      admin: {
        description: 'Procing Description.',
      },
    },
    {
      name: 'PricingProcessOne',
      type: 'text',
      required: true,
      label: 'Title of Pricing Process One',
      admin: {
        description: 'Title of Pricing Process One',
      },
    },
    {
      name: 'PricingProcessDescriptionOne',
      type: 'textarea',
      required: true,
      label: 'Description of Pricing Process One',
      admin: {
        description: 'Description of Pricing Process One',
      },
    },
    {
      name: 'PricingProcessTwo',
      type: 'text',
      required: true,
      label: 'Title of Pricing Process Two',
      admin: {
        description: 'Title of Pricing Process Two',
      },
    },
    {
      name: 'PricingProcessDescriptionTwo',
      type: 'textarea',
      required: true,
      label: 'Description of Pricing Process Two',
      admin: {
        description: 'Description of Pricing Process Two',
      },
    },
    {
      name: 'PricingProcessThree',
      type: 'text',
      required: true,
      label: 'Title of Pricing Process Three',
      admin: {
        description: 'Title of Pricing Process Three',
      },
    },
    {
      name: 'PricingProcessDescriptionThree',
      type: 'textarea',
      required: true,
      label: 'Description of Pricing Process Three',
      admin: {
        description: 'Description of Pricing Process Three',
      },
    },
    {
      name: 'projectIncludeOne',
      type: 'text',
      required: true,
      label: 'Title of project Include one',
      admin: {
        description: 'Title of project Include one',
      },
    },
    {
      name: 'projectIncludeDescriptionOne',
      type: 'textarea',
      required: true,
      label: 'Description of project Include One',
      admin: {
        description: 'Description of project Include One',
      },
    },
    {
      name: 'projectIncludeTwo',
      type: 'text',
      required: true,
      label: 'Title of project Include two',
      admin: {
        description: 'Title of project Include two',
      },
    },
    {
      name: 'projectIncludeDescriptionTwo',
      type: 'textarea',
      required: true,
      label: 'Description of project Include two',
      admin: {
        description: 'Description of project Include two',
      },
    },
   
    {
      name: 'ctatitle',
      type: 'text',
      required: true,
      label: ' CTA Title',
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
    {
      name: 'ctatitletwo',
      type: 'text',
      required: true,
      label: 'CTA Title two',
      admin: {
        description: 'CTA Title two.',
      },
    },
  {
    name: 'ctadescriptiontwo',
    type: 'textarea',
    required: true,
    label: ' CTA s Description two ',
    admin: {
      description: ' CTA Description two.',
    },
  },
  ],
}
