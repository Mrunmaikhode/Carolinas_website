"use client"
import React, { useEffect, useState } from "react";
import { updateMetadata } from '../utils/updateMetadata';
import Footer from "@/components/footer-home";
import { Navbar } from "@/components/navbar";
import { Target, Zap, Shield } from "lucide-react";
import Image from "next/image";
import AnimatedButton from '@/components/AnimatedButton'
import Link from 'next/link'
const Services = [
  {
    name: "Startups",
    description:
      "Empowering new ventures with tailored strategies and expert guidance, we help businesses unlock their true potential and achieve sustainable growth. Our approach combines innovative solutions, market insights, and hands-on support to navigate challenges and seize opportunities.",
    image:'/images/startup.png'
  },
  {
    name: "Small Businesses",
    description:
      "We provide scalable solutions designed to accelerate your growth journey and adapt to your evolving needs. By leveraging cutting-edge technologies and strategic expertise, we help you streamline operations, enhance efficiency, and achieve long-term success.",
    image:'/images/smallbusiness.png'
  },
  {
    name: "Build a global Team",
    description:
      "Leverage a global network to build a team of experienced experts who bring diverse perspectives and specialized skills to your business. Our network connects you with top-tier professionals from various industries, ensuring you have the right talent to drive innovation.",
    image: '/images/globe.png'
            
  },
];
const SuccessStories = [
  {
    title: "Tech Start`s Journey",
    description:
      "How a tech startup scaled from 5 to 50 employees in 10 months",
  },
  {
    title: "Global Reach for LocalCraft",
    description: "A small craft business expands to international markets",
  },
  {
    title: "Building InnovateCo`s Dream Team",
    description:
      "Assembling a world-class R&D team across 3 continents and reach tje top of the world",
  },
];
const whyChoose = [
  {
    title: "Global Expertise",
    description:
      "Our process ensures near-perfect data accuracy through double-key data entry, quality checks, validation routines, and verification checks.",
    image: <Target className="w-16 h-16 text-[#FF6B6B]" />,
  },
  {
    title: "Customized Solutions",
    description:
      "At Carolinas, we take our role as temporary stewards of your data seriously. Our security systems include VPNs, SSLs, and PGP encryption.",
    image: <Shield className="w-16 h-16 text-[#FF6B6B]" />,
  },
  {
    title: "24/7 Support",
    description:
      "We guarantee 100% on-time delivery for your urgent data entry needs. Simply share your outsourcing objectives and we'll build a customized solution.",
    image: <Zap className="w-16 h-16 text-[#FF6B6B]" />,
  },
];
const faqs = [
  {
    question: "How does Carolinas supports startups?",
  },
  {
    question: "What service do you offer for small business?",
  },
  {
    question: "How can carolinas help in building global team?",
  },
];
const page = () => {
  const [metadata, setMetadata] = useState([]);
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
                      const newoneMetadata = metadataDocs.find(item => item.title === "Services");
        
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
  return (
    <div className="relative bg-[#DEF1FF]">
      <Navbar />
      <div className="relative z-10 bg-[#DEF1FF] flex justify-center gap-2 px-20 mb-16">
        <div className="max-w-6xl mx-auto mt-20 p-6 pt-20">
          <div className="mb-16">
            <h2 className="text-[35px] font-bold text-center mb-2">
              Discover Tailored solutions for Your Business Needs
            </h2>
            <p className="text-center font-[FK Grotesk Neue Trial] text-[#838383] text-xl mb-10">
              Weathers you`re a startup, Small business or Building a global
              team Carolinas has the right solution for you
            </p>
            <div className="flex justify-center gap-4">
            <Link href="/Get-Started " className='' style={{ marginRight: '10px' }}>
              <AnimatedButton >Get Started</AnimatedButton>
            </Link>
            <Link href="/Services " className='' style={{ marginRight: '10px' }}>
              <AnimatedButton >Explore Services</AnimatedButton>
            </Link>
            </div>
          </div>
        </div>
        <div className="mt-20 p-6">
          <div className="flex items-center gap-2">
            <div>
              <Image
                src={"/images/solution1.png"}
                alt="1"
                width={269}
                height={247}
              ></Image>
            </div>
            <div className="mb-2">
              <Image
                src={"/images/solution2.png"}
                alt="2"
                width={194}
                height={384}
              ></Image>
            </div>

            <div className="relative w-full h-auto">
              <Image
                src={"/images/solution3.png"}
                alt="3"
                width={300}
                height={200}
                className="rounded-lg w-full h-auto"
              />
            </div>
          </div>
          <div className="flex gap-2">
            <div className="relative w-full h-auto">
              <Image
                src={"/images/solution5.png"}
                alt="5"
                width={338}
                height={185}
                className="rounded-lg w-full h-auto"
              />
            </div>
            <div>
              <div className="relative w-full h-auto">
                <Image
                  src={"/images/solution4.png"}
                  alt="4"
                  width={282}
                  height={157}
                  className="rounded-lg w-full h-auto"
                />
              </div>
              <div className="relative w-full h-auto">
                <Image
                  src={"/images/solution6.png"}
                  alt="6"
                  width={394}
                  height={227}
                  className="rounded-lg w-full h-auto"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#DEF1FF]">
        <p className="text-3xl font-mono text-center mb-20">Our Services</p>
        <div className="grid grid-cols-1 md:grid-cols-3 px-20 gap-20 mb-20">
          {Services.map((item, index) => (
            <div
              className="rounded-2xl p-4 w-50 shadow-2xl transition-all duration-500 ease-out hover:shadow-xl hover:-translate-y-2 hover:shadow-x1-white opacity-0.5 hover:animate-fade-in "
              style={{
                background:
                  "linear-gradient(to top left, #473AE0,rgb(181, 179, 239), #E4F0FE, #ECF3FF, #ffffff)",
              }}
              key={index}
            >
              <div className="relative w-full h-auto">
                <Image src={item.image} alt={item.name} width={50} height={50} className="rounded-lg w-full h-auto mb-2 bg-gray-800"/>
              </div>
              <p className="text-black mb-2">{item.name}</p>
              <p className="font-[FK Grotesk Neue Trial] text-gray-600 text-sm mb-6">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
      <div className="bg-[#473AE0] p-16 flex justify-center items-center gap-16">
        <div>
          <div className="relative w-full h-auto">
            <Image
              src={"/images/startups-unscreen.gif"}
              alt="ready to grow"
              width={500}
              height={250}
              className="rounded-2xl w-full h-auto"
            />
          </div>
        </div>
        <div>
          <h1 className="text-[#FFFFFF] font-[FK Grotesk Neue Trial] text-4xl font-bold mb-2">
            Startups
          </h1>
          <p className="text-[#FFFFFF] text-2xl">-Tailored business strategies</p>
          <p className="text-[#FFFFFF] text-2xl">-Expert guidance and mentorship</p>
          <p className="text-[#FFFFFF] text-2xl">-Access to networking oppportunities</p>
          <p className="text-[#FFFFFF] text-xl pt-2 font-[FK Grotesk Neue Trial] mb-8">
            90% of our startup clients ROI growth within 6 months
          </p>
          <Link href="/Get-Started" className='' style={{ marginRight: '10px' }}>
              <AnimatedButton >Get Started Now</AnimatedButton>
            </Link>
        </div>
      </div>
      <div className="bg-[#473AE0] p-16 flex justify-center items-center gap-16">
        <div>
          <h1 className="text-[#FFFFFF] font-[FK Grotesk Neue Trial] text-4xl font-bold mb-2">
            Small Business
          </h1> 
          <p className="text-[#FFFFFF] text-2xl">-Scalable growth solutions</p>
          <p className="text-[#FFFFFF] text-2xl">-Operational efficiency improvements</p>
          <p className="text-[#FFFFFF] text-2xl">-Market expansion strategies</p>
          <p className="text-[#FFFFFF] text-xl pt-2 font-[FK Grotesk Neue Trial]">
            Our small business clients see an average of 40% increase 
          </p>
          <p className="text-[#FFFFFF] text-xl font-[FK Grotesk Neue Trial] mb-8">in revenue
          within the first year</p>
          <Link href="/Get-Started" className='' style={{ marginRight: '10px' }}>
              <AnimatedButton >Get Started Now</AnimatedButton>
            </Link>
        </div>
        <div>
          <div className="relative w-full h-auto">
            <Image
              src={"/images/small-business-unscreen.gif"}
              alt="ready to grow"
              width={500}
              height={200}
              className="rounded-2xl w-full h-auto"
            />
          </div>
        </div>
      </div>
      <div className="bg-[#473AE0] p-16 flex justify-center items-center gap-16 pb-16">
        <div>
          <div>
            <div className="relative w-full h-auto">
              <Image
                src={"/images/global-team-unscreen.gif"}
                alt="ready to grow"
                width={500}
                height={200}
                className="rounded-2xl w-full h-auto"
              />
            </div>
          </div>
        </div>
        <div>
          <h1 className="text-[#FFFFFF] font-[FK Grotesk Neue Trial] text-4xl font-bold mb-2">
            Build a Global Team
          </h1>
          <p className="text-[#FFFFFF] text-2xl">-Access to global talent pool</p>
          <p className="text-[#FFFFFF] text-2xl">-Streamlined recruitments process</p>
          <p className="text-[#FFFFFF] text-2xl">-Cultural integration support</p>
          <p className="text-[#FFFFFF] pt-2 text-lg font-[FK Grotesk Neue Trial] mb-8">
            Clients report a 60% reduction in time to hire for key positions
          </p>
          <Link href="/Get-Started" className='' style={{ marginRight: '10px' }}>
              <AnimatedButton >Get Started Now</AnimatedButton>
            </Link>
        </div>
      </div>
      <div className="bg-[#473AE0] p-16 flex justify-center items-center gap-16">
        <div>
          <div className="relative w-full h-auto">
            <Image
              src={"/images/grow.png"}
              alt="ready to grow"
              width={500}
              height={250}
              className="rounded-2xl w-full h-auto"
            />
          </div>
        </div>
        <div>
          <h1 className="text-[#FFFFFF] font-[FK Grotesk Neue Trial] text-lg font-bold mb-2">
            READY TO GROW?
          </h1>
          <p className="text-[#FFFFFF] font-[FK Grotesk Neue Trial] mb-8">
            Let's connect you with a globally experienced professionals
          </p>
          <Link href="/Get-Started" className='' style={{ marginRight: '10px' }}>
              <AnimatedButton >Get Your Free Estimate Now</AnimatedButton>
            </Link>
        </div>
      </div>
      <div className="bg-[#DEF1FF] pt-16">
        <p className="text-3xl font-mono text-center mb-20">
          Why Choose Carolinas for your Business?
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 px-20 mb-16">
          {whyChoose.map((item, index) => (
            <div
              className="bg-[#473AE0] items-center p-4 rounded-2xl transition-all duration-500 ease-out hover:shadow-xl hover:-translate-y-2 hover:shadow-x1-white opacity-0.5 hover:animate-fade-in"
              key={index}
            >
              <div className=" w-18 h-18 rounded-full flex items-center justify-center mx-auto mb-6 ">
                {item.image}
              </div>
              <p className="font-bold font-[FK Grotesk Neue Trial] text-[#F95B17] text-center text-lg mb-2">
                {item.title}
              </p>
              <p className="font-[FK Grotesk Neue Trial] text-[#FFFFFF] text-center text-sm mb-2">
                {item.description}
              </p>
            </div>
          ))}
        </div>
        <div className="flex justify-center pb-20">
        <Link href="/Get-Started" className='' style={{ marginRight: '10px' }}>
              <AnimatedButton >Get Your Free Estimate Now</AnimatedButton>
            </Link>
          
        </div>
      </div>
      {/* <div className="max-w-6xl mx-auto mt-20 p-6 pb-16">
        <div className="mb-16">
          <h2 className="text-[30px] font-Norm text-center mb-2">
            Got Questions?
          </h2>
        </div>
        {faqs.map((faq, index) => (
          <div key={index} className="mb-6">
            <details className="group  rounded-lg">
              <summary className="flex justify-between items-center w-full p-4 cursor-pointer list-none bg-[#FFFFFF] rounded-lg">
                <span className="text-gray-800 font-[FK Grotesk Neue Trial] font-semibold text-xl ml-6">
                  {faq.question}
                </span>
                <img
                  src="/images/Down.svg"
                  alt="Chevron down"
                  className="w-5 h-5 text-gray-600 transition-transform duration-200 group-open:rotate-180"
                />
              </summary>
              <div className="p-4 bg-[#E9F6FF] border-t border-blue-500">
              </div>
            </details>
          </div>
        ))}
      </div> */}
      <Footer />
    </div>
  );
};

export default page;
