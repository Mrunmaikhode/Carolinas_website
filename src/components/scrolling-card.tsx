'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform, useSpring } from 'framer-motion'
import { Check } from 'lucide-react'
import AnimatedButton from '@/components/AnimatedButton'

// const sections = [
//   {
//     title: "Craft Your Perfect Team.",
//     description: "We create a team that aligns with your unique goals, enabling seamless collaboration and rapid scalability. From handpicked experts to a full operational unit, we ensure every team member contributes to your success.",
//     points: [
//       "Access to global talent with diverse expertise",
//       "Scale effortlessly from 1 to 50 team members within days",
//       "We have some of the lowest attrition rates in the business. The average tenure of our technicians is 8 years.",
//       "Fully integrated teams aligned with your operations"
//     ],
//     cta: {
//       text: "Start Building Your Team",
//       link: "/Get-Started"
//     },
//     backgroundGif: "/images/whycaro.gif"
//   },
//   {
//     title: "The Carolinas Dev Difference",
//     description: "We excel in delivering tailored solutions that address your specific business needs. By combining innovative technologies with a blend of local and global resources, we ensure impactful outcomes every time.",
//     points: [
//       "Adaptive solutions powered by advanced AI tools",
//       "Local US-based support",
//       "High-quality work",
//       "Cost-effective global teams",
//       "AI-driven processing"
//     ],
//     cta: {
//       text: "Book a Meeting",
//       link: "/Get-Started"
//     },
//     backgroundGif: "/images/yourteam.gif"
//   },
//   {
//     title: "Innovation at Scale",
//     description: "Our cutting-edge technology stack and innovative approaches ensure that your projects are delivered with maximum efficiency and quality. We leverage the latest tools and methodologies to drive success.",
//     points: [
//       "State-of-the-art technology infrastructure",
//       "Continuous innovation and improvement",
//       "Scalable solutions for growing businesses",
//       "Regular technology updates and upgrades"
//     ],
//     cta: {
//       text: "Connect With Us",
//       link: "/Get-Started"
//     },
//     backgroundGif: "/images/innovation.gif"
//   },
//   {
//     title: "Technology That Transforms",
//     description: "At Carolinas Dev, we push the boundaries of technology to deliver transformative results. Our forward-thinking strategies and advanced infrastructure ensure your business stays ahead in a fast-paced digital world.",
//     points: [
//       "Cutting-edge tools for enhanced productivity",
//       "Scalable solutions that grow with your business",
//       "Continuous updates for staying ahead of industry trends",
//       "Focus on innovation to drive long-term success"
//     ],
//     cta: {
//       text: "Get Started",
//       link: "/Get-Started"
//     },
//     backgroundGif: "/images/security.gif"
//   }
// ]


