'use client'

import { useState, useRef } from 'react'
import { motion, useAnimationFrame, useMotionValue } from 'framer-motion'
import { Button } from '@/components/ui/button'
import Image from 'next/image'

const testimonials = [
  {
    quote: "I would not work with any other service provider. The best part of working with Carolinas is they provide you with flexibility. My advice for anyone considering Carolinas is pretty straightforward. Do it.",
    author: "John Doe",
    position: "CEO, Global Tech Inc.",
    companyLogo: "/netapp-logo.svg"
  },
  {
    quote: "Carolinas provided exceptional service and unparalleled flexibility. I highly recommend their solutions to anyone.",
    author: "Jane Smith",
    position: "Director, Innovate Solutions",
    companyLogo: "/innovate-logo.svg"
  }
]

function TestimonialCard({ quote, author, position, companyLogo, onHoverChange }: {
  quote: string
  author: string
  position: string
  companyLogo: string
  onHoverChange: (isHovered: boolean) => void
}) {
  return (
    <motion.div
      className="flex-none w-[800px] h-[400px] bg-white rounded-[32px] p-12 mx-6"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={{ scale: 1.05, boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.2)" }}
      onMouseEnter={() => onHoverChange(true)}
      onMouseLeave={() => onHoverChange(false)}
    >
      <div className="h-full flex flex-col justify-between">
        <p className="text-[#1A1147] text-xl leading-relaxed mb-8">
          {quote.split('. ').map((line, index) => (
            <span key={index}>
              {line.trim()}.{index !== quote.split('. ').length - 1 && <br />}
            </span>
          ))}
        </p>
        
        <div className="flex items-end justify-between border-t border-gray-100 pt-8">
          <div>
            <h4 className="font-semibold text-[#1A1147] text-lg">{author}</h4>
            <p className="text-gray-600">{position}</p>
          </div>
          <Image
            src={companyLogo}
            alt="Company logo"
            width={120}
            height={48}
            className="object-contain"
          />
        </div>
      </div>
    </motion.div>
  )
}

export function Testimonials() {
  const containerRef = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const baseVelocity = -1
  const [isHovered, setIsHovered] = useState(false)

  useAnimationFrame((t, delta) => {
    if (!containerRef.current || isHovered) return

    const containerWidth = containerRef.current.scrollWidth
    const viewportWidth = containerRef.current.offsetWidth
    const totalScrollWidth = containerWidth - viewportWidth
    
    let newX = x.get() + baseVelocity * (delta / 5)

    // Reset position for seamless scroll
    if (Math.abs(newX) >= totalScrollWidth) {
      newX = 0
    }

    x.set(newX)
  })

  // Duplicate testimonials for seamless loop
  const allTestimonials = [...testimonials, ...testimonials]

  return (
    <section className="bg-[#5046E5] py-32 overflow-hidden">
      <div className="relative">
        <motion.div
          ref={containerRef}
          className="flex whitespace-nowrap py-8"
          style={{ x }}
        >
          {allTestimonials.map((testimonial, index) => (
            <TestimonialCard
              key={index}
              {...testimonial}
              onHoverChange={setIsHovered}
            />
          ))}
        </motion.div>

        <div className="absolute inset-y-0 left-0 w-48 bg-gradient-to-r from-[#5046E5] to-transparent pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-48 bg-gradient-to-l from-[#5046E5] to-transparent pointer-events-none" />
      </div>

      <div className="container mx-auto px-4 mt-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex justify-center"
        >
          <Button 
            variant="outline"
            size="lg"
            className="bg-white text-[#5046E5] hover:bg-white/90 text-base px-8"
          >
            View More Testimonials
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
