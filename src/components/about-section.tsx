'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import AnimatedButton from '@/components/AnimatedButton';
import Link from 'next/link';
export function AboutSection() {
  // State to control the shadow effect
  const [shadow, setShadow] = useState('drop-shadow(0px 8px 15px rgba(0,0,0,0.3))'); // Default subtle shadow
interface HomeData {
  aboutCarolinas: string;
}

const [homeData, setHomeData] = useState<HomeData[]>([]);

// animation start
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
// animation end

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
          console.log("Fetched Data:", jsonData);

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

  // Handle mouse enter and leave to update shadow
  const handleMouseEnter = () => {
    setShadow('drop-shadow(0px 12px 20px rgba(0,0,0,0.6))'); // Stronger shadow on hover
  };

  const handleMouseLeave = () => {
    setShadow('drop-shadow(0px 8px 15px rgba(0,0,0,0.3))'); // Revert shadow when mouse leaves
  };

  return (
    <section style={{
      position: "relative",
      width: "100%",
      // height: "100vh",
      overflow: "hidden",
    }} 
   className="bg-gradient-to-b from-[#5046E5]  from-[80%]  to-blue-50 text-white md:h-[100vh] min-h-screen">
    {/* <section className="bg-[#5046E5] text-white min-h-screen"> */}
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
      <div className="container mx-auto px-4 lg:py-16 sm:py-0 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* 3D Animated C (SVG) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative aspect-square md:-mt-0  -mt-24"
            style={{
              perspective: '1000px', // Apply perspective for 3D effect
            }}
          >
            <motion.div
              animate={{
                rotateY: [0, 40], // Simulate a 3D rotation
              }}
              transition={{
                duration: 10,
                repeat: Infinity,
                ease: "linear"
              }}
              style={{
                width: '100%',
                height: '75%',
                transformStyle: 'preserve-3d',
              }}
            >
              {/* SVG C Shape */}
              <motion.svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 497 576"
                fill="none"
                style={{
                  position: 'absolute',
                  left: '4.21%',
                  right: '23.9%',
                  top: '22.83%',
                  bottom: '-0.43%',
                  transform: 'matrix(0.95, -0.31, 0.27, 0.96, 0, 0)', // Apply your matrix transform
                  width: '100%',
                  height: '100%',
                  filter: shadow, // Dynamically set the shadow based on the state
                }}
                whileHover={{
                  scale: 1,
                }}
                onMouseEnter={handleMouseEnter} // Set the shadow on hover
                onMouseLeave={handleMouseLeave} // Revert shadow when mouse leaves
                transition={{ duration: 0.3 }}
              >
                <g filter="url(#filter0_ii_1672_4098)">
                  <path
                    d="M418.479 81.6078C440.746 111.592 420.511 153.132 384.536 164.907L367.699 170.417C346.419 177.382 324.826 166.186 310.244 149.66C302.19 140.532 292.963 133.496 282.563 128.551C272.164 123.606 260.746 120.986 248.31 120.693C235.986 120.172 223.041 122.132 209.474 126.572C185.41 134.448 166.45 147.579 152.595 165.965C138.902 184.298 130.763 206.98 128.179 234.01C125.756 260.987 129.361 291.494 138.995 325.531C149.022 360.956 162.111 389.119 178.261 410.017C194.524 430.689 212.936 444.302 233.496 450.854C254.169 457.181 276.296 456.485 299.876 448.767C313.119 444.433 324.636 438.671 334.424 431.483C344.375 424.242 352.485 415.8 358.756 406.158C365.139 396.289 369.57 385.447 372.049 373.63C376.746 351.802 389.02 330.331 409.927 323.635L427.008 318.165C463.596 306.447 501.672 329.532 496.246 368.158C496.044 369.592 495.83 371.029 495.602 372.469C491.592 398.828 483.06 424.484 470.006 449.439C456.902 474.22 438.68 496.501 415.338 516.284C392.158 536.015 363.529 551.456 329.451 562.61C284.552 577.305 241.338 579.874 199.81 570.317C158.394 560.534 121.655 538.594 89.5927 504.499C57.5304 470.403 33.2172 424.094 16.6529 365.572C0.0395372 306.877 -3.62528 253.715 5.65848 206.087C14.9423 158.459 34.3517 118.238 63.8869 85.4224C93.422 52.6072 130.235 28.9842 174.327 14.5535C204.367 4.72151 233.425 0.144618 261.499 0.822827C289.524 1.32736 315.66 7.00396 339.907 17.8526C364.105 28.5277 385.775 44.2993 404.916 65.1675C409.658 70.3368 414.179 75.8169 418.479 81.6078Z"
                    fill="#E9F6FF"
                  />
                </g>
                <defs>
                  <filter
                    id="filter0_ii_1672_4098"
                    x="0.666382"
                    y="-15.2428"
                    width="513.098"
                    height="591.209"
                    filterUnits="userSpaceOnUse"
                    colorInterpolationFilters="sRGB"
                  >
                    <feFlood floodOpacity="0" result="BackgroundImageFix" />
                    <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
                    <feColorMatrix
                      in="SourceAlpha"
                      type="matrix"
                      values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                      result="hardAlpha"
                    />
                    <feOffset dx="20" dy="15" /> {/* Create a shadow offset to simulate 3D */}
                    <feGaussianBlur stdDeviation="10" />
                    <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
                    <feColorMatrix
                      type="matrix"
                      values="0 0 0 0 0.0941176 0 0 0 0 0.0862745 0 0 0 0 0.298039 0 0 0 1 0"
                    />
                    <feBlend mode="normal" in2="shape" result="effect1_innerShadow_1672_4098" />
                    <feColorMatrix
                      in="SourceAlpha"
                      type="matrix"
                      values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                      result="hardAlpha"
                    />
                    <feOffset dx="20" dy="15" /> {/* Further adjust the shadow for 3D depth */}
                    <feGaussianBlur stdDeviation="10" />
                    <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
                    <feColorMatrix
                      type="matrix"
                      values="0 0 0 0 0.996078 0 0 0 0 0.796078 0 0 0 0 0.768627 0 0 0 1 0"
                    />
                    <feBlend mode="normal" in2="effect1_innerShadow_1672_4098" result="effect2_innerShadow_1672_4098" />
                  </filter>
                </defs>
              </motion.svg>
            </motion.div>
          </motion.div>

          {/* Content */}
          <div className="space-y-8">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-5xl font-Arial text-center font-semibold md:text-6xl  tracking-wide  px-2"
            >
              About <br/> Carolinas Dev
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="space-y-5 text-xl bg-black/30 px-2 py-2 rounded-3xl font-light"
            >
{homeData.map((data, index)=>(<p key={index} className="text-white text-center  font-Arial text-xl px-2">{data.description_one}</p>))}
              {/* <p className="text-gray-200 px-2">
  At Carolinas Dev, we are passionate about transforming ideas into innovative solutions that drive success for businesses of all sizes. Our mission is to empower startups, small businesses, and enterprises worldwide by delivering cutting-edge technology services and assembling expert teams tailored to meet unique business needs.
  </p>
  
  <p className="text-gray-200  px-2">
  With a focus on collaboration, creativity, and impact, we bring a results-driven approach to every project. Whether it’s building a Minimum Viable Product (MVP), creating scalable websites, or assembling a global team, we are committed to helping our clients achieve their goals with precision and excellence.
  </p> */}
  {homeData.map((data, index)=>(<p key={index} className="text-white text-center font-Arial text-xl px-2">{data.description_two}</p>))}


              <div className="flex justify-evenly gap-4">
              <Link href="/About" passHref>
                <AnimatedButton
                  size="medium"
                  className="text-white border-white hover:bg-white hover:text-[#5046E5]"
                >
                  Learn About Us
                </AnimatedButton>
</Link>
<Link href="/Business-startup" passHref>
                <AnimatedButton
                  size="medium"
                  className="bg-white text-[#5046E5] hover:bg-gray-100"
                >
                  Our Mission
                </AnimatedButton>
</Link>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
