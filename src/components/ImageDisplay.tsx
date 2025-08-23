"use client"
// import { useState, useEffect } from 'react';

// interface ImageDisplayProps {
//   image: { id: string; url?: string; filename?: string } | string;
// }

// const ImageDisplay: React.FC<ImageDisplayProps> = ({ image }) => {
//   const [imageUrl, setImageUrl] = useState<string | null>(null);

//   useEffect(() => {
//     if (typeof image === 'object' && image?.url) {
//       // If image object contains a direct URL, use it
//       setImageUrl(image.url);
//     } else if (typeof image === 'object' && image?.id) {
//       // Fetch image details using ID
//       const fetchImage = async () => {
//         try {
//           const response = await fetch(`${process.env.NEXT_PUBLIC_PAYLOAD_API_URL}/media/${image.id}`);
//           if (!response.ok) throw new Error('Failed to fetch image');

//           const data = await response.json();
//           setImageUrl(data.url || `/media/${data.filename}`);
//         } catch (error) {
//           console.error('Error fetching image:', error);
//         }
//       };

//       fetchImage();
//     }
//   }, [image]);

//   return (
//     <div>
//       {imageUrl ? (
//         <img src={imageUrl} alt="Expert Card" className="w-full h-auto rounded-lg shadow-md" />
//       ) : (
//         <p>Loading image...</p>
//       )}
//     </div>
//   );
// };

// export default ImageDisplay;
import { useState, useEffect } from 'react';

interface ImageDisplayProps {
  imageId: string;
}

const ImageDisplay: React.FC<ImageDisplayProps> = ({ imageId }) => {
  const [imageUrl, setImageUrl] = useState<string | null>(null);

  useEffect(() => {
    const fetchImage = async () => {
      try {
        const response = await fetch(`http://localhost:3000/api/media/${imageId}`);
        if (!response.ok) throw new Error('Failed to fetch image');
        
        const data = await response.json();
        setImageUrl(data.url || data.filename); // Adjust if API returns different structure
      } catch (error) {
        console.error('Error fetching image:', error);
      }
    };

    if (imageId) fetchImage();
  }, [imageId]);

  return (
    <div>
      {imageUrl ? (
        <img src={imageUrl} alt="Expert Card" className="md:w-[14vw]  md:h-[22vh] rounded-lg shadow-md" />
      ) : (
        <p>Loading image...</p>
      )}
    </div>
  );
};

export default ImageDisplay;
