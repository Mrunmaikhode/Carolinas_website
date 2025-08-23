
"use client";
import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import MouseRace from "@/components/Mouse"; // Import MouseRace
import { Navbar } from "@/components/navbar";
import Footer from "@/components/footer-home";
import AnimatedButton from "@/components/AnimatedButton";
import Link from "next/link";
import { updateMetadata } from '../utils/updateMetadata';

import Image from "next/image";
import { FaRocket, FaFlask, FaLaptopCode, FaMobileAlt, FaCogs, FaShieldAlt, FaBullhorn, FaUsers } from 'react-icons/fa';
import { AnimatedBackground } from "@/components/VantaBackground";
// import AnimatedBackground from "@/components/AnimatedBackground";

const LOGOS = [
  { name: 'Build A Global Team' },
  { name: 'Build A Global Team', },

];

const Startups = () => {
  const [duplicatedLogos, setDuplicatedLogos] = useState(LOGOS);
  const [metadata, setMetadata] = useState([]);
  const [startupsData, setStartupsData] = useState([]);
  const [showGame, setShowGame] = useState(true); // Initially show the game
  const router = useRouter();

  const [startups, setStartups] = useState([]);
  // Function to handle game completion
  const handleGameComplete = () => {
    setShowGame(false);
  };

    const services = [
    { name: "MVP (Minimum Viable Product) Development", icon: <FaRocket /> },
    { name: "POC (Proof of Concept) Development", icon: <FaFlask /> },
    { name: "Technology Consulting", icon: <FaCogs /> },
    { name: "Custom Software Development", icon: <FaLaptopCode /> },
    { name: "Web & Mobile App Development", icon: <FaMobileAlt /> },
    { name: "Quality Assurance & Testing", icon: <FaShieldAlt /> },
    { name: "API Development & Testing", icon: <FaCogs /> },
    { name: "Development and Release Marketing", icon: <FaBullhorn /> },
    { name: "Post-Launch Support", icon: <FaShieldAlt /> },
    { name: "Build A Team", icon: <FaUsers /> },
  ];

  useEffect(() => {
    const fetchStartups = async () => {
      try {
        const response = await fetch('http://localhost:3000/api/startups', {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
        });

        if (!response.ok) {
          throw new Error('Failed to fetch startups sections');
        }

        const data = await response.json();

        // Map the response to the desired format
        const formattedSections = data.docs.map((doc: any) => ({
          id: doc.id,
          title: doc.title,
          description: doc.description,
          imageSrc: doc.url, // Use `url` for image path
          thumbnail: doc.thumbnailURL, // Use thumbnail if available
          createdAt: doc.createdAt,
          updatedAt: doc.updatedAt,
          mimeType: doc.mimeType,
          path: doc.path,
        }));

        setStartups(formattedSections);
      } catch (error) {
        console.error('Error fetching startups sections:', error);
      }
    };
    fetchStartups();
  }, []);


  useEffect(() => {
    const fetchStartupsData = async () => {
        try {
            const response = await fetch(`http://localhost:3000/api/startupspage`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                },
            });

            if (!response.ok) {
                throw new Error(`Error: ${response.statusText}`);
            }

            const jsonData = await response.json();
            console.log("Fetched Data:", jsonData);

            // Validate and extract the `docs` array from the response
            if (jsonData && Array.isArray(jsonData.docs)) {
                setStartupsData(jsonData.docs); // Update state with `docs` array
            } else {
                console.warn("Unexpected response structure:", jsonData);
            }
        } catch (err) {
            console.error("Error fetching data:", err.message);
        }
    };

    fetchStartupsData();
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
                  const newoneMetadata = metadataDocs.find(item => item.title === "Startups");
    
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

  useEffect(() => {
    setDuplicatedLogos([...LOGOS, ...LOGOS]);
  }, []);

  return (
    <main className="min-h-screen bg-[#EEF3FF]">
      {showGame ? (
        <MouseRace onComplete={handleGameComplete} />
      ) : (
        <>
          <Navbar />

          <section className="max-w-7xl mt-16 mx-auto px-4 py-20 flex items-center justify-between">
         <div className="text-center max-w-3xl mx-auto">
       <div className="container mx-auto px-4">
           <h1 className="text-5xl  tracking-tight mb-6">
             STARTUPS
           </h1>
           {startupsData.map((data, index) => (<p key={index} className="text-lg text-muted-foreground mb-8">{data.description}</p>))}
           {/* <p className="text-lg text-muted-foreground mb-8">
             Every great startup begins with a spark of imagination and thrives on relentless execution.
             Be bold, break boundaries, and let your ambition shape the future.
           </p> */}
           <Link href="/Get-Started " className='' style={{ marginRight: '10px' }}>
             <AnimatedButton className="z-0">Get Your Free Estimation Today</AnimatedButton>
           </Link>
         </div>
       </div>


 </section>

     <section className=" bg-gradient-to-b from-[#5046E5]  from-[80%]  to-blue-50 max-w-10xl md:h-[600px] h-[90vh] py-6 ">
       <div className="absolute w-full overflow-hidden  px-2">
         <div className="relative flex overflow-hidden py-4">
           {/* Marquee Content */}
           <div className="animate-marquee flex items-center space-x-16 whitespace-nowrap">
             {services.map((service, idx) => (
               <div
                 key={`${service.name}-${idx}`}
                 className="flex items-center justify-center space-x-4"
               >
                 <span className="text-white sm:text-5xl md:text-3xl text-3xl">{service.icon}</span>
                 <h2 className="text-white sm:text-5xl md:text-3xl font-bold text-xl">{service.name}</h2>
               </div>
             ))}
           </div>

           {/* Marquee Animation */}
           <style jsx>{`
       .animate-marquee {
         animation: marquee 60s linear infinite;
         display: flex;
       }

        @keyframes marquee {
          from {
            transform: translateX(0%);
          }
          to {
            transform: translateX(-50%);
          }
        }
      `}</style>
          </div>

{startupsData.map((data, index)=>(<div key={index} className=" flex flex-col mb-10 md:mb-0  items-center justify-center mt-12">            
  <div className="  bg-white rounded-lg shadow-md p-6 max-w-4xl w-full flex md:flex-row flex-col items-center  ">
             <div className="flex-1 ">
               <img
                 src={`/startup/${data.filename}`}
                 alt="Team brainstorming"
                 className="rounded-md "
               />
             </div>
             <div className="flex-1 md:text-left text-center pl-8">
               <h1 className="text-3xl text-gray-800">{data.sectiontitle}</h1>
               <p className="mt-4 text-gray-600 text-lg mb-4">
                 {data.sectiondescription}
               </p>
               <Link href="/Services" className='' style={{ marginRight: '10px' }}>
                 <AnimatedButton >Explore Services</AnimatedButton>
               </Link>
             </div>
           </div>
         </div>))}
       </div>
       </section>

      <section className="relative  md:h-[570vh] h-[670vh] overflow-hidden">
        <AnimatedBackground
              // color1="#3f51b5"
              // color2="#5c6bc0"
              // color3="#7986cb"
              // color1="#0D0A26"
              // color2="#FFD7D7"
              // color3="#3B2DA3"
              color1="#EEF3FF"
              color2="#4338CA"
              color3="#ffd7d7"
              numberOfShapes={20}
              minSize={30}
              maxSize={100}
              minDuration={15}
              maxDuration={30}
            >
{startups ? startups.map((data, index)=>(<div key={index} className={`flex  items-center flex-col md:px-12 ${index % 2 === 0 ? "lg:ml-[450px]  " : " md:items-end lg:mr-[450px]"}`} >
         <div className="bg-[linear-gradient(to_bottom,#eff6ffbd,#5046E5bd_15%,#5046E5bd_85%,#eff6ffbd_100%)] rounded-lg shadow-md  flex md:flex-row flex-col gap-4 md:mt-20 mt-10 md:h-[300px] md:mx-10 md:w-[50vw] w-[90vw] transition-transform transform hover:scale-105">
         {/* <div className="bg-[linear-gradient(to_bottom,#eff6ffbd,#5046E5bd_15%,#5046E5bd_85%,#eff6ffbd_100%)] rounded-lg shadow-md max-w-3xl flex flex-row gap-4 mt-20 md:h-[300px] w-[70vw] transition-transform transform hover:scale-105"> */}
           <div className="flex-1 rounded-lg flex justify-center items-center bg-white">
             <img
               src={data.imageSrc}
               alt="Team brainstorming"
               className="rounded-lg h-[250px]  md:h-[300px] "
             />
           </div>
           <div className="flex-1 md:text-left text-center py-4">
             <p className="text-2xl text-white mb-2">{data.title}</p>
             <p className="text-white/90 text-md mb-2">
               {data.description}   </p>
               <Link href={data.path} className="" style={{ marginRight: '10px' }}>
               <AnimatedButton   >Explore Now</AnimatedButton>
               </Link>         
           </div>
         </div>
       </div>)): <></>}
       </AnimatedBackground>
       {/* <div className="flex flex-col px-12 lg:ml-[600px]">
         <div className="bg-[#4338CA] rounded-lg shadow-md max-w-3xl flex flex-row gap-4 mt-20 md:h-[300px] transition-transform transform hover:scale-105">
           <div className="flex-1">
             <img
               src="/images/mvp.gif"
               alt="Team brainstorming"
               className="rounded-md h-[500px] md:h-[300px]"
             />
           </div>
          <div className="flex-1 py-4">
            <p className="text-2xl text-white mb-2">MVP (Minimum Viable Product) Development</p>
            <p className="text-white/90 text-md mb-2">
              Turn your idea into reality with MVP development. We help you build a functional, cost-effective version of your product to test with real users, gather feedback, and refine your concept for future success.      </p>
            <Link href=" " className="">
              <AnimatedButton>Explore Now</AnimatedButton>
            </Link>
          </div>
        </div>
      </div> */}

        {/* <div className="flex flex-col px-12">
          <div className="bg-[#4338CA] rounded-lg shadow-md max-w-3xl flex flex-row gap-4 mt-20 md:h-[300px] transition-transform transform hover:scale-105">
            <div className="flex-1">
              <img
                src="/images/poc.gif"
                alt="Team brainstorming"
                className="rounded-md h-[500px] md:h-[300px]"
              />
            </div>
            <div className="flex-1 py-4">
              <p className="text-2xl text-white mb-2">POC (Proof of Concept) Development</p>
              <p className="text-white/90 text-md mb-2">
                Validate your ideas with POC development. We help you create a prototype to demonstrate the feasibility of your concept, gain stakeholder confidence, and lay the foundation for successful project execution.
              </p>
              <Link href=" " className="">
                <AnimatedButton>Explore Now</AnimatedButton>
              </Link>
            </div>
          </div>
        </div> */}
        {/* <div className="flex flex-col px-12 lg:ml-[600px]">
          <div className="bg-[#4338CA] rounded-lg shadow-md max-w-3xl flex flex-row gap-4 mt-20 md:h-[300px] transition-transform transform hover:scale-105">
            <div className="flex-1">
              <img
                src="/images/customsd.gif"
                alt="Team brainstorming"
                className="rounded-md h-[500px] md:h-[300px]"
              />
            </div>
            <div className="flex-1 py-4">
             <p className="text-2xl text-white md-2">Custom Software Development</p>
             <p className="text-white/90 text-md mb-2">
               Unlock tailored solutions with our custom software development services. We design and build software that meets your unique business needs, ensuring scalability, efficiency, and seamless integration.      </p>
             <Link href=" " className="" >
               <AnimatedButton>Explore Now</AnimatedButton>
             </Link>
           </div>
         </div>
       </div> */}
       {/* <div className="flex flex-col px-12">
         <div className="bg-[#4338CA] rounded-lg shadow-md max-w-3xl flex flex-row gap-4 mt-20 md:h-[300px] transition-transform transform hover:scale-105">
           <div className="flex-1">
             <img
               src="/images/techconsult.gif"
               alt="Team brainstorming"
               className="rounded-md h-[500px] md:h-[300px]"
             />
           </div>
           <div className="flex-1 py-4">
             <p className="text-2xl text-white mb-2">Technology Consulting</p>
             <p className=" text-white/90 text-md mb-2">
                 Leverage expert guidance with our technology consulting services. We help you navigate the ever-evolving tech landscape, providing insights and strategies to optimize your systems, enhance performance, and drive innovation.      </p>
               <Link href=" " className="">
                 <AnimatedButton>Explore Now</AnimatedButton>
               </Link>
             </div>
           </div>
      </div> */}

      {/* <div className="flex flex-col px-12 lg:ml-[600px]">
        <div className="bg-[#4338CA] rounded-lg shadow-md max-w-3xl flex flex-row gap-4 mt-20 md:h-[300px] transition-transform transform hover:scale-105">
          <div className="flex-1">
            <img
              src="/images/webandmobiledev.gif"
              alt="Team brainstorming"
              className="rounded-md h-[500px] md:h-[300px]"
            />
          </div>
          <div className="flex-1 py-4">
            <p className="text-2xl text-white md-2">Web & Mobile App Development</p>
            <p className=" text-white/90 text-md mb-2">
              Bring your ideas to life with our web and mobile app development services. We create responsive, user-friendly applications tailored to your business needs, ensuring seamless experiences across all devices.      </p>
            <Link href=" " className="">
              <AnimatedButton>Explore Now</AnimatedButton>
            </Link>
          </div>
        </div>
      </div> */}
      {/* <div className="flex flex-col px-12">
        <div className="bg-[#4338CA] rounded-lg shadow-md max-w-3xl flex flex-row gap-4 mt-20 md:h-[300px] transition-transform transform hover:scale-105">
          <div className="flex-1">
            <img
              src="/images/apidev.gif"
              alt="Team brainstorming"
              className="rounded-md h-[500px] md:h-[300px]"
            />
            </div>
            <div className="flex-1 py-4">
              <p className="text-2xl text-white mb-2">API Development & Testing</p>
              <p className=" text-white/90 text-md mb-2">
                Ensure seamless integration with our API development and testing services. We build robust, scalable APIs and thoroughly test them for performance, security, and reliability to ensure smooth communication between systems.      </p>
              <Link href=" " className="">
                <AnimatedButton>Explore Now</AnimatedButton>
              </Link>
            </div>
          </div>
        </div> */}

        {/* <div className="flex flex-col px-12 lg:ml-[600px]">
          <div className="bg-[#4338CA] rounded-lg shadow-md max-w-3xl flex flex-row gap-4 mt-20 md:h-[300px] transition-transform transform hover:scale-105">
            <div className="flex-1">
              <img
                src="/images/qaandtesting.gif"
                alt="Team brainstorming"
                className="rounded-md h-[500px] md:h-[300px]"
              />
            </div>
            <div className="flex-1 py-8">
              <p className="text-2xl text-white mb-2">Quality Assurance & Testing</p>
              <p className="text-white/90 text-md mb-2">
                Guarantee flawless performance with our quality assurance and testing services. We rigorously test your software for functionality, security, and usability, ensuring a seamless experience for your users and meeting industry standards.      </p>
              <Link href=" " className="">
                <AnimatedButton>Explore Now</AnimatedButton>
              </Link>
            </div>
          </div>
        </div> */}
        {/* <div className="flex flex-col px-12">
          <div className="bg-[#4338CA] rounded-lg shadow-md max-w-3xl flex flex-row gap-2 mt-20 md:h-[300px] transition-transform transform hover:scale-105">
            <div className="flex-1">
              <img
                src="/images/devandrelease.gif"
                alt="Team brainstorming"
                 className="rounded-md h-[500px] md:h-[300px]"
               />
             </div>
             <div className="flex-1 py-8">
               <p className="text-2xl text-white mb-2">Development and Release Marketing</p>
               <p className="text-white/90 text-md mb-2">
                 Maximize the impact of your product launch with our development and release marketing services. We support you in creating, promoting, and driving the success of your product, ensuring a smooth transition from development to market.      </p>
               <Link href=" /solutions/startups/deployment" className="p-24" >
                 <AnimatedButton>Explore Now</AnimatedButton>
               </Link>
             </div>
           </div>
         </div> */}
         {/* <div className="flex flex-col px-12 lg:ml-[600px]">
           <div className="bg-[#4338CA] rounded-lg shadow-md max-w-3xl flex flex-row gap-4 mt-20 md:h-[300px] transition-transform transform hover:scale-105">
             <div className="flex-1">
               <img
                 src="/images/postlaunch.gif"
                 alt="Team brainstorming"
                 className="rounded-md h-[500px] md:h-[300px]"
               />
             </div>
             <div className="flex-1 py-8">
               <p className="text-2xl text-white mb-2">Post-Launch Support</p>
               <p className="text-white/90 text-md mb-2">
                 Ensure continued success with our post-launch support services. We provide ongoing maintenance, troubleshooting, updates, and user feedback analysis to keep your product performing at its best and evolving with your users' needs.      </p>
               <Link href="/solutions/startups/post-launch-support " className="p-16" >
                 <AnimatedButton>Explore Now</AnimatedButton>
               </Link>
             </div>
           </div>
         </div> */}
         {/* <div className="flex flex-col px-12">
           <div className="bg-[#4338CA] rounded-lg shadow-md max-w-3xl flex flex-row gap-4 mt-20 md:h-[300px] transition-transform transform hover:scale-105">
             <div className="flex-1">
               <img
                 src="/images/buildateam.gif"
                 alt="Team brainstorming"
                 className="rounded-md h-[470px] md:h-[300px]"
               />
             </div>
             <div className="flex-1 py-8">
               <p className="text-2xl text-white mb-2">Build A Team</p>
               <p className=" text-white/90 text-md mb-2">
                 Create a high-performing team with our expert guidance. We help you identify key roles, recruit the right talent, and foster a collaborative environment to drive success and achieve your business goals.      </p>
               <Link href="/Global-Team " className="" >
                 <AnimatedButton>Explore Now</AnimatedButton>
               </Link>
             </div>
           </div>
         </div> */}
       </section>

       <section className="bg-[#FECBC4] w-full py-20 ">
         <div className="flex flex-col items-center">
           <div className="bg-white rounded-lg shadow-md p-6 max-w-7xl w-full flex flex-col sm:flex-row ">
             <div className="flex-1 md:text-left text-center p-6">
               <h1 className="text-3xl text-gray-800">Small Business</h1>
               <p className="mt-4 text-gray-600 text-lg">
               A small business is a privately owned enterprise with limited employees and revenue, typically serving a local or niche market. It operates independently, focusing on personalized services and flexible operations.  </p>
               <Link href=" /Small-Business" className="mt-4 inline-block">
                 <AnimatedButton>Explore</AnimatedButton>
               </Link>
             </div>
             <div className="flex-1 md:text-left text-center p-6">
               <h1 className="text-3xl text-gray-800">Build A Global Team</h1>
               <p className="mt-4 text-gray-600 text-lg">
               A strong global team starts with vision, innovation, and a shared commitment to excellence. Embrace diversity, leverage collective expertise, and drive impactful change together.
               </p>
               <Link href="/Global-Team" className="mt-8 inline-block">
                 <AnimatedButton>Explore</AnimatedButton>
               </Link>
             </div>
           </div>
         </div>
       </section>
       <section className="bg-[#4338CA] py-20">
         <div className="max-w-3xl mx-auto px-4 text-center text-white">
           <h2 className="text-3xl font-bold mb-6">Ready to write Your Success Story?</h2>
           <p className="mb-8">
             Join the ranks of businesses that have transformed with our expert solutions. Let’s start your journey to success today.        </p>
           <Link href=" /Get-Started" className='' style={{ marginRight: '10px' }}>
             <AnimatedButton >Start Your Journey</AnimatedButton>
           </Link>
         </div>
       </section>

          <Footer />
        </>
      )}
    </main>
  );
};

export default Startups;
