'use client'

import { motion, useMotionTemplate, useMotionValue } from 'framer-motion'

const metrics = [
  {
    title: "99.95% - 100%",
    // title: "99.95%\n-100%",
    description: "Increased data quality with\n 99.95% - 100% accuracy.",
  },
  {
    title: "80%\nSavings",
    description: "up to 80% in coast saving as compared to in-house services",
  },
  {
    title: "24/7\nOperations",
    description: "Fast turnaround with a 24/7, 3-shift operation",
  }
]

function MetricCard({ title, description }: { title: string, description: string }) {
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  function handleMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect()
    mouseX.set(clientX - left)
    mouseY.set(clientY - top)
  }

  return (
    <motion.div
      className="relative rounded-3xl text-center bg-white/95 p-8 group min-h-[240px] flex flex-col"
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
              rgba(79, 70, 229, 0.15),
              transparent 80%
            )
          `
        }}
      />
      
      <div className="relative z-10 flex flex-col h-full">
        <h3 className="text-4xl font-Arial mb-4 whitespace-pre-line">
          {title}
        </h3>
        <p className="text-gray-600 text-lg  whitespace-pre-line">
          {description}
        </p>
      </div>
    </motion.div>
  )
}

export function MetricsSection() {
  return (
   <section className="bg-[#5046E5]">
    <div className="h-32 bg-gradient-to-t from-[#5046E5] via-[#5046E5] via-[20%]  to-blue-50"></div>
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {metrics.map((metric, index) => (
            <MetricCard key={index} {...metric} />
          ))}
        </div>
      </div>
      <div className="h-32 bg-gradient-to-b from-[#5046E5] via-[#5046E5] via-[20%]  to-blue-50"></div>
    </section>
  )
}

