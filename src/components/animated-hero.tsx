'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import AnimatedButton from '@/components/AnimatedButton';
import { useEffect, useState } from 'react';

export default function AnimatedHero() {
  const [caseStudyData, setCaseStudyData] = useState([]);

  useEffect(() => {
    const fetchCaseStudyData = async () => {
      try {
        // Fetch data from the API
        const response = await fetch('http://localhost:3000/api/casestudy', {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
        });

        // Handle non-200 responses
        if (!response.ok) {
          console.error('Failed to fetch case study data');
          throw new Error('Network response was not ok');
        }

        // Parse JSON data
        const data = await response.json();
        console.log('Fetched Case Study Data:', data);

        // Extract the `docs` array from the response
        const caseStudyDocs = data?.docs;

        if (caseStudyDocs && Array.isArray(caseStudyDocs)) {
          // Update the state with the fetched data
          setCaseStudyData(caseStudyDocs);
        } else {
          console.log('No case study data found in the response');
        }
      } catch (error) {
        console.error('Error fetching case study data:', error);
      }
    };

    // Fetch data on component mount
    fetchCaseStudyData();
  }, []);

  return (
    <div className="relative mt-16 mb-4 overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 -z-20 bg-gradient-to-r from-blue-50 to-indigo-100 opacity-50" />
      {/* Hero Content */}
      <div className="container mx-auto md:ml-12 mt-12 px-4 py-2 sm:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          {caseStudyData.map((data, index)=>(
        <h1 key={index} className="text-4xl font-bold tracking-tight sm:text-6xl">{data.title.includes(',') ? (
          <>
            {data.title.split(',')[0]},
            <br />
            {data.title.split(',')[1]?.trim()}
          </>
        ) : (
          data.title // Fallback for titles without a comma
        )}
          </h1>))}
          {/* <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
            Stay Informed,
            <br />
            Stay Inspired
          </h1> */}
          {caseStudyData.map((data, index)=>(<p key={index} className="mt-6 text-lg leading-8 text-gray-600">{data.description}</p>))}
          {/* <p className="mt-6 text-lg leading-8 text-gray-600">
            Discover the full potential of your business with powerful insights,
            cutting-edge trends, and expert strategies designed to spark growth,
            boost innovation, and ensure long-term success in an ever-evolving
            digital landscape.
          </p> */}
          <div className="mt-8 flex gap-4">
          <Link href="/Get-Started" className='' style={{ marginRight: '10px' }}>
                    <AnimatedButton >Get Started </AnimatedButton>
                </Link>
                <Link href="/Blog" className=''>
                    <AnimatedButton backgroundColor='#DFF1FF' textColor='#18164c'hoverBackgroundColor='DFF1FF'>Read Another Post</AnimatedButton>
                </Link>
          </div>
        </motion.div>
      </div>

      {/* Animated Bubbles */}
      <div className="absolute right-0 top-0 -z-10 h-full w-2/3">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-gradient-to-br from-indigo-100 to-indigo-200"
            initial={{
              opacity: 0,
              scale: 0,
              x: Math.random() * 500 - 250,
              y: Math.random() * 500 - 250,
            }}
            animate={{
              opacity: [0.3, 0.6, 0.3],
              scale: [1, 1.3, 1],
              x: Math.random() * 500 - 250,
              y: Math.random() * 500 - 250,
            }}
            transition={{
              duration: Math.random() * 7 + 6,
              repeat: Infinity,
              repeatType: "reverse",
              delay: Math.random() * 3,
            }}
            style={{
              width: `${Math.random() * 80 + 30}px`,
              height: `${Math.random() * 80 + 30}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              filter: 'blur(0.5px)',
            }}
          />
        ))}
      </div>
    </div>
  )
}

