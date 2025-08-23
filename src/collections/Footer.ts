
import type { CollectionConfig } from 'payload';

export const Footer: CollectionConfig = {
  slug: 'footer',
  access: {
    read: () => true,
  },
//   admin: {
//     preview: (doc) => {
//       if (!doc?.id) return null;
//       return `http://localhost:3000/Blog/${doc.id}`;
//     },
//   },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'descriptionOne',
      type: 'textarea',
      required: true,
    },
    {
      name: 'descriptionTwo',
      type: 'textarea',
      required: true,
    },
    {
      name: 'startups',
      type: 'array',
      label: 'Startups',
      admin: {
        description: 'Startups.',
      },
      fields: [
        {
          name: 'startups',
          type: 'text',
          required: true,
        },
        {
            name: 'link',
            type: 'text',
            required: true,
          },
      ],
    },
    {
      name: 'smallBussiness',
      type: 'array',
      label: 'Small Bussiness',
      admin: {
        description: 'Small Bussiness.',
      },
      fields: [
        {
          name: 'smallBussiness',
          type: 'text',
          required: true,
        },
        {
            name: 'link',
            type: 'text',
            required: true,
          },
      ],
    },
    {
      name: 'globalTeam',
      type: 'array',
      label: 'Global Team',
      admin: {
        description: 'Global Team.',
      },
      fields: [
        {
          name: 'globalTeam',
          type: 'text',
          required: true,
        },
        {
            name: 'link',
            type: 'text',
            required: true,
          },
      ],
    },
    {
      name: 'resources',
      type: 'array',
      label: 'Resources',
      admin: {
        description: 'Resources.',
      },
      fields: [
        {
          name: 'resources',
          type: 'text',
          required: true,
        },
        {
            name: 'link',
            type: 'text',
            required: true,
          },
      ],
    },
    {
      name: 'about',
      type: 'array',
      label: 'About',
      admin: {
        description: 'About.',
      },
      fields: [
        {
          name: 'about',
          type: 'text',
          required: true,
        },
        {
            name: 'link',
            type: 'text',
            required: true,
          },
      ],
    },
    {
      name: 'getInTOuch',
      type: 'array',
      label: 'Get In TOuch',
      admin: {
        description: 'Get In TOuch.',
      },
      fields: [
        {
          name: 'getInTOuch',
          type: 'text',
          required: true,
        },
        {
          name: 'link',
          type: 'text',
          required: true,
        },
      ],
    },
  ],
//   upload: {
//         staticDir: 'public/solutions', // Directory where files will be stored
//       },
};