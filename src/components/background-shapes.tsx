'use client'

import { motion } from 'framer-motion'

export function BackgroundShapes() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-32 h-32"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            background: 'linear-gradient(45deg, #4F46E5, #7C3AED)',
            borderRadius: '50%',
            filter: 'blur(40px)',
            opacity: 0.1,
          }}
          animate={{
            x: [0, 30, 0],
            y: [0, 20, 0],
            rotate: [0, 180, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            repeatType: "reverse",
            delay: i * 0.2,
          }}
        />
      ))}
    </div>
  )
}

export function CShapes() {
  return (
    <div className="absolute right-0 top-1/2 transform -translate-y-1/2 w-1/2 h-full">
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{
            width: `${100 + i * 20}px`,
            height: `${100 + i * 20}px`,
            right: `${i * 5}%`,
            top: `${10 + i * 10}%`,
            border: '20px solid',
            borderImage: 'linear-gradient(45deg, #4F46E5, #7C3AED) 1',
            borderRadius: '50%',
            opacity: 0.2 - i * 0.02,
          }}
          animate={{
            rotate: [0, 360],
          }}
          transition={{
            duration: 20 + i * 2,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}
    </div>
  )
}

