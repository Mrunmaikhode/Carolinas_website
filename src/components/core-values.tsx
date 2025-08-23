'use client'

import { motion, useMotionTemplate, useMotionValue } from 'framer-motion'
import { Target, Shield, Zap } from 'lucide-react'
import AnimatedButton from '@/components/AnimatedButton';
import Link from 'next/link';
import { useEffect, useState } from 'react';


const values = [
  {
    title: "Accuracy",
    description: "Our process ensures near-perfect data accuracy through double-key data entry, quality checks, validation routines, and verification checks.",
    Icon: Target
  },
  {
    title: "Security",
    description: "At Carolinas Dev, we take our role as temporary stewards of your data seriously. Our security systems include VPNs, SSLs, and PGP encryption.",
    Icon: Shield
  },
  {
    title: "Agility",
    description: "We guarantee on-time delivery for your urgent data entry needs. Simply share your outsourcing objectives and we'll build a customized solution.",
    Icon: Zap
  }
]

function ValueCard({ title, description, Icon }: {
  title: string
  description: string
  Icon: typeof Target | typeof Shield | typeof Zap
}) {
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  function handleMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect()
    mouseX.set(clientX - left)
    mouseY.set(clientY - top)
  }

  
   
  
  return (
    <motion.div
      className="relative flex flex-col items-center rounded-3xl bg-white/95 p-8 group"
      onMouseMove={handleMouseMove}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition duration-300 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              350px circle at ${mouseX}px ${mouseY}px,
              rgba(255, 85, 0, 0.15),
              transparent 80%
            )
          `
        }}
      />
      
      <div className="relative z-10 flex flex-col items-center">
        <motion.div
          className="mb-6 rounded-full p-4 bg-orange-50"
          whileHover={{ scale: 1.1 }}
          transition={{ type: "spring", stiffness: 300, damping: 15 }}
        >
          <Icon className="w-8 h-8 md:w-10 md:h-10 text-orange-500" strokeWidth={1.5} />
        </motion.div>
        
        <motion.h3
          className="mb-4 md:text-3xl text-2xl font-semibold text-orange-500 text-center"
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 300, damping: 15 }}
        >
          {title}
        </motion.h3>
        
        <p className="text-center md:text-lg text-gray-600 leading-relaxed">
          {description}
        </p>
      </div>
    </motion.div>
  )
}
export function CoreValues() {
  
  const [circles, setCircles] = useState([]);
  useEffect(() => {
    const circleArray = Array.from({ length: 10 }, (_, i) => ({
      left: `${Math.random() * 100}%`,
      width: `${Math.random() * 150 + 10}px`,
      height: `${Math.random() * 150 + 10}px`,
      animationDelay: `${Math.random() * 10}s`,
      animationDuration: `${Math.random() * 30 + 10}s`,
    }));
    setCircles(circleArray);
  }, []);
  return (
    <section  style={{
      position: "relative",
      width: "100%",
      // height: "100vh",
      overflow: "hidden",
    }}  className=" md:py-32 md:h-[100vh]  bg-gradient-to-b from-[#5046E5]  from-[85%]  to-blue-50">
      {circles.map((circle, index) => (
        <div
          key={index}
          style={{
            position: "absolute",
            bottom: "-150px",
            left: circle.left,
            width: circle.width,
            height: circle.height,
            background: "rgba(255, 255, 255, 0.2)",
            borderRadius: "50%",
            animation: `moveUp ${circle.animationDuration} linear infinite`,
            animationDelay: circle.animationDelay,
          }}
        />
      ))}
      <style>
        {`
          @keyframes moveUp {
            0% {
              transform: translateY(0) rotate(0deg);
              opacity: 1;
              border-radius: 0;
            }
            100% {
              transform: translateY(-1000px) rotate(720deg);
              opacity: 0;
              border-radius: 50%;
            }
          }
        `}
      </style>
    {/* <section className="bg-[#5046E5] py-32 "> */}
      <div className="container mx-auto px-4">
        
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-4xl md:text-5xl lg:text-6xl text-white font-Arial text-center mb-16"
        >
          Our Core Values
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:mb-16 mb-8 pb-4">
          {values.map((value, index) => (
            <ValueCard key={index} {...value} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex justify-center"
        > 
          {/* Ensure 'textColor' is explicitly passed */}
          <Link href="/About" passHref>
          <AnimatedButton 
            size="medium" 
            textColor="black"  // Skin tone text color before click
            backgroundColor="white" // Set background color
            hoverTextColor="black"  // Hover text color
            className="hover:bg-gray-100 mb-4"  // Optional hover class
          >
            Why Carolinas Dev
          </AnimatedButton></Link>
        </motion.div>
      </div>
    </section>
  )
}
