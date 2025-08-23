"use client"
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

interface AboutDropdownProps {
  isOpen: boolean;
}


export function AboutDropdown({ isOpen }: AboutDropdownProps) {
  const [footerData, setFooterData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchFooterData = async () => {
      try {
        const response = await fetch('http://localhost:3000/api/footer');
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const data = await response.json();
        setFooterData(data.docs[0]); // Assuming only one document as in the example
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchFooterData();
  }, []);
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: isOpen ? 1 : 0, y: isOpen ? 0 : -10 }}
      transition={{ duration: 0.2 }}
      className={`absolute right-0 w-full ${isOpen ? 'block' : 'hidden'}`}
    >
      <div className="container mx-auto px-4 flex justify-start ml-2">
        <div className="w-[100px] bg-[#1a1147] rounded-b-2xl shadow-lg ">
          <div className="p-4 space-y-3">
          {loading && <p>Loading footer...</p>}
      {error && <p>Error: {error}</p>}
      {footerData && (
      

        footerData?.about?.map((item) => (
      <Link key={item.id}
              href={item.link}
              className="block text-white hover:bg-white hover:text-[#18164c] px-3 py-2 rounded-md transition-all "
            >
             {item.about}
            </Link>
  ))
      )}
            {/* <Link
              href="/About"
              className="block text-white hover:bg-white hover:text-[#18164c] px-3 py-2 rounded-md transition-all "
            >
              About
            </Link>
            <Link
              href="/Pricing"
              className="block text-white hover:bg-white hover:text-[#18164c] px-3 py-2 rounded-md transition-all"
            >
              Pricing
            </Link>
            <Link
              href="/FAQ"
              className="block text-white hover:bg-white hover:text-[#18164c] px-3 py-2 rounded-md transition-all"
            >
              FAQs
            </Link> */}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
