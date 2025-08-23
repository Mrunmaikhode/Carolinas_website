"use client"
import { useState, useEffect } from 'react';

interface ImageDisplayProps {
  imageId: string;
}

const ImageDisplay2: React.FC<ImageDisplayProps> = ({ imageId }) => {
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
        <img src={imageUrl} alt="Expert Card" className="md:w-[6vw] w-[14vw] md:h-[8vh] " />
      ) : (
        <p>Loading image...</p>
      )}
    </div>
  );
};

export default ImageDisplay2;
