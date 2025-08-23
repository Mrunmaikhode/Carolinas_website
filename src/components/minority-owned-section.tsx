'use client'

import { motion, useScroll, useTransform, useSpring, useInView } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

export function MinorityOwnedSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  })

  const titleInView = useInView(titleRef, { once: true })

  const titleAnimation = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.8,
        delay: 0.2,
        ease: "easeOut"
      }
    }
  }

  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])
  const backgroundSpring = useSpring(backgroundY, { stiffness: 100, damping: 30 })
interface HomeData {
  aboutCarolinas: string;
}

const [homeData, setHomeData] = useState<HomeData[]>([]);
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
          console.log("Fetched DataHome:", jsonData);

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
  return (
    <section
    style={{
      position: "relative",
      width: "100%",
      height: "60vh",
      overflow: "hidden",
    }} className="bg-gradient-to-b from-blue-50 to-[20%] to-[#5046E5] py-32 relative overflow-hidden">
    {/* <section className="bg-[#5046E5] py-32 relative overflow-hidden"> */}
      
      <motion.div 
        className="absolute inset-0 bg-[url('/tech-pattern.svg')] opacity-10"
        style={{ y: backgroundSpring }}
      />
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
      
      {homeData.map((data, index)=>(<div key={index} className=" container mx-auto px-4 relative z-10">
        <motion.h2
          ref={titleRef}
          variants={titleAnimation}
          // initial="hidden"
          // animate={titleInView ? "visible" : "hidden"}
          className="text-4xl fontFamily md:text-5xl lg:text-6xl text-white font-Arial text-center max-w-5xl mx-auto leading-tight mb-1"
        >
        {data.tagline}
        </motion.h2>
      </div>))}
      {/* <div className="container mx-auto px-4 relative z-10">
        <motion.h2
          ref={titleRef}
          variants={titleAnimation}
          initial="hidden"
          animate={titleInView ? "visible" : "hidden"}
          className="text-4xl md:text-5xl lg:text-6xl text-white font-Arial text-center max-w-5xl mx-auto leading-tight mb-1"
        >
         Carolinas Dev: Driving Innovation and Growth for Your Business Scalable solutions and expert teams to accelerate your success...
        </motion.h2>
      </div> */}
    </section>
  )
}
