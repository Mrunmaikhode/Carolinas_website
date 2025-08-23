"use client"
import React, { useEffect, useRef, useState } from "react";
import { updateMetadata } from '../utils/updateMetadata'; // Adjust the import path as needed
import Image from "next/image";
import { Target, Shield, Zap, } from "lucide-react";
import Footer from '@/components/footer-home'
import { Navbar } from '@/components/navbar'
import AnimatedButton from '@/components/AnimatedButton'
import Link from 'next/link'
import { motion } from "framer-motion"
import RandomSVGGenerator from "@/components/RandomSVGGenerator";

const coreValues = [
  {
    icon: <Target className="w-16 h-16 text-[#FF6B6B]" />,
    title: "Expert Business Consulation",
    description: "Personalized advice from industry professionals"
  },
  {
    icon: <Shield className="w-16 h-16 text-[#FF6B6B]" />,
    title: "Innovative Market Analysis",
    description: "Unlock deep insights into your target audience and industry trends to refine your business strategy."
  },
  {
    icon: <Zap className="w-16 h-16 text-[#FF6B6B]" />,
    title: "Customer Engagement Solutions",
    description: "Implement innovative tools and strategies to attract, retain, and delight your customers."
  }
];

const About = () => {
  const [metadata, setMetadata] = useState([]);
  const [businessStartupData, setBusinessStartupData] = useState([]);

  const wrapRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleResize = () => {
      if (wrapRef.current) {
        wrapRef.current.style.height = `${window.innerHeight}px`
      }
    }

    handleResize()
    window.addEventListener("resize", handleResize)

    return () => {
      window.removeEventListener("resize", handleResize)
    }
  }, [])

  useEffect(() => {
    const fetchBusinessStartupData = async () => {
      try {
        // Fetch data from the API
        const response = await fetch('http://localhost:3000/api/businessstartup', {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
        });

        // Handle non-200 responses
        if (!response.ok) {
          console.error('Failed to fetch business startup data');
          throw new Error('Network response was not ok');
        }

        // Parse JSON data
        const data = await response.json();
        console.log('Fetched Business Startup Data:', data);

        // Extract the `docs` array from the response
        const businessStartupDocs: BusinessStartup[] = data?.docs;

        if (businessStartupDocs && Array.isArray(businessStartupDocs)) {
          // Update the state with the fetched data
          setBusinessStartupData(businessStartupDocs);
        } else {
          console.log('No business startup data found in the response');
        }
      } catch (error) {
        console.error('Error fetching business startup data:', error);
      }
    };

    // Fetch data on component mount
    fetchBusinessStartupData();
  }, []);
  useEffect(() => {
           const fetchMetadata = async () => {
               try {
                   // Fetch metadata from the API
                   const response = await fetch(`http://localhost:3000/api/metadata?pagination=false`, {
                       method: 'GET',
                       headers: {
                           'Content-Type': 'application/json',
                       },
                   });
         
                   if (!response.ok) {
                       console.error('Failed to fetch data');
                       throw new Error('Failed to fetch data');
                   }
         
                   const data = await response.json();
                   console.log('Fetched data:', data);
         
                   // Extract the `docs` array from the response
                   const metadataDocs = data?.docs;
         
                   if (metadataDocs && Array.isArray(metadataDocs)) {
                       // Find the metadata with title "newone"
                       const newoneMetadata = metadataDocs.find(item => item.title === "Business-startup");
         
                       if (newoneMetadata) {
                           // Set description, keywords, and title
                           console.log('Found matching metadata:', newoneMetadata);
         
                           const { title, description, keywords } = newoneMetadata;
         
                           setMetadata([newoneMetadata]); // Update the state if required
                           updateMetadata({
                               title: `${title} | Carolinas Dev`,
                               description: `${description}`,
                               keywords: `${keywords.map(keywordObj => keywordObj.keyword).join(', ')}`,
                           });
                       } else {
                           console.log('No metadata found with the title "newone"');
                       }
                   } else {
                       console.log('No metadata found');
                   }
               } catch (error) {
                   console.error('Error fetching metadata:', error);
               }
           };
         
           fetchMetadata();
         }, []);

         const svgPath =
    "m2.46177,126.39581c10.12618,-0.06577 20.25237,-0.13151 30.37857,-0.19726c0.06666,-10.3997 0.13333,-20.7994 0.19999,-31.19908c10.07782,0 20.15564,0 30.23346,0c0,-10.46351 0,-20.927 0,-31.39051c10.33589,0 20.67178,0 31.00767,0c0,-10.20827 0,-20.41656 0,-30.62485c10.20829,0 20.41656,0 30.62485,0c0,-10.20829 0,-20.41658 0,-30.62487c15.18483,0 30.36965,0 45.55448,0c0,5.10414 0,10.20829 0,15.31243c-10.08071,0 -20.16136,0 -30.24206,0c0,10.33589 0,20.67178 0,31.00769c-10.20829,0 -20.41656,0 -30.62485,0c0,10.33589 0,20.67178 0,31.00767c-10.20829,0 -20.41656,0 -30.62485,0c0,10.33591 0,20.6718 0,31.00767c-10.33589,0 -20.67178,0 -31.00767,0c0,10.46351 0,20.927 0,31.39049c-15.31243,0 -30.62485,0 -45.93728,0c0.68263,-5.07223 -1.16374,-10.79174 0.43769,-15.68938l0,0z"

  const generateSVGs = () => {
    return Array.from({ length: 10 }, (_, i) => {
      const scale = Math.random() * 1.6 + 0.4
      const left = `${Math.random() * 100}%`
      const animationDuration = Math.random() * 15 + 10
      const animationDelay = Math.random() * 5
      const rotate = Math.random() * 360
      const zIndex = 1
      const blur = Math.max(0, i / 2 - 3)

      return (
        <motion.svg
          key={i}
          className="absolute w-[200px] h-[200px]"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 400 200"
          initial={{ y: "100%" }}
          animate={{ y: "-100%" }}
          transition={{
            duration: animationDuration,
            delay: animationDelay,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
          style={{
            left,
            scale,
            rotate: `${rotate}deg`,
            zIndex,
            filter: `blur(${blur}px)`,
          }}
        >
          <path d={svgPath} strokeWidth="7" fill="none" stroke="#7ceaa4" />
        </motion.svg>
      )
    })
  }
  return (
    <main className="min-h-screen bg-[#EEF3FF]">
      <Navbar />
      <section className="max-w-7xl mt-12 mx-auto px-4 py-20 flex items-center justify-between">
        <div className="flex justify-between">
                <div className=" md:w-[40vw] md:mr-14 w-[96vw] ">
                  {businessStartupData.map((data, index)=>(<div key={index}><h1 className="text-4xl font-bold mb-6">{data.title}</h1><p className="text-gray-600 md:text-lg text-base mb-6">{data.description}</p></div>))}
                  {/* <h1 className="text-4xl font-bold mb-6">Launch Your Dream Business With Confidence</h1>
                  <p className="text-gray-600 mb-6">
                    Unleash the full potential of your business with powerful insights, cutting-edge trends, and expert strategies designed to inspire growth, boost innovation, and ensure long-term success in an ever-evolving marketplace.
                  </p> */}

                  <Link href="/Get-Started " className='' style={{ marginRight: '10px' }}>
                    <AnimatedButton className="mb-2 md:mb-0" >Get Started</AnimatedButton>
                  </Link>
                  <Link href="/Services" className='' style={{ marginRight: '10px', marginLeft: '20px' }}>
                    <AnimatedButton >Services</AnimatedButton>
                  </Link>
                </div>
        <div className="hidden md:block max-w-xl w-[40vw]" >
        <Image 
              className='rounded-lg my-2 w-[38vw] h-[35vh]'
                  src={`/businessstartup.png`} // Local or Remote URL
                  alt="Example Image"
                  width={100} 
                  height={80} 
                />
</div>
        </div>
      </section>

      <section className="bg-[#4338CA] py-20"> 
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-white mb-10">Why Choose Us ?</h2>
          <p className="text-white text-xl text-center mb-16">
            Starting a business is a bold step Carolinas Dev simplifies the journey with<br></br> export guidance and tailored solutions.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {coreValues.map((value, index) => (
              <div key={index} className="bg-white p-8 rounded-xl transition-all duration-500 ease-out hover:shadow-xl hover:-translate-y-2 hover:shadow-x1-white opacity-0.5 hover:animate-fade-in">
                <div className=" w-18 h-18 rounded-full flex items-center justify-center mx-auto mb-6 " >
                  {value.icon}
                </div>
                <h3 className="text-3xl font-semibold text-center mb-4 text-[#FF6B6B]">{value.title}</h3>
                <p className="text-gray-900 md:text-lg text-base  text-center">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className=" pt-8 pb-16 ">
        <div className="relative  max-w-7xl mx-auto px-4">
        <div className=" absolute w-[100vw]" >
          {/* <RandomSVGGenerator  /> */}
          </div>
          <h2 className="text-4xl  text-center">Our Comprehensive Startup Services</h2><div  className="flex justify-evenly flex-wrap">
          {businessStartupData.map((data)=>((data.services.map((service, index)=>(
          <div key={index} className="flex items-center mt-[65px] ">
            <div className="relative bg-gradient-to-br from-purple-800 via-blue-800 to-black rounded-lg shadow-lg p-6 w-[350px] text-white md:ml-8  md:h-[300px] transition-all duration-500 ease-out hover:shadow-xl hover:-translate-y-2 hover:shadow-x1-white opacity-0.5 hover:animate-fade-in">
              <div className="absolute -top-6 left-4 w-14 h-14 bg-white rounded-full flex items-center justify-center mt-[40px]">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="2"
                  stroke="currentColor"
                  className="w-6 h-6 text-purple-800"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13.875 18.825A4.001 4.001 0 0015.9 14.9m.225-8.025a6 6 0 1110.35 5.625A6.001 6.001 0 0112 6z"
                  />
                </svg>
              </div>
              <div className="z-10 mt-[80px]">
                <h1 className="text-2xl font-bold">{service.title}</h1>
                <p className="mt-1 md:text-lg text-base text-gray-300">
                {service.description}</p>
              </div>
            </div>
          </div>
          )))))}
          </div>
          {/* <div className="flex justify-evenly flex-wrap">
          <div className="flex items-center mt-[65px] ">
            <div className="relative bg-gradient-to-br from-purple-800 via-blue-800 to-black rounded-lg shadow-lg p-6 w-[350px] text-white ml-8  md:h-[300px] transition-all duration-500 ease-out hover:shadow-xl hover:-translate-y-2 hover:shadow-x1-white opacity-0.5 hover:animate-fade-in">
              <div className="absolute -top-6 left-4 w-14 h-14 bg-white rounded-full flex items-center justify-center mt-[40px]">

                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="2"
                  stroke="currentColor"
                  className="w-6 h-6 text-purple-800"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13.875 18.825A4.001 4.001 0 0015.9 14.9m.225-8.025a6 6 0 1110.35 5.625A6.001 6.001 0 0112 6z"
                  />
                </svg>
              </div>
              <div className="z-10 mt-[110px]">
                <h1 className="text-2xl font-bold">MVP & POC Development</h1>
                <p className="mt-1 text-gray-300">
                  Quickly validate your ideas with a Minimum Viable Product (MVP) or Proof of Concept (POC) tailored to your vision.
                </p>
              </div>
            </div>
          </div>
          <div className="flex items-center mt-[65px] ">
            <div className="relative bg-gradient-to-br from-purple-800 via-blue-800 to-black rounded-lg shadow-lg p-6 w-[350px] text-white ml-8 md:h-[300px] transition-all duration-500 ease-out hover:shadow-xl hover:-translate-y-2 hover:shadow-x1-white opacity-0.5 hover:animate-fade-in">
              <div className="absolute -top-6 left-4 w-14 h-14 bg-white rounded-full flex items-center justify-center mt-[40px]">

                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="2"
                  stroke="currentColor"
                  className="w-6 h-6 text-purple-800"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13.875 18.825A4.001 4.001 0 0015.9 14.9m.225-8.025a6 6 0 1110.35 5.625A6.001 6.001 0 0112 6z"
                  />
                </svg>
              </div>
              <div className="mt-[110px]">
                <h1 className="text-2xl font-bold">Custom Software Solutions</h1>
                <p className="mt-1 text-gray-300">
                Build scalable, innovative software designed specifically for your startup’s unique needs.                </p>
              </div>
            </div>
          </div>
          <div className="flex items-center mt-[65px] ">
           <div className="relative bg-gradient-to-br from-purple-800 via-blue-800 to-black rounded-lg shadow-lg p-6 w-[350px] text-white ml-8 md:h-[300px] transition-all duration-500 ease-out hover:shadow-xl hover:-translate-y-2 hover:shadow-x1-white opacity-0.5 hover:animate-fade-in">
              <div className="absolute -top-6 left-4 w-14 h-14 bg-white rounded-full flex items-center justify-center mt-[40px]">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="2"
                  stroke="currentColor"
                  className="w-6 h-6 text-purple-800"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13.875 18.825A4.001 4.001 0 0015.9 14.9m.225-8.025a6 6 0 1110.35 5.625A6.001 6.001 0 0112 6z"
                  />
                </svg>
              </div>
              <div className="mt-[110px]">
                <h1 className="text-2xl font-bold">Technology Consulting</h1>
                <p className="mt-1 text-gray-300">
                Receive expert guidance on tech stack selection, system architecture, and implementation strategies.                </p>
              </div>
            </div>
          </div>
          <div className="flex items-center mt-[65px] ">
            <div className="relative bg-gradient-to-br from-purple-800 via-blue-800 to-black rounded-lg shadow-lg p-6 w-[350px] text-white ml-8  md:h-[300px] transition-all duration-500 ease-out hover:shadow-xl hover:-translate-y-2 hover:shadow-x1-white opacity-0.5 hover:animate-fade-in">
              <div className="absolute -top-6 left-4 w-14 h-14 bg-white rounded-full flex items-center justify-center mt-[40px]">

                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="2"
                  stroke="currentColor"
                  className="w-6 h-6 text-purple-800"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13.875 18.825A4.001 4.001 0 0015.9 14.9m.225-8.025a6 6 0 1110.35 5.625A6.001 6.001 0 0112 6z"
                  />
                </svg>
              </div>
              <div className="mt-[110px]">
                <h1 className="text-2xl font-bold">Web & Mobile App Development</h1>
                <p className="mt-1 text-gray-300">
                Create user-friendly, high-performance web and mobile applications to engage your audience.                </p>
              </div>
            </div>
          </div>
          <div className="flex items-center mt-[65px] ">
            <div className="relative bg-gradient-to-br from-purple-800 via-blue-800 to-black rounded-lg shadow-lg p-6 w-[350px] text-white ml-8  md:h-[300px] transition-all duration-500 ease-out hover:shadow-xl hover:-translate-y-2 hover:shadow-x1-white opacity-0.5 hover:animate-fade-in">
              <div className="absolute -top-6 left-4 w-14 h-14 bg-white rounded-full flex items-center justify-center mt-[40px]">

                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="2"
                  stroke="currentColor"
                  className="w-6 h-6 text-purple-800"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13.875 18.825A4.001 4.001 0 0015.9 14.9m.225-8.025a6 6 0 1110.35 5.625A6.001 6.001 0 0112 6z"
                  />
                </svg>
              </div>
              <div className="mt-[110px]">
                <h1 className="text-2xl font-bold">API Integration & Quality Assurance</h1>
                <p className="mt-1 text-gray-300">
                Seamlessly integrate APIs and ensure robust, bug-free solutions with end-to-end testing.                </p>
              </div>
            </div>
          </div>
          </div> */}
         
          {/* <div ref={wrapRef} className="h-[200vh] absolute inset-0"> */}
          {/* <div ref={wrapRef} className=" absolute bottom-20 w-full">
        {generateSVGs()}
      </div>
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css?family=Playfair+Display:400,700i,900i');
        
        body {
          margin: 0;
          padding: 0;
          text-rendering: optimizeLegibility;
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
          overflow: auto;
        }
      `}</style> */}
          <hr className="bg-black" />
        </div>
      </section>


      <section className="bg-[#4338CA]">
        <div className="flex min-h-screen items-center justify-center ">
          <div className="flex max-w-7xl flex-wrap items-center justify-between rounded-lg bg-white shadow-lg ">
            {/* Left Section */}
            <div className="p-8 sm:w-1/2 pt-0">
              <h1 className="text-4xl md:nt-0 mt-4 font-bold text-gray-900">Free Startup Checklist</h1>
              <p className="mt-4 md:text-lg text-base text-gray-600 mb-[100px]">
                Download our comprehensive checklist covering all essentials for launching your business.
              </p>
              <Link href="/Get-Started" className='' style={{ marginRight: '12px', marginTop: '150px' }}>
                <AnimatedButton >Get Started</AnimatedButton>
              </Link>
            </div>
            {/* Right Section */}
            <div className="p-8 sm:w-1/2 bg-[#FECBC0] h-full">
              <img
                src="/images/pen1.png"
                alt="Checklist graphic"
                className="w-full rounded-lg"
              />
            </div>
          </div>
        </div>
      </section>





      <section className="bg-[#4338CA] pb-16">
        <div className="max-w-3xl mx-auto px-4 text-center text-white">
          <h2 className="text-3xl font-bold mb-6">Ready to write Your Success Story?</h2>
          <p className="mb-8">
            Join the ranks of businesses that have transformed with our expert solutions. Let's start your journey to success today.
          </p>
          <Link href="/Get-Started" className='' style={{ marginRight: '10px' }}>
            <AnimatedButton >Start Your Journey</AnimatedButton>
          </Link>
        </div>
      </section>
      <Footer />
    </main>
  );
};

export default About;
