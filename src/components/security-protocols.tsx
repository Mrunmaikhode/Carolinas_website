'use client'

import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import AnimatedButton from '@/components/AnimatedButton';
import Link from 'next/link';

const securityFeatures = [
  "Uncompromised Data Safety",
  "End-to-End Encryption",
  "Secure Data Transferal",
  "Proprietary security solutions",
  "VPNs, SSLs, PGP encryptions and Password Protected Data Access",
  "Guaranteed Confidentiality"
]

export function SecurityProtocols() {
  return (
    // <section className=" py-16 sm:py-24 lg:py-32 overflow-hidden bg-gradient-to-b from-blue-300  from-[80%]  to-[#EAF6FE] ">
    <section className="bg-[#EAF6FE] py-16 sm:py-24 lg:py-32 overflow-hidden "> 
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center mb-8 sm:mb-12 lg:mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-Arial text-[#1A1147] mb-4 sm:mb-6"
          >
            Unbreakable Security Protocols
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-600 text-base sm:text-xl"
          >
           In Carolinas Dev, trusted protection, flawless security.
Your data, always safe, always secure.
With airtight protocols and precision handling, breaches are not an option.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr,1.2fr] lg:gap-16 items-center">
          <div className="space-y-6">
            {securityFeatures.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <div className="flex items-center gap-4 pb-4 border-b border-gray-200">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gray-400/10 flex items-center justify-center">
                    <Check className="w-4 h-4 text-black-500" />
                  </div>
                  <span className="text-[#1A1147] text-sm sm:text-base">{feature}</span>
                </div>
                <motion.div 
                  className="h-0.5 bg-gradient-to-r from-gray-400 to-black"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.2 + index * 0.1 }}
                />
              </motion.div>
            ))}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="text-center sm:text-left"
            >
              <Link href="/FAQ" passHref><AnimatedButton size="medium">Query</AnimatedButton></Link>
            </motion.div>
          </div>

          <div className="flex justify-center lg:justify-end">
            <motion.div
              className="w-full max-w-sm sm:max-w-md rounded-lg overflow-hidden bg-[#f5faff]"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <motion.img
                src="/images/security_protocol.gif"
                alt="Security Animation"
                className="w-full bg-[#f5faff]"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
