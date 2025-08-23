"use client"
import React, { useEffect, useRef, useState } from "react";
import { updateMetadata } from '../utils/updateMetadata';
import Image from "next/image";
import Footer from '@/components/footer-home';
import { Navbar } from '@/components/navbar';
import AnimatedButton from '@/components/AnimatedButton';
import Link from 'next/link';
import { FaLaptopCode, FaSearch, FaBullhorn, FaPen, FaChartLine, FaCogs, FaBox, FaUsers } from 'react-icons/fa';
import VantaBackground from "@/components/VantaBackground";
import { AnimatedBackground } from "@/components/VantaBackground"

const LOGOS = [
  { name: 'Build A Global Team' },
  { name: 'Build A Global Team' },
];
const services = [
  { name: "Website Development", icon: <FaLaptopCode /> },
  { name: "SEO (Search Engine Optimization)", icon: <FaSearch /> },
  { name: "PPC (Pay-Per-Click) Advertising", icon: <FaBullhorn /> },
  { name: "Content Marketing", icon: <FaPen /> },
  { name: "E-commerce Solutions", icon: <FaBox /> },
  { name: "Analytics and Reporting", icon: <FaChartLine /> },
  { name: "CRM Setup", icon: <FaUsers /> },
  { name: "Graphic Design", icon: <FaPen /> },
  { name: "Technical Support and Maintenance", icon: <FaCogs /> },
];

