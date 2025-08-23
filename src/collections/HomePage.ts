import type { CollectionConfig } from 'payload'

export const HomePage: CollectionConfig = {
  slug: 'homepage',
  access: {
    read: () => true, // Allow anyone to read the collection
  },
  admin: {
    preview: (doc) => {
      if (!doc?.id) return null;
      return `http://localhost:3000/`;
    },
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      label: 'Main Tital of Home Page',
      admin: {
        description: 'Main Tital of Home Page.',
      },
    },
    {
      name: 'sub_title',
      type: 'text',
      label: 'Sub Tital of Home Page',
      admin: {
        description: 'Main Tital of Home Page.',
      },
    },
    {
      name: 'description_one',
      type: 'textarea',
      required: true,
      label: 'About Description one',
      admin: {
        description: 'Description for about.',
      },
    },
    {
      name: 'description_two',
      type: 'textarea',
      required: true,
      label: 'About Description two',
      admin: {
        description: 'Description for about',
      },
    },
    {
      name: 'partner_advice_title',
      type: 'text',
      required: true,
      label: 'Partner Advice Title ',
      admin: {
        description: 'Partner Advice Title On Home Page',
      },
    },
    {
      name: 'partner_advice_description',
      type: 'textarea',
      required: true,
      label: 'Partner Advice Description',
      admin: {
        description: 'Partner Advice Description On Home Page',
      },
    },
    {
      name: 'tagline',
      type: 'textarea',
      required: true,
      label: 'TagLine',
      admin: {
        description: 'Tagline On Home Page',
      },
    },
  ],
  upload: {
    staticDir: 'public/home', // Directory where files will be stored
  },
}
