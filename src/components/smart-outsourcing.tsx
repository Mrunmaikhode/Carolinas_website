'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import AnimatedButton from '@/components/AnimatedButton';
import { useState } from 'react';
import Link from 'next/link';

export function SmartOutsourcing() {
  // State to manage button text
  const [hoverText, setHoverText] = useState<string | null>(null);

  return (
    <section className="relative md:min-h-[80vh] h-[60vh] bg-blue-50 overflow-hidden">
      {/* Background GIF */}
      <div className="absolute  inset-0 z-0 flex justify-center items-center overflow-hidden">
        <Image
          src="/images/outlier.gif"
          alt="Ribbon Background"
          layout="fill"
          objectFit="cover"
          priority
          className="pointer-events-none"
        />
      </div>

      <div className="container mx-auto px-4 md:py-32 py-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl lg:text-6xl font-Arial tracking-tight leading-tight"
          >
            Smart outsourcing using a perfect blend of people and technology.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            // className="text-xl bg-black/70 rounded-3xl  text-white max-w-2xl mx-auto"
            className="text-2xl  text-gray-900 max-w-2xl mx-auto"
          >
            On-time delivery guaranteed. You need it quick, fast, yesterday. We understand.
            Tell us your data entry outsourcing objectives and we will build
            a data solution customized to your needs.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="flex flex-wrap items-center justify-center gap-4"
          >
            <Link href="/Get-Started" passHref><AnimatedButton size="medium">Get Started</AnimatedButton></Link>
            <div
              onMouseEnter={() => setHoverText('8469 464145')}
              onMouseLeave={() => setHoverText(null)}
            >


              <AnimatedButton
                size="medium"
                textColor="black"  // Skin tone text color before click
                backgroundColor="white" // Set background color
                border='20px solid black'
                hoverTextColor="black"  // Hover text color
                className="hover:bg-gray-100"  // Optional hover class
              >
                <a
                  href="tel:+1234567890"
                  className="flex items-center justify-center"
                >
                   {hoverText || 'Give Us a Call'}
                </a>
               
              </AnimatedButton>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
