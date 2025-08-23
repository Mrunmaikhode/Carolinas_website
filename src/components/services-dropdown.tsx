"use client"

import { motion } from "framer-motion"
import Link from "next/link"

interface ServicesDropdownProps {
  isOpen: boolean
}

export function ServicesDropdown({ isOpen }: ServicesDropdownProps) {
  
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{
        opacity: isOpen ? 1 : 0,
        y: isOpen ? 0 : -20,
        pointerEvents: isOpen ? "auto" : "none",
      }}
      transition={{ duration: 0.2 }}
      className="absolute left-0 w-64 bg-[#18164c] text-white shadow-lg overflow-hidden rounded-b-3xl"
    >
      <div className="container mx-auto px-4 py-4">
        <div className="grid grid-cols-1 gap-4">
          <ul className="space-y-2">
            <li>
              <Link href="/WebDevelopment" className="block hover:bg-white/10 rounded transition-colors p-2">
                Web Development
              </Link>
            </li>
            <li>
              <Link href="/TalentAcq" className="block hover:bg-white/10 rounded transition-colors p-2">
                Talent Acquisition
              </Link>
            </li>
            <li>
              <Link href="/services/e-commerce" className="block hover:bg-white/10 rounded transition-colors p-2">
                E-commerce Solutions
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </motion.div>
  )
}