const About = () => {
  const [duplicatedLogos, setDuplicatedLogos] = useState(LOGOS);
  const [metadata, setMetadata] = useState([]);
  const [smallBussinessData, setSmallBussinessData] = useState([]);
  const [smallbusiness, setSmallbusiness] = useState([]);

  useEffect(() => {
    const fetchsmallbusiness = async () => {
      try {
        const response = await fetch('http://localhost:3000/api/smallbusiness', {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
        });

        if (!response.ok) {
          throw new Error('Failed to fetch smallbusiness sections');
        }

        const data = await response.json();

        const formattedSections = data.docs.map((doc: any) => ({
          id: doc.id,
          title: doc.title,
          description: doc.description,
          imageSrc: doc.url,
          thumbnail: doc.thumbnailURL,
          createdAt: doc.createdAt,
          updatedAt: doc.updatedAt,
          mimeType: doc.mimeType,
          path: doc.path,
        }));

        setSmallbusiness(formattedSections);
      } catch (error) {
        console.error('Error fetching startups sections:', error);
      }
    };
    fetchsmallbusiness();
  }, []);

  useEffect(() => {
    const fetchSmallBusinessData = async () => {
      try {
        const response = await fetch(`http://localhost:3000/api/smallbusinesspage`, {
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

        if (jsonData && Array.isArray(jsonData.docs)) {
          setSmallBussinessData(jsonData.docs);
        } else {
          console.warn("Unexpected response structure:", jsonData);
        }
      } catch (err) {
        console.error("Error fetching data:", err.message);
      }
    };

    fetchSmallBusinessData();
  }, []);

  useEffect(() => {
    const fetchMetadata = async () => {
      try {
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

        const metadataDocs = data?.docs;

        if (metadataDocs && Array.isArray(metadataDocs)) {
          const newoneMetadata = metadataDocs.find(item => item.title === "Small Business");

          if (newoneMetadata) {
            const { title, description, keywords } = newoneMetadata;

            setMetadata([newoneMetadata]);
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
      <Navbar />
      <section className="max-w-7xl mt-16 mx-auto px-4 py-20 flex items-center justify-between flex-col lg:flex-row"> 
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl lg:text-5xl tracking-tight mb-6">
              SMALL BUSINESS
            </h1>
            {smallBussinessData.map((data, index) => (
              <p key={index} className="text-lg  text-muted-foreground mb-8">{data.description}</p>
            ))}
            <Link href="/Get-Started" className="mb-4 sm:mb-0" style={{ marginRight: '10px' }}>
              <AnimatedButton>Get Started Today</AnimatedButton>
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-b from-[#5046E5] from-[80%] to-blue-50 max-w-10xl md:h-[520px] h-[80vh] py-6">
        <div className="absolute w-full overflow-hidden px-2">
          <div className="relative flex overflow-hidden py-4">
            <div className="animate-marquee flex items-center space-x-16 whitespace-nowrap">
              {services.map((service, idx) => (
                <div key={`${service.name}-${idx}`} className="flex items-center justify-center space-x-4">
                  <span className="text-white sm:text-5xl md:text-3xl text-3xl">{service.icon}</span>
                  <h2 className="text-white sm:text-5xl md:text-3xl font-bold text-xl">{service.name}</h2>
                </div>
              ))}
            </div>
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
        </div>

        {smallBussinessData.map((data, index) => (
          <div key={index} className="flex flex-col items-center justify-center px-26 mt-12">
            <div className="bg-white rounded-lg shadow-md p-6 max-w-5xl w-full flex flex-col sm:flex-row items-center mt-16">
              <div className="flex-1 w-full flex justify-center items-center">
                <img
                  src={`/smallbusiness/${data.filename}`}
                  alt="Team brainstorming"
                  className="rounded-md  w-full h-auto"
                />
              </div>
              <div className="flex-1 md:text-left text-center pl-8 mt-4 sm:mt-0">
                <h1 className="text-3xl text-gray-800">{data.sectiontitle}</h1>
                <p className="mt-4 text-gray-600 text-lg mb-4">
                  {data.sectiondescription}
                </p>
                <Link href="/Services" className="mb-4" style={{ marginRight: '10px' }}>
                  <AnimatedButton>Explore Services</AnimatedButton>
                </Link>
              </div>
            </div>
          </div>
        ))}
      </section>

      <section className="relative overflow-hidden md:h-[520vh] h-[570vh]">
        <AnimatedBackground
          color1="#EEF3FF"
          color2="#4338CA"
          color3="#ffd7d7"
          numberOfShapes={20}
          minSize={30}
          minDuration={15}
          maxDuration={30}
        >
          <div className="">
            {smallbusiness.map((data, index) => (
              <div key={index} className={`flex z-10 flex-col items-center  md:px-12 px-6 ${index % 2 === 0 ? "lg:ml-[450px]" : "md:items-end lg:mr-[450px]"}`}>
                <div className="bg-[linear-gradient(to_bottom,#eff6ffbd,#5046E5bd_15%,#5046E5bd_85%,#eff6ffbd_100%)] rounded-lg shadow-md  md:h-[300px] flex md:flex-row flex-col md:w-[50vw] w-[90vw] md:mx-10 gap-8 md:mt-20 mt-10 transition-transform transform hover:scale-105">
                  <div className="flex-1 rounded-lg overflow-hidden bg-white">
                    <img
                      src={data.imageSrc}
                      alt="Team brainstorming"
                      className=" rounded-lg h-[250px] md:h-[300px]"
                    />
                  </div>
                  <div className="flex-1 md:text-left text-center  py-4">
                    <p className="text-2xl text-white mb-2">{data.title}</p>
                    <p className="text-white/90 text-md mb-2">
                      {data.description}
                    </p>
                    <Link href={data.path}>
                      <AnimatedButton>Explore Now</AnimatedButton>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </AnimatedBackground>
      </section>

      <section className="bg-[#FECBC4] max-w-10xl md:h-[67vh] h-[100vh] py-20 ">
        <div className="absolute w-full overflow-hidden">
          <div className="flex flex-col items-center justify-center">
            <div className="bg-white rounded-lg shadow-md p-6 max-w-7xl w-full flex flex-col sm:flex-row ">
               <div className="flex-1 md:text-left text-center p-6">
                  <h1 className="text-3xl text-gray-800">Startup</h1>
                  <p className="mt-4 text-gray-600 text-lg">
                  Every great startup begins with a spark of imagination and thrives on relentless execution. Be bold, break boundaries, and let your ambition shape the future.
                  </p>
                  <Link href="/Startups" className="mt-9 inline-block">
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
        </div>
      </section>
      <Footer />
    </main>
  );
};

export default About;

{/* <div className="flex flex-col  px-12 lg:ml-[600px]">
          <div className="bg-[#4338CA] rounded-lg shadow-md  max-w-3xl md:h-[300px] flex flex-row gap-8 mt-20  transition-transform transform hover:scale-105">
            <div className="flex-1 ">
              <img
                src="/images/cards.gif"
                alt="Team brainstorming"
                className="rounded-md h-[470px] md:h-[300px]"
              />
            </div>
            <div className="flex-1  py-4">
              <p className=" text-2xl text-white mb-2">Web Development</p>
              <p className="text-white/90 text-md mb-2">
                We bring your ideas to life with responsive, scalable, and high-performance web solutions. From startups to small businesses, our focus is on building intuitive, user-friendly websites that drive growth and success.
              </p>
              <Link href="/solutions/smallbusinesses/websitedevelopment " className="" >
                <AnimatedButton >Explore Now</AnimatedButton>
              </Link>
            </div>
          </div>
        </div> */}

        {/* <div className="flex flex-col px-12 ">
          <div className="bg-[#4338CA] rounded-lg shadow-md max-w-3xl md:h-[300px] flex flex-row gap-8 mt-20 transition-transform transform hover:scale-105">
            <div className="flex-1">
              <img
                src="/images/mvp.gif"
                alt="Team brainstorming"
                className="rounded-md h-[470px] md:h-[300px] "
              />
            </div>
            <div className="flex-1 py-4">
              <p className="text-2xl text-white mb-2">POC (Proof of Concept) Development</p>
              <p className="text-white/90 text-md mb-2">
                Transform your ideas into reality with a proof of concept that validates your vision. Be bold, innovate fearlessly, and let your ambition pave the way for groundbreaking solutions.
              </p>
              <Link href="/solutions/startups/poc " className="" >
                <AnimatedButton>Explore Now</AnimatedButton>
              </Link>
            </div>
          </div>
        </div> */}

        {/* <div className="flex flex-col px-12 lg:ml-[600px]">
          <div className="bg-[#4338CA] rounded-lg shadow-md max-w-3xl flex flex-row gap-8 mt-20 md:h-[300px] transition-transform transform hover:scale-105">
            <div className="flex-1">
              <img
                src="/images/poc.gif"
                alt="Team brainstorming"
                className="rounded-md h-[470px] md:h-[300px]"
              />
            </div>
            <div className="flex-1 py-4">
              <p className="text-2xl text-white mb-2">SEO (Search Engine Optimization)</p>
              <p className=" text-white/90 text-md mb-2">
                Boost your digital presence with tailored SEO strategies. From the Carolinas to the world, we help you achieve visibility and success.
              </p>
              <Link href=" /solutions/smallbusinesses/seo" className="" >
                <AnimatedButton>Explore Now</AnimatedButton>
              </Link>
            </div>
          </div>
        </div> */}

        {/* <div className="flex flex-col px-12 ">
          <div className="bg-[#4338CA] rounded-lg shadow-md max-w-3xl  flex flex-row gap-8 mt-20 md:h-[300px]  transition-transform transform hover:scale-105">
            <div className="flex-1">
              <img
                src="/images/customsd.gif"
                alt="Team brainstorming"
                className="rounded-md h-[470px] md:h-[300px]"
              />
            </div>
            <div className="flex-1 py-4">
              <p className="text-2xl text-white mb-2">PPC (Pay-per-Click) Advertisement</p>
              <p className=" text-white/90 text-md mb-2">
                Drive instant traffic and measurable results with precision-targeted PPC campaigns. Transform ambition into action and see your business thrive.
              </p>
              <Link href=" /solutions/smallbusinesses/ppc" className="" >
                <AnimatedButton>Explore Now</AnimatedButton>
              </Link>
            </div>
          </div>
        </div> */}

        {/* <div className="flex flex-col px-12 lg:ml-[600px]">
          <div className="bg-[#4338CA] rounded-lg shadow-md max-w-3xl md:h-[300px] flex flex-row gap-8 mt-20 h-[300px] transition-transform transform hover:scale-105">
            <div className="flex-1">
              <img
                src="/images/techconsult.gif"
                alt="Team brainstorming"
                className="rounded-md h-[300px]"
              />
            </div>
            <div className="flex-1">
              <p className="text-2xl text-white mb-2">Content Marketing</p>
              <p className="text-white/90 text-md mb-4">
                Engage, inform, and inspire your audience with impactful content. Build trust, drive traffic, and turn connections into lasting success.
              </p>
              <Link href=" /solutions/smallbusinesses/content-marketing" className=""  >
                <AnimatedButton>Explore Now</AnimatedButton>
              </Link>
            </div>
          </div>
        </div> */}

        {/* <div className="flex flex-col px-12">
          <div className="bg-[#4338CA] rounded-lg shadow-md max-w-3xl flex flex-row gap-8 mt-20 md:h-[300px] transition-transform transform hover:scale-105">
            <div className="flex-1">
              <img
                src="/images/webandmobiledev.gif"
                alt="Team brainstorming"
                className="rounded-md h-[470px] md:h-[300px]"
              />
            </div>
            <div className="flex-1 py-4">
              <p className="text-2xl text-white mb-2">Graphics Design</p>
              <p className="text-white/90 text-md mb-2">
                Bring your vision to life with stunning visuals. Elevate your brand with designs that captivate, communicate, and leave a lasting impression.       </p>
              <Link href=" /solutions/smallbusinesses/graphic-design" className="" >
                <AnimatedButton>Explore Now</AnimatedButton>
              </Link>
            </div>
          </div>
        </div> */}