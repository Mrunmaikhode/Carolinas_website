"use client"
import Link from "next/link"
import { useEffect, useState } from "react";
import { Facebook, Instagram, Linkedin, Twitter } from 'lucide-react'

export default function Footer() {
  const [circles, setCircles] = useState([]);
  const [footerData, setFooterData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchFooterData = async () => {
      try {
        const response = await fetch('http://localhost:3000/api/footer');
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const data = await response.json();
        setFooterData(data.docs[0]); // Assuming only one document as in the example
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchFooterData();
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
  return (<>
  {loading && <p>Loading footer...</p>}
      {error && <p>Error: {error}</p>}
      {footerData && (
    <footer style={{
      position: "relative",
      width: "100%",
      overflow: "hidden",
    }} className="bg-[#4834d4] text-white py-12">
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
          {/* Logo Section */}
          <div className="lg:col-span-1">
            <h2 className="text-2xl font-bold tracking-tight">{footerData.title}</h2>
            <h1 className="mt-6">{footerData.descriptionOne}</h1>
            <h1 className="mt-6">{footerData.descriptionTwo}</h1>
            {/* <h1 className="mt-6">We are on a mission to empower businesses worldwide with innovative solutions and expert teams.</h1>
            <h1 className="mt-6">Our focus is on delivering results that truly impact your business, creating long-term value and partnerships.</h1> */}
          </div>

          {/* Solutions Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold uppercase text-orange-300">Startups</h3>
            <ul className="space-y-2">
            {footerData?.startups?.map((item) => (
              <li key={item.id}>
                <Link href={item.link} className="hover:text-orange-200">
                  {item.startups}
                </Link>
              </li>
            ))}</ul>
            {/* <ul className="space-y-2">
              <li><Link href="/Startups" className="hover:text-orange-200">Startups</Link></li>
              <li><Link href="/solutions/startups/mvp" className="hover:text-orange-200">MVP Development</Link></li>
              <li><Link href="/solutions/startups/poc" className="hover:text-orange-200">POC Development</Link></li>
              <li><Link href="/solutions/startups/custom-software" className="hover:text-orange-200">Custom Software Development</Link></li>
              <li><Link href="/solutions/startups/web-and-mobile-app" className="hover:text-orange-200">Web and Mobile App Development</Link></li>
              <li><Link href="/solutions/startups/api-development" className="hover:text-orange-200">API Development and Integration</Link></li>
              <li><Link href="/solutions/startups/post-launch-support" className="hover:text-orange-200">Post Launch Support</Link></li>
            </ul> */}
          </div>

          {/* Small Business Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-orange-300">SMALL BUSINESSES</h3>
            <ul className="space-y-2">
            {footerData?.smallBussiness?.map((item) => (
              <li key={item.id}>
                <Link href={item.link} className="hover:text-orange-200">
                  {item.smallBussiness}
                </Link>
              </li>
            ))}
            {/* <li><Link href="/solutions/smallbusinesses/websitedevelopment" className="hover:text-orange-200">Website Development</Link></li>
              <li><Link href="/solutions/smallbusinesses/seo" className="hover:text-orange-200">SEO (Search Engine Optimization)</Link></li>
              <li><Link href="/solutions/smallbusinesses/ppc" className="hover:text-orange-200">PPC (Pay-Per-Click) Advertising</Link></li>
              <li><Link href="/solutions/smallbusinesses/content-marketing" className="hover:text-orange-200">Content Marketing</Link></li>
              <li><Link href="/solutions/smallbusinesses/graphic-design" className="hover:text-orange-200">Graphic Design</Link></li>
              <li><Link href="/solutions/smallbusinesses/ecommerce-solutions" className="hover:text-orange-200">E-commerce Solutions</Link></li>
              <li><Link href="/solutions/smallbusinesses/analytics-reporting" className="hover:text-orange-200">Analytics and Reporting</Link></li> */}
            </ul>
          </div>

          {/* Build A Global Team Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-orange-300">BUILD A GLOBAL TEAM</h3>
            <ul className="space-y-2">
            {footerData?.globalTeam?.map((item) => (
              <li key={item.id}>
                <Link href={item.link} className="hover:text-orange-200">
                  {item.globalTeam}
                </Link>
              </li>
            ))}
            {/* <li><Link href="/solutions/buildaglobalteam/talent-aq" className="hover:text-orange-200">Talent Acquisition</Link></li>
              <li><Link href="/solutions/buildaglobalteam/team-setup" className="hover:text-orange-200">Team Setup and Management</Link></li>
              <li><Link href="/solutions/buildaglobalteam/technical-screening" className="hover:text-orange-200">Technical Screening and Assessment</Link></li>
              <li><Link href="/solutions/buildaglobalteam/onboarding-support" className="hover:text-orange-200">Onboarding Support</Link></li>
              <li><Link href="/solutions/buildaglobalteam/hr-support" className="hover:text-orange-200">HR and Administrative Support</Link></li>
              <li><Link href="/solutions/buildaglobalteam/project-management" className="hover:text-orange-200">Project Management Support</Link></li> */}
            </ul>
          </div>

          {/* Resources Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-orange-300">RESOURCES</h3>
            <ul className="space-y-2">
              {/* <li><Link href="/CaseStudy" className="hover:text-orange-200">Case Studies</Link></li>
              <li><Link href="/Business-startup" className="hover:text-orange-200">Business Startup Support</Link></li>
              <li><Link href="/Blog" className="hover:text-orange-200">Blog</Link></li> */}
              {footerData?.resources?.map((item) => (
              <li key={item.id}>
                <Link href={item.link} className="hover:text-orange-200">
                  {item.resources}
                </Link>
              </li>
            ))}
            </ul>

            <h3 className="text-lg font-semibold text-orange-300 pt-4">ABOUT</h3>
            <ul className="space-y-2">
              {/* <li><Link href="/About" className="hover:text-orange-200">About</Link></li>
              <li><Link href="/Pricing" className="hover:text-orange-200">Pricing</Link></li>
              <li><Link href="/FAQ" className="hover:text-orange-200">FAQs</Link></li> */}
              {footerData?.about?.map((item) => (
              <li key={item.id}>
                <Link href={item.link} className="hover:text-orange-200">
                  {item.about}
                </Link>
              </li>
            ))}
            </ul>
          </div>

          {/* Contact Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-orange-300">GET IN TOUCH</h3>
            <ul className="space-y-2">
            {footerData?.getInTOuch?.map((item) => (
              <li key={item.id}>
                {/* <Link href={item.link} className="hover:text-orange-200">
                  {item.getInTOuch}
                </Link> */}
                <a href={`mailto:${item.link}`} className="hover:text-orange-200">info@carolinas.Dev</a>
              </li>
            ))}
              {/* <li><a href="mailto:info@carolinas.com" className="hover:text-orange-200">info@carolinas.Dev</a></li> */}
                {/* <li><Link href="/contact" className="hover:text-orange-200">Contact</Link></li> */}
            </ul>

            {/* Social Media Icons */}
            <div className="flex space-x-4 pt-4">
              <Link href="#" className="hover:text-orange-200 bg-[#3b2da3] p-2 rounded-lg">
                <Facebook className="w-5 h-5" />
              </Link>
              <Link href="#" className="hover:text-orange-200 bg-[#3b2da3] p-2 rounded-lg">
                <Instagram className="w-5 h-5" />
              </Link>
              <Link href="#" className="hover:text-orange-200 bg-[#3b2da3] p-2 rounded-lg">
                <Linkedin className="w-5 h-5" />
              </Link>
              <Link href="#" className="hover:text-orange-200 bg-[#3b2da3] p-2 rounded-lg">
                <Twitter className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Copyright Section */}
        <div className="border-t border-[#3b2da3] mt-8 pt-8 flex flex-col md:flex-row justify-center items-center text-sm">
          <p>© Copyright 2025 Carolinas Dev | All Rights Reserved</p>
          {/* <div className="flex space-x-4 mt-4 md:mt-0">
            <Link href="/privacy" className="hover:text-orange-200">Privacy Policy</Link>
            <Link href="/disclaimer" className="hover:text-orange-200">Disclaimer</Link>
          </div> */}
        </div>
      </div>
    </footer>
    )}
    </>
  )
}

