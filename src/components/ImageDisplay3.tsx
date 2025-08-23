"use client"
import { useState, useEffect } from 'react';

interface ImageDisplayProps {
  imageId: string;
}

const ImageDisplay3: React.FC<ImageDisplayProps> = ({ imageId }) => {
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
        <img src={imageUrl} alt="Expert Card" className="md:w-[70vw] md:h-[60vh] w-[97vw] h-[40vh] rounded-lg" />
      ) : (
        <p>Loading image...</p>
      )}
    </div>
  );
};

export default ImageDisplay3;
