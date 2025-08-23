

// Add Blog Preview
import type { CollectionConfig } from 'payload';
import BlogPreview from "../components/BlogPreview";

export const AddBlog: CollectionConfig = {
  slug: 'addblog',
  access: {
    read: () => true,
  },
  admin: {
    preview: (doc) => {
      if (!doc?.id) return null;
      return `http://localhost:3000/Blog/${doc.id}`;
    },
  },
  fields: [
    {
      name: 'metatitle',
      type: 'text',
      required: true,
      label: 'Meta Title',
      admin: {
        description: 'Meta Title.',
      },
    },
    {
      name: 'meta_keywords',
      type: 'text',
      label: 'Meta Keywords',
      admin: {
        description: 'Meta Keywords',
      },
    },
    {
      name: 'meta_description',
      type: 'textarea',
      required: true,
      label: 'Meta Description',
      admin: {
        description: 'Meta Description',
      },
    },
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'sub_title',
      type: 'text',
      label: 'Sub Title',
      admin: {
        description: 'Sub Title.',
      },
    },
    {
      name: 'description',
      type: 'textarea',
      required: true,
    },
    {
      name: 'section',
      type: 'array',
      label: 'Add  section on blog page',
      admin: {
        description: 'Add  section on blog page.',
      },
      fields: [
        {
          name: 'image',
          type: 'upload',
          label: 'sub Image',
          relationTo: 'media', 
        },
        {
          name: 'title',
          type: 'text',
          required: true,
        },
        {
          name: 'sub_title',
          type: 'text',
          label: 'Sub Title',
          admin: {
            description: 'Sub Title.',
          },
        },
        {
          name: 'description',
          type: 'textarea',
        },
        {
          name: 'sub_section',
          type: 'array',
          label: 'Add sub section on blog page',
          admin: {
            description: 'Add sub section on blog page.',
          },
          fields: [
            {
              name: 'image',
              type: 'upload',
              label: 'sub Image',
              relationTo: 'media', 
            },
            {
              name: 'sub_title',
              type: 'text',
              label: 'Sub Title',
              admin: {
                description: 'Sub Title.',
              },
            },
            {
              name: 'description',
              type: 'textarea',
            },
          ],
        },
      ],
    },
    {
      name: 'draft',
      type: 'checkbox',
      label: 'Draft',
      defaultValue: true,
      admin: {
        description: 'If checked, this post is not published.',
        
      },
    },
    {
      name: 'name',
      type: 'text',
      label: 'Author Name',
      admin: {
        description: 'Author Name.',
      },
    },
    {
      name: 'bio',
      type: 'text',
      label: 'Author Bio',
      admin: {
        description: 'Author Bio.',
      },
    },
  ],
  upload: {
        staticDir: 'public/blog', // Directory where files will be stored
      },
};

// Without BLog preview
// import type { CollectionConfig } from 'payload'

// export const AddBlog: CollectionConfig = {
//   slug: 'addblog',
//   access: {
//     read: () => true, // Allow anyone to read the collection
//   },
//   admin: {
//     preview: (doc) => {
//       if (!doc?.slug) return null; // Prevent preview if slug is missing
//       return `${"http://localhost:3000/Blog"}/preview/${doc.slug}`;
//     },
//   },
//   fields: [
    
//     {
//       name: 'title',
//       type: 'text',
//       required: true,
//       label: 'Blog Title',
//       admin: {
//         description: 'Title.',
//       },
//     },
//     {
//       name: 'sub_title',
//       type: 'text',
//       label: 'Sub Title',
//       admin: {
//         description: 'Sub Title.',
//       },
//     },
//     {
//       name: 'description',
//       type: 'textarea',
//       required: true,
//       label: 'Blog Description',
//       admin: {
//         description: 'Description for SEO and social media sharing.',
//       },
//     },
//   ],
//   upload: {
//     staticDir: 'public/blog', // Directory where files will be stored
//   },
// }
