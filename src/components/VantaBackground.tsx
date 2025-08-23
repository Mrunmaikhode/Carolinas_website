"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { motion } from "framer-motion"

interface AnimatedBackgroundProps {
  color1?: string
  color2?: string
  color3?: string
  numberOfShapes?: number
  minSize?: number
  maxSize?: number
  minDuration?: number
  maxDuration?: number
  children?: React.ReactNode
}

const generateRandomShape = (color: string, index: number, totalShapes: number, minSize: number, maxSize: number) => {
  const size = Math.random() * (maxSize - minSize) + minSize
  const startX = (index / totalShapes) * 100
  const startY = Math.random() * 100

  return (
    <motion.circle
      key={index}
      cx={`${startX}%`}
      cy={`${startY}%`}
      r={size}
      fill={color}
      initial={{ scale: 0, opacity: 0 }}
      animate={{
        scale: [1, 1.2, 1],
        opacity: [0.7, 0.3, 0.7],
        x: [`${startX}%`, `${(startX + 50) % 100}%`, `${startX}%`],
        y: [`${startY}%`, `${(startY + 50) % 100}%`, `${startY}%`],
      }}
      transition={{
        duration: Math.random() * (20 - 10) + 10,
        repeat: Number.POSITIVE_INFINITY,
        repeatType: "reverse",
        ease: "easeInOut",
      }}
    />
  )
}

export const AnimatedBackground: React.FC<AnimatedBackgroundProps> = ({
  color1 = "#3f51b5",
  color2 = "#5c6bc0",
  color3 = "#7986cb",
  numberOfShapes = 15,
  minSize = 20,
  maxSize = 80,
  minDuration = 10,
  maxDuration = 20,
  children,
}) => {
  const [shapes, setShapes] = useState<React.ReactNode[]>([])

  useEffect(() => {
    const newShapes = []
    for (let i = 0; i < numberOfShapes; i++) {
      const color = i % 3 === 0 ? color1 : i % 3 === 1 ? color2 : color3
      newShapes.push(generateRandomShape(color, i, numberOfShapes, minSize, maxSize))
    }
    setShapes(newShapes)
  }, [color1, color2, color3, numberOfShapes, minSize, maxSize])

  return (
    <div className="absolute top-0 w-full md:h-[570vh] h-[700vh] overflow-hidden">
      <svg className="absolute w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        {shapes}
      </svg>
      <div className="relative z-10">{children}</div>
    </div>
  )
}

