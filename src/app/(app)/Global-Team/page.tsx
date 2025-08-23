"use client"
import React, { useEffect, useState } from "react";
import { updateMetadata } from '../utils/updateMetadata';
import Image from "next/image";
import Footer from '@/components/footer-home'
import { Navbar } from '@/components/navbar'
import AnimatedButton from '@/components/AnimatedButton'
import Link from 'next/link'
import { FaUserAlt, FaUsersCog, FaClipboardCheck, FaChalkboardTeacher, FaClipboardList, FaTasks } from 'react-icons/fa';
import { GlobalTeam } from "@/collections/GlobalTeam";
import { AnimatedBackground } from "@/components/VantaBackground";

const LOGOS = [
 
  { name: 'Talent Acquisition' },
];
const services = [
  { name: "Talent Acquisition", icon: <FaUserAlt /> },
  { name: "Team Setup and Management", icon: <FaUsersCog /> },
  { name: "Technical Screening and Assessment", icon: <FaClipboardCheck /> },
  { name: "Onboarding Support", icon: <FaChalkboardTeacher /> },
  { name: "HR and Administrative Support", icon: <FaClipboardList /> },
  { name: "Project Management Support", icon: <FaTasks /> },
];
const About = () => {
  const [duplicatedLogos, setDuplicatedLogos] = useState(LOGOS);
const [metadata, setMetadata] = useState([]);
const [globalTeamsData, setGlobalTeamsData] = useState([]);

 const [globalteam, setGlobalteam] = useState([]);
  
    useEffect(() => {
      const fetchglobalteam = async () => {
        try {
          const response = await fetch('http://localhost:3000/api/globalteam', {
            method: 'GET',
            headers: {
              'Content-Type': 'application/json',
            },
          });
  
          if (!response.ok) {
            throw new Error('Failed to fetch globalteam sections');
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
            path:doc.path,
          }));
  
          setGlobalteam(formattedSections);
        } catch (error) {
          console.error('Error fetching globalteam :', error);
        }
      };
      fetchglobalteam();
    }, []);