export function ScrollingCard() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [activeSection, setActiveSection] = useState(0)
  const { scrollYProgress } = useScroll({ container: containerRef })

  const backgroundY = useSpring(
    useTransform(scrollYProgress, [0, 1], ['0%', '100%']),
    { stiffness: 100, damping: 30, mass: 1.5 }
  )
 const [circles, setCircles] = useState([]);

 const [data, setData] = useState([]);
 const [loading, setLoading] = useState(true);
 const [error, setError] = useState(null);

 useEffect(() => {
   const fetchData = async () => {
     try {
       const response = await fetch("/api/scrollingcard");
       if (!response.ok) {
         throw new Error(`HTTP error! Status: ${response.status}`);
       }
       const result = await response.json();
       setData(result.docs); // Storing only the 'docs' array
     } catch (err) {
       setError(err.message);
     } finally {
       setLoading(false);
     }
   };

   fetchData();
 }, []);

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

  const sections = data
  ? data.map((item) => ({
      title: item.title,
      description: item.description,
      points: item.points.map((point) => point.point), // Extracting point values directly
      cta: {
        text: item.ctatext,
        link: item.ctalink,
      },
      backgroundGif: `/scrollingcard/${item.filename}`,
    }))
  : [];

  return (
    <section style={{
      position: "relative",
      width: "100%",
      overflow: "hidden",
    }} className="bg-[#5046E5] py-16 sm:py-32">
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
      <div className="container mx-auto px-4">
        <div className="bg-white rounded-3xl overflow-hidden relative max-w-6xl mx-auto shadow-xl">
          {/* Animated sidebar */}
          <motion.div
            className="absolute right-0 top-0 bottom-0 w-32 sm:w-48 bg-black overflow-hidden"
            animate={{
              scale: [1, 1.1, 1],
              transition: { repeat: Infinity, duration: 3, ease: "easeInOut" }
            }}
          >
            {/* {sections ? <motion.div
              className="h-full w-full"
              style={{
                backgroundImage: `url("${sections[activeSection].backgroundGif}")`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                y: backgroundY
              }}
            />:<></>} */}
            {sections.length > 0 && activeSection < sections.length ? (
  <motion.div
    className="h-full w-full"
    style={{
      backgroundImage: `url("${sections[activeSection].backgroundGif}")`,
      backgroundSize: "cover",
      backgroundPosition: "center",
      y: backgroundY, // Ensure `backgroundY` is defined and a valid value
    }}
  />
) : null}

          </motion.div>

          {/* Main content */}
          <div
            ref={containerRef}
            className="h-[500px] sm:h-[700px] overflow-y-auto hide-scrollbar relative"
          >
            <div className="p-6 sm:p-12 pr-40 sm:pr-60 space-y-12 sm:space-y-20">
              {sections.map((section, index) => (
                <motion.div
                  key={index}
                  className="min-h-[250px] sm:min-h-[350px]"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ amount: 0.5, once: false }}
                  onViewportEnter={() => setActiveSection(index)}
                >
                  <motion.h2
                    initial={{ opacity: 0, x: -50, scale: 0.8 }}
                    whileInView={{ opacity: 1, x: 0, scale: 1 }}
                    viewport={{ once: false }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="text-2xl font-semibold sm:text-4xl font-Arial mb-4 sm:mb-6 text-[#5046E5]"
                  >
                    {section.title}
                  </motion.h2>

                  <motion.p
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false }}
                    transition={{ duration: 0.6, ease: "easeInOut", delay: 0.2 }}
                    className="text-gray-600 md:text-xl text-base mb-6 sm:mb-8 leading-relaxed"
                  >
                    {section.description}
                  </motion.p>

                  <div className="space-y-4 sm:space-y-6">
                    {section.points.map((point, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: -50, scale: 0.9 }}
                        whileInView={{
                          opacity: 1,
                          x: 0,
                          scale: 1,
                          transition: { type: 'spring', stiffness: 80, delay: idx * 0.1 }
                        }}
                        viewport={{ once: false }}
                        className="flex items-start gap-4 border-b border-gray-100 pb-4"
                      >
                        <Check className="w-4 h-4 sm:w-5 sm:h-5 text-[#5046E5] mt-1 flex-shrink-0" />
                        <span className="text-sm sm:text-lg text-gray-700">{point}</span>
                      </motion.div>
                    ))}
                  </div>

                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{
                      opacity: 1,
                      scale: 1,
                      transition: { type: 'spring', stiffness: 100, damping: 20 }
                    }}
                    viewport={{ once: false }}
                    className="mt-6 sm:mt-8"
                  >
                    <a
                      href={section.cta.link}
                      className="sm:text-lg text-sm sm:px-6 px-4 sm:py-3 py-2 bg-[#5046E5] text-white rounded-lg hover:scale-110 hover:shadow-lg transition-transform"
                    >
                      {section.cta.text}
                    </a>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Progress indicator */}
          <div className="absolute right-4 sm:right-52 top-1/2 -translate-y-1/2 space-y-2 sm:space-y-4">
            {sections.map((_, index) => (
              <motion.div
                key={index}
                className="relative"
                onClick={() => {
                  containerRef.current?.scrollTo({
                    top: index * (window.innerWidth < 640 ? 500 : 700),
                    behavior: 'smooth'
                  })
                }}
              >
                <motion.div
                  className={`w-2 h-2 sm:w-2 sm:h-2 rounded-full cursor-pointer ${activeSection === index ? 'bg-[#5046E5]' : 'bg-gray-300'
                    }`}
                  animate={{
                    scale: activeSection === index ? [1.5, 2, 1.5] : 1,
                    rotate: activeSection === index ? [0, 45, 0] : 0,
                    transition: { duration: 0.8, repeat: Infinity }
                  }}
                  whileHover={{ scale: 1.2 }}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <style jsx global>{`
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  )
}
