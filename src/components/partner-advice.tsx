'use client'

import { useState, useEffect } from 'react'
import { motion, useSpring, transform } from 'framer-motion'
import Image from 'next/image'
import { Play } from 'lucide-react'

export function PartnerAdvice() {
  const [isHovered, setIsHovered] = useState(false)

  const springConfig = { damping: 15, stiffness: 150, mass: 0.1 }
  const rotateX = useSpring(0, springConfig)
  const rotateY = useSpring(0, springConfig)
  const scale = useSpring(1, springConfig)
  const gradientX = useSpring(50, springConfig)
  const gradientY = useSpring(50, springConfig)
  interface HomeData {
    aboutCarolinas: string;
  }

  const [homeData, setHomeData] = useState<HomeData[]>([]);
  useEffect(() => {
    const fetchHomeData = async () => {
        try {
            const response = await fetch(`http://localhost:3000/api/homepage`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                },
            });
  
            if (!response.ok) {
                throw new Error(`Error: ${response.statusText}`);
            }
  
            const jsonData = await response.json(); // Parse the JSON data
            // console.log("Fetched Data:", jsonData);
            // console.log("Fetched data docs:", jsonData.docs);
            // console.log("Fetched data filename:", jsonData.docs.filename);
  
            // Assuming you want to extract the `docs` array from the API response
            if (jsonData && Array.isArray(jsonData.docs)) {
                setHomeData(jsonData.docs); // Update state with the `docs` array
            } else {
                console.warn("Unexpected data structure:", jsonData);
            }
        } catch (err) {
            if (err instanceof Error) {
                console.error("Error fetching data:", err.message);
            } else {
                console.error("Error fetching data:", err);
            }
        }
    };
  
    fetchHomeData();
  }, []);
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const rect = document.getElementById('advice-card')?.getBoundingClientRect()
      if (rect && isHovered) {
        const x = e.clientX - rect.left
        const y = e.clientY - rect.top
        const centerX = rect.width / 2
        const centerY = rect.height / 2

        const rotateXValue = transform(y - centerY, [-centerY, centerY], [15, -15])
        const rotateYValue = transform(x - centerX, [-centerX, centerX], [-15, 15])

        rotateX.set(rotateXValue)
        rotateY.set(rotateYValue)
        gradientX.set((x / rect.width) * 100)
        gradientY.set((y / rect.height) * 100)
      }
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [isHovered, rotateX, rotateY, gradientX, gradientY])

  return (
    <section className="bg-blue-50 py-16 md:py-32 overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div
          id="advice-card"
          className="relative max-w-6xl mx-auto perspective-2000"
          onMouseEnter={() => {
            setIsHovered(true)
            scale.set(1.02)
          }}
          onMouseLeave={() => {
            setIsHovered(false)
            scale.set(1)
            rotateX.set(0)
            rotateY.set(0)
            gradientX.set(50)
            gradientY.set(50)
          }}
          style={{
            scale,
            rotateX,
            rotateY,
            transformStyle: 'preserve-3d',
          }}
        >
          {/* Background shape */}
          <div className="absolute -left-8 top-1/2 -translate-y-1/2 w-12 h-36 bg-[#1a1147] rounded-r-full hidden lg:block" />

          <div className="flex flex-col md:flex-row items-stretch">
            {/* Testimonial Side */}
            <motion.div
              className="bg-white rounded-t-[2rem] md:rounded-l-[2rem] md:rounded-tr-none p-8 md:p-12 w-full md:w-1/2 relative z-10"
              style={{
                background: `radial-gradient(circle at ${gradientX.get()}% ${gradientY.get()}%, rgba(124, 58, 237, 0.12) 0%, rgba(255, 255, 255, 1) 70%)`,
              }}
            >
              {homeData.map((data, index)=>(<div key={index}>
                <h2 className="text-2xl md:text-4xl font-Arial font-bold mb-6 md:mb-8 text-gray-800 text-center md:text-left">
              {data.partner_advice_title}
              </h2>
              <blockquote className="text-lg md:text-xl text-gray-800 mb-6 md:mb-8 leading-relaxed text-center md:text-left">
              {data.partner_advice_description}</blockquote>
              </div>))}
              {/* <h2 className="text-2xl md:text-4xl font-Arial mb-6 md:mb-8 text-gray-800 text-center md:text-left">
              Trusted by Visionaries
              </h2> */}

              {/* <blockquote className="text-lg md:text-xl text-gray-800 mb-6 md:mb-8 leading-relaxed text-center md:text-left">
              "Partnering with Carolinas Dev was one of the best decisions we’ve made. Their ability to adapt to our needs and deliver outstanding solutions is unmatched. If you’re considering working with Carolinas Dev, my advice is simple: don’t hesitate. You won’t find a better partner for your business growth."              </blockquote> */}

              <div className="text-center md:text-left">
                {/* <div className="text-lg font-medium">John Doe</div>
                <div className="text-gray-600 text-sm">CEO, Global Tech Inc.</div> */}
              </div>
            </motion.div>

            {/* Video Side */}
            <div className="relative w-full md:w-1/2">
              <div className="absolute -right-8 top-1/2 -translate-y-1/2 w-12 h-36 bg-[#1a1147] rounded-l-full hidden lg:block" />

              <motion.div
                className="h-64 md:h-auto rounded-b-[2rem] md:rounded-r-[2rem] md:rounded-bl-none overflow-hidden relative z-10"
                whileHover={{ scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 300, damping: 15 }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[#1a1147]/90 via-[#1a1147]/70 to-transparent z-10" />
                {homeData.map((data, index)=>(<div key={index}>
                <Image
                  // src="/images/partner.jpeg"
                  src={`/home/${data.filename}`}
                  alt="Video thumbnail"
                  width={800}
                  height={600}
                  className="w-full h-full object-cover"
                /></div>))}
                <motion.button
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20"
                  whileHover={{ scale: 1.1 }}
                >
                  <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-[#FFE4D6] flex items-center justify-center">
                    <Play className="w-6 h-6 md:w-8 md:h-8 text-[#1a1147] ml-1" fill="currentColor" />
                  </div>
                </motion.button>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>

      <style jsx global>{`
        .perspective-2000 {
          perspective: 2000px;
        }
      `}</style>
    </section>
  )
}