// Fetching Global Teams Page Data
useEffect(() => {
  const fetchGlobalTeamsData = async () => {
      try {
          const response = await fetch(`http://localhost:3000/api/globalteampage`, {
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
              setGlobalTeamsData(jsonData.docs); // Assuming state expects `docs` array
          } else {
              console.warn("Unexpected response structure:", jsonData);
          }
      } catch (err) {
          console.error("Error fetching data:", err.message);
      }
  };

  fetchGlobalTeamsData();
}, []);

    // Fetching Metadata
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
                  const newoneMetadata = metadataDocs.find(item => item.title === "Build A Global Team");
    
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
    setDuplicatedLogos([...LOGOS, ...LOGOS]); // Duplicate the logos when component mounts
  }, []);

  return (
    <main className="min-h-screen bg-[#EEF3FF]">
      <Navbar />
      <section className="max-w-7xl mt-16 mx-auto px-4 py-20 flex items-center justify-between flex-col md:flex-row">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl tracking-tight mb-6">
              BUILD A GLOBAL TEAM
            </h1>
            {globalTeamsData.map((data, index)=>(<p key={index} className="text-lg text-muted-foreground mb-8">{data.description}</p>))}
            {/* <p className="text-lg text-muted-foreground mb-8">
              Every great startup begins with a spark of imagination and thrives on relentless execution. 
              We help these visionaries set up their technical teams and shape the future.
            </p> */}
            <Link href="/Get-Started " className='' >
              <AnimatedButton >Get Started Today</AnimatedButton>
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-b from-[#5046E5]  from-[80%]  to-blue-50 max-w-10xl h-[600px] md:h-[68vh] py-2">
      <div className="absolute w-full overflow-hidden  px-2">
          <div className="relative flex overflow-hidden py-10">
            {/* Marquee Content */}
            <div className="animate-marquee flex items-center space-x-16 whitespace-nowrap">
              {services.map((service, idx) => (
                <div
                  key={`${service.name}-${idx}`}
                  className="flex items-center justify-center space-x-4"
                >
                  <span className="text-white sm:text-5xl md:text-3xl text-3xl">{service.icon}</span>
                  <h2 className="text-white  sm:text-5xl md:text-3xl font-bold text-xl">{service.name}</h2>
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

{globalTeamsData.map((data, index)=>(<div key={index} className="flex flex-col px-26 items-center justify-center">
            <div className="bg-white rounded-lg  shadow-md p-4 max-w-5xl w-full flex flex-col md:flex-row items-center">
              <div className="flex-1">
                <img
                  src={`/globalteam/${data.filename}`}
                  alt="Team brainstorming"
                  className="rounded-md"
                />
              </div>
              <div className="flex-1 md:text-left text-center">
                <h1 className="text-2xl md:text-3xl text-gray-800">{data.sectiontitle}</h1>
                <p className="mt-4 text-gray-600 text-lg mb-4">
                 {data.sectiondescription} </p>
                <Link href="/Global-Team " className='' >
                  <AnimatedButton>Learn More</AnimatedButton>
                </Link>
              </div>
            </div>
          </div>))}
          
        </div>
      </section>

      <section className=" relative md:h-[350vh] h-[396vh]  overflow-hidden">
        <AnimatedBackground
                      // color1="#3f51b5"
                      // color2="#5c6bc0"
                      // color3="#7986cb"
                      
              color1="#EEF3FF"
              color2="#4338CA"
              color3="#ffd7d7"
                      // color1="#0D0A26"
                      // color2="#FFD7D7"
                      // color3="#3B2DA3"
                      numberOfShapes={20}
                      minSize={30}
                      maxSize={100}
                      minDuration={15}
                      maxDuration={30}
                    >
   
      {globalteam.map((data, index)=>(<div key={index} className={`flex flex-col items-center md:px-12 px-6 ${index % 2 === 0 ? "lg:ml-[450px]" : "md:items-end lg:mr-[450px]"}`}>
  <div className="bg-[linear-gradient(to_bottom,#eff6ffbd,#5046E5bd_15%,#5046E5bd_85%,#eff6ffbd_100%)]   rounded-lg shadow-md flex md:flex-row flex-col gap-8 md:mt-20 mt-10 md:h-[300px] h-[60vh] md:w-[50vw] w-[90vw] md:mx-10  transition-transform transform hover:scale-105">
  {/* <div className="bg-[#4438cabd] bg-gradient-to-b from-[#5046E5]  from-[80%]  to-blue-50  rounded-lg shadow-md max-w-3xl flex flex-row gap-8 mt-20 md:h-[300px] transition-transform transform hover:scale-105"> */}
    <div className="flex-1 rounded-lg bg-white">
      <img
        src={data.imageSrc}
        alt="Team brainstorming"
        className=" rounded-lg h-[250px] md:h-[300px]"
      />
    </div>
    <div className="flex-1 md:text-left text-center md:py-8 py-2">
      <p className="text-2xl text-white mb-2">{data.title}</p>
      <p className=" text-white/90 text-md mb-2">
      {data.description}</p>
      <Link href={data.path} className="" >
        <AnimatedButton>Explore Now</AnimatedButton>
      </Link>
    </div>
  </div>
</div>))}
</AnimatedBackground>

      {/* <div className="flex flex-col px-12 lg:ml-[600px]">
  <div className="bg-[#4338CA] rounded-lg shadow-md max-w-3xl flex flex-row gap-8 mt-20 md:h-[300px] transition-transform transform hover:scale-105">
    <div className="flex-1">
      <img
        src="/images/cards.gif"
        alt="Team brainstorming"
        className="rounded-md h-[500px] md:h-[300px]"
      />
    </div>
    <div className="flex-1 py-8">
      <p className="text-2xl text-white mb-2">Talent Acquisition</p>
      <p className=" text-white/90 text-md mb-2">
      Streamline your hiring process with our comprehensive talent acquisition solutions. From technical screening to onboarding, we help you build and manage a skilled, global team tailored to your business needs.      </p>
      <Link href=" /solutions/buildaglobalteam/talent-aq" className="" >
        <AnimatedButton>Explore Now</AnimatedButton>
      </Link>
    </div>
  </div>
</div> */}

{/* <div className="flex flex-col px-12">
  <div className="bg-[#4338CA] rounded-lg shadow-md max-w-3xl flex flex-row gap-8 mt-20 md:h-[300px] transition-transform transform hover:scale-105">
    <div className="flex-1">
      <img
        src="/images/poc.gif"
        alt="Team brainstorming"
        className="rounded-md h-[470px] md:h-[300px]"
      />
    </div>
    <div className="flex-1 py-8">
      <p className="text-2xl text-white mb-2">Team Setup & Management</p>
      <p className="text-white/90 text-md mb-2">
      Effortlessly establish and manage your team with our expert support. We handle setup, project oversight, and administrative tasks, ensuring your team operates smoothly and efficiently.

</p>
      <Link href="/solutions/buildaglobalteam/team-setup " className="" >
        <AnimatedButton>Explore Now</AnimatedButton>
      </Link>
    </div>
  </div>
</div> */}

{/* <div className="flex flex-col px-12 lg:ml-[600px]">
  <div className="bg-[#4338CA] rounded-lg shadow-md max-w-3xl flex flex-row gap-8 mt-20 md:h-[300px] transition-transform transform hover:scale-105">
    <div className="flex-1">
      <img
        src="/images/customsd.gif"
        alt="Team brainstorming"
        className="rounded-md h-[470px] md:h-[300px]"
      />
    </div>
    <div className="flex-1 py-8">
      <p className="text-2xl text-white mb-2">Technical Screening & Assessment</p>
      <p className="text-white/90 text-md mb-2">
      Ensure top talent with our rigorous technical screening and assessment services. We evaluate skills and expertise to match the right candidates with your specific project requirements.      </p>
      <Link href="/solutions/buildaglobalteam/technical-screening " className="" >
        <AnimatedButton>Explore Now</AnimatedButton>
      </Link>
    </div>
  </div>
</div> */}

{/* <div className="flex flex-col px-12">
  <div className="bg-[#4338CA] rounded-lg shadow-md max-w-3xl flex flex-row gap-8 mt-20 md:h-[300px] transition-transform transform hover:scale-105">
    <div className="flex-1">
      <img
        src="/images/techconsult.gif"
        alt="Team brainstorming"
        className="rounded-md h-[470px] md:h-[300px]"
      />
    </div>
    <div className="flex-1 py-8">
      <p className="text-2xl text-white mb-2">Onboarding Support</p>
      <p className="text-white/90 text-md mb-2">
      Simplify the transition for new hires with our seamless onboarding support. We ensure employees are integrated smoothly into your team, equipped, and ready to contribute effectively.      </p>
      <Link href=" /solutions/buildaglobalteam/onboarding-support" className="" >
        <AnimatedButton>Explore Now</AnimatedButton>
      </Link>
    </div>
  </div>
</div> */}

{/* <div className="flex flex-col px-12 lg:ml-[600px]">
  <div className="bg-[#4338CA] rounded-lg shadow-md max-w-3xl flex flex-row gap-8 mt-20 md:h-[300px] transition-transform transform hover:scale-105">
    <div className="flex-1">
      <img
        src="/images/apidev.gif"
        alt="Team brainstorming"
        className="rounded-md h-[500px] md:h-[300px]"
      />
    </div>
    <div className="flex-1 py-8">
      <p className="text-2xl text-white mb-2">HR & Administrative Support</p>
      <p className="text-white/90 text-md mb-2">
      Focus on your core business while we handle HR and administrative tasks. From payroll to compliance, we provide reliable support to keep your operations running smoothly.      </p>
      <Link href="/solutions/buildaglobalteam/hr-support " className="">
        <AnimatedButton>Explore Now</AnimatedButton>
      </Link>
    </div>
  </div>
</div> */}

{/* <div className="flex flex-col px-12">
  <div className="bg-[#4338CA] rounded-lg shadow-md max-w-3xl flex flex-row gap-4 mt-20 md:h-[300px] transition-transform transform hover:scale-105">
    <div className="flex-1">
      <img
        src="/images/qaandtesting.gif"
        alt="Team brainstorming"
        className="rounded-md h-[520px] md:h-[300px]"
      />
    </div>
    <div className="flex-1 py-8">
      <p className="text-2xl text-white mb-2">Project Management Support</p>
      <p className="text-white/90 text-md mb-2">
      Achieve your goals efficiently with our project management support. We provide expert guidance, resource coordination, and milestone tracking to ensure your projects stay on schedule and within budget.      </p>
      <Link href=" /solutions/buildaglobalteam/project-management" className="">
        <AnimatedButton>Explore Now</AnimatedButton>
      </Link>
    </div>
  </div>
</div> */}

{/* <div className="flex flex-col px-12 lg:ml-[600px]">
  <div className="bg-[#4338CA] rounded-lg shadow-md max-w-3xl flex flex-row gap-4 mt-20 md:h-[300px] transition-transform transform hover:scale-105">
    <div className="flex-1">
      <img
        src="/images/devandrelease.gif"
        alt="Team brainstorming"
        className="rounded-md h-[500px] md:h-[300px]"
      />
    </div>
    <div className="flex-1 py-8">
      <p className="text-2xl text-white mb-2">E-Commerce Solutions</p>
      <p className="text-white/90 text-md mb-2">
      Transform your online business with our end-to-end e-commerce solutions. From custom store development to seamless integrations, we help you deliver exceptional shopping experiences and drive sales growth.      </p>
      <Link href="/solutions/smallbusinesses/ecommerce-solutions " className="">
        <AnimatedButton>Explore Now</AnimatedButton>
      </Link>
    </div>
  </div>
</div> */}

      </section>

      <section className="bg-[#FECBC4]  md:h-[65vh] h-[100vh] py-20 ">
        <div className="absolute w-full overflow-hidden">
          <div className="flex flex-col items-center justify-center">
            <div className="bg-white rounded-lg shadow-md p-6 max-w-7xl w-full flex flex-col md:flex-row items-center md:h-[44vh] h-[80vh]">
              <div className="flex-1 md:text-left text-center pl-8 mt-4 md:mt-0">
                <h1 className="text-3xl text-gray-800">Startup</h1>
                <p className="mt-4 text-gray-600 text-lg md:mb-10 mb-8">
                  Every great startup begins with a spark of imagination and thrives on relentless execution. Be bold, break boundaries, and let your ambition shape the future.
                </p>
                <Link href="/Startups " className="mt-4 md:mt-0" style={{ marginRight: '10px' }}>
                  <AnimatedButton>Explore</AnimatedButton>
                </Link>
              </div>

              <div className="flex-1 md:text-left text-center pl-8 mt-3 md:mt-0">
                <h1 className="text-3xl text-gray-800">Small Business</h1>
                <p className="mt-4 text-gray-600 text-lg md:mb-10 mb-8">
                Every successful small business starts with a vision and grows through dedication and innovation. Be bold, overcome challenges, and let your drive pave the way to lasting success.                </p>
                <Link href="/Small-Business" className="mt-4 md:mt-0" style={{ marginRight: '10px' }}>
                  <AnimatedButton>Explore</AnimatedButton>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  )
}

export default About;
