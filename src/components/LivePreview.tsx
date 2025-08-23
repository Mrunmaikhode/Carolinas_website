"use client"
import type { Field } from 'payload';
import React, { useState, useEffect } from 'react';

const LivePreview: Field = {
  name: 'livePreview',
  type: 'ui', // ✅ Ensure this is present
  admin: {
    components: {
      Field: ({ value }) => {
        const [previewContent, setPreviewContent] = useState(value || '');

        useEffect(() => {
          setPreviewContent(value || '');
        }, [value]);

        return (
          <div style={{ display: 'flex', gap: '10px' }}>
            {/* Left Side - Text Input */}
            <textarea
              value={previewContent}
              onChange={(e) => setPreviewContent(e.target.value)}
              style={{ width: '50%', height: '300px' }}
            />

            {/* Right Side - Live Preview */}
            <div
              style={{
                width: '50%',
                height: '300px',
                border: '1px solid #ddd',
                padding: '10px',
                overflow: 'auto',
                backgroundColor: '#fff',
              }}
              dangerouslySetInnerHTML={{ __html: previewContent }}
            />
          </div>
        );
      },
    },
  },
};

export default LivePreview;
