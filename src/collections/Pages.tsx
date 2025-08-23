import type { CollectionConfig } from 'payload'
import LivePreview from '../components/LivePreview';

const Pages: CollectionConfig = {
  slug: 'pages',
  fields: [
    {
      name: 'title',
      type: 'text', // ✅ Ensure all fields have a valid type
      label: 'Title',
    },
    {
      name: 'content',
      type: 'richText', // ✅ A valid type for rich text content
      label: 'Content',
    },
    {
      name: 'livePreview',
      type: 'ui', // ✅ Add this if missing
      admin: {
        components: {
          Field: LivePreview, // ✅ Ensure it is used properly
        },
      },
    },
  ],
};

export default Pages;
