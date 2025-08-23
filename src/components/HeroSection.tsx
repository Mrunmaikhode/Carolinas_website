'use client'

import { motion } from 'framer-motion';
import AnimatedButton from '@/components/AnimatedButton';
import { useEffect, useState } from 'react';
import Link from 'next/link';

import { updateMetadata } from '../app/(app)/utils/updateMetadata'; 
export default function Hero() {
  const [homeData, setHomeData] = useState<any[]>([]); // Specify type for better TypeScript support

  const [metadata, setMetadata] = useState([]);
  useEffect(() => {
    const fetchHomeData = async () => {
        try {
          console.log(process.env.API_URL)
            const response = await fetch(`http://localhost:3000/api/homepage`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                },
            });
  
            if (!response.ok) {
                throw new Error(`Error: ${response.statusText}`);
            }
  
            const jsonData = await response.json(); // Parse the JSON data
            console.log("Fetched Data:", jsonData);
  
            // Assuming you want to extract the `docs` array from the API response
            if (jsonData && Array.isArray(jsonData.docs)) {
                setHomeData(jsonData.docs); // Update state with the `docs` array
            } else {
                console.warn("Unexpected data structure:", jsonData);
            }
        } catch (err) {
            if (err instanceof Error) {
                console.error("Error fetching data:", err.message);
            } else {
                console.error("Error fetching data:", err);
            }
        }
    };
  
    fetchHomeData();
  }, []);
  useEffect(() => {
      const fetchMetadata = async () => {
          try {
              // Fetch metadata from the API
              const response = await fetch(`http://localhost:3000/api/metadata?pagination=false`, {
                  method: 'GET',
                  headers: {
                      'Content-Type': 'application/json',
                  },
              });
    
              if (!response.ok) {
                  console.error('Failed to fetch data');
                  throw new Error('Failed to fetch data');
              }
    
              const data = await response.json();
              console.log('Fetched data:', data);
    
              // Extract the `docs` array from the response
              const metadataDocs = data?.docs;
    
              if (metadataDocs && Array.isArray(metadataDocs)) {
                  // Find the metadata with title "newone"
                  const newoneMetadata = metadataDocs.find(item => item.title === "Home");
    
                  if (newoneMetadata) {
                      // Set description, keywords, and title
                      console.log('Found matching metadata:', newoneMetadata);
    
                      const { title, description, keywords } = newoneMetadata;
    
                      setMetadata([newoneMetadata]); // Update the state if required
                      updateMetadata({
                          title: `${title} | Carolinas Dev`,
                          description: `${description}`,
                          keywords: `${keywords.map(keywordObj => keywordObj.keyword).join(', ')}`,
                      });
                  } else {
                      console.log('No metadata found with the title "newone"');
                  }
              } else {
                  console.log('No metadata found');
              }
          } catch (error) {
              console.error('Error fetching metadata:', error);
          }
      };
    
      fetchMetadata();
    }, []);
  return (
    <div className="relative min-h-screen bg-[#EAF6FE] overflow-hidden flex items-center">
      <div className="container mx-auto px-4 flex flex-col lg:flex-row items-center justify-between">
        {/* Left Content */}
        <div className="max-w-lg text-center lg:text-left mb-8 lg:mb-0">
          {homeData.length > 0 && homeData.map((data, index) => (
            <div key={index}>
               <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                  // style={{font-family: var(--pbc-g-font-display);}}
                  className="text-4xl  md:text-5xl lg:text-6xl font-Arial font-medium tracking-tight leading-tight mb-6"
                >
                  {data.title
                    ? data.title.split(',').map((part, index) => (
                        <span key={index}>
                          {part}
                          <br />
                        </span>
                    
                      ))
                    : null}
                </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-lg md:text-xl  font-Arial lg:text-2xl text-gray-600 mb-8"
              >
                {data.sub_title}
              </motion.p>
            </div>
          ))}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Link href="/Get-Started" passHref>
              <AnimatedButton size="medium">Get Started</AnimatedButton>
            </Link>
          </motion.div>
        </div>

        {/* Right Content: Larger GIF */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="w-full lg:w-3/4 max-w-xs sm:max-w-md lg:max-w-2xl"
        >
          <img
            src="/images/hero.gif"
            alt="Animated Graphic"
            className="w-full h-auto object-contain"
          />
        </motion.div>
      </div>
    </div>
  );
}
