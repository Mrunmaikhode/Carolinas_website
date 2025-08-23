"use client";

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ChevronDown, ChevronUp } from 'lucide-react';

const solutions = [
  {
    title: 'STARTUPS',
    image: '/images/startups.gif',
    link: '/Startups',
    services: [
      { name: 'MVP (Minimum Viable Product) Development', slug: 'mvp' },
      { name: 'POC (Proof of Concept) Development', slug: 'poc' },
      { name: 'Custom Software Development', slug: 'custom-software' },
      { name: 'Technology Consulting', slug: 'technology-consulting' },
      { name: 'Web and Mobile App Development', slug: 'web-and-mobile-app' },
      { name: 'API Development and Integration', slug: 'api-development' },
      { name: 'Quality Assurance and Testing', slug: 'quality-assurance' },
      { name: 'Deployment and Release Management', slug: 'deployment' },
      { name: 'Post-Launch Support', slug: 'post-launch-support' },
      { name: 'Build A Team', slug: 'build-a-team' },
    ],
  },
  {
    title: 'SMALL BUSINESSES',
    image: '/images/small business.gif',
    link: '/Small-Business',
    services: [
      { name: 'Website Development', slug: 'websitedevelopment' },
      { name: 'SEO (Search Engine Optimization)', slug: 'seo' },
      { name: 'PPC (Pay-Per-Click) Advertising', slug: 'ppc' },
      { name: 'Content Marketing', slug: 'content-marketing' },
      { name: 'Graphic Design', slug: 'graphic-design' },
      { name: 'E-commerce Solutions', slug: 'ecommerce-solutions' },
      { name: 'Analytics and Reporting', slug: 'analytics-reporting' },
      { name: 'CRM Setup', slug: 'crm-setup' },
      { name: 'Technical Support and Maintenance', slug: 'technical-support' },
    ],
  },
  {
    title: 'BUILD A GLOBAL TEAM',
    image: '/images/global team.gif',
    link: '/Global-Team',
    services: [
      { name: 'Talent Acquisition', slug: 'talent-aq' },
      { name: 'Team Setup and Management', slug: 'team-setup' },
      { name: 'Technical Screening and Assessment', slug: 'technical-screening' },
      { name: 'Onboarding Support', slug: 'onboarding-support' },
      { name: 'HR and Administrative Support', slug: 'hr-support' },
      { name: 'Project Management Support', slug: 'project-management' },
    ],
  },
];

export function SolutionsDropdown({ isOpen }: { isOpen: boolean }) {
  const [openSection, setOpenSection] = useState<string | null>(null);

  const toggleSection = (title: string) => {
    setOpenSection(openSection === title ? null : title);
  };

  const [solutions, setSolutions] = useState([]);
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
        const fetched = data.docs[0]; // Your actual data

        // Update the `solutions` state based on the API structure
        const updatedSolutions = [
          {
            title: 'STARTUPS',
            image: '/images/startups.gif',
            link: '/Startups',
            services: fetched.startups.map((item) => ({
              name: item.startups,
              slug: item.link.split('/').pop(), // last part of the URL
            })),
          },
          {
            title: 'SMALL BUSINESSES',
            image: '/images/small business.gif',
            link: '/Small-Business',
            services: fetched.smallBussiness.map((item) => ({
              name: item.smallBussiness,
              slug: item.link.split('/').pop(),
            })),
          },
          {
            title: 'BUILD A GLOBAL TEAM',
            image: '/images/global team.gif',
            link: '/Global-Team',
            services: fetched.globalTeam.map((item) => ({
              name: item.globalTeam,
              slug: item.link.split('/').pop(),
            })),
          },
        ];

        setFooterData(fetched);
        setSolutions(updatedSolutions);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchFooterData();
  }, []);

  if (loading) return <div>Loading solution dropdown...</div>;
  if (error) return <div>Error: {error}</div>;
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.2 }}
          className="w-full bg-[#1a1147] text-white  mr-2.5 rounded-b-3xl" // Added mx-2.5 for 10px margin on left and right
        >
          <div className="w-full py-8 px-4">
            <div className="hidden lg:block max-w-7xl mx-auto">
              <div className="grid grid-cols-3 gap-8">
              {solutions.map((section, index) => (
                  <div key={index} className="space-y-6">
                    <Link href={section.link} className="block">
                      <h3 className="text-lg font-semibold tracking-wide border-b border-gray-700 pb-2 hover:text-blue-400 transition-colors">
                        {section.title}
                      </h3>
                    </Link>
                    <div className="relative h-40 rounded-lg overflow-hidden">
                      <Image
                        src={section.image}
                        alt={section.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <ul className="space-y-2">
                      {section.services.map((service, serviceIndex) => (
                        <li key={serviceIndex}>
                          <Link
                            href={`/solutions/${section.title.toLowerCase().replace(/\s+/g, '')}/${service.slug}`}
                            className="group flex items-center text-gray-300 hover:text-white transition-colors"
                          >
                            <span className="text-sm">{service.name}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:hidden space-y-4">
              {solutions.map((section, index) => (
                <div key={index} className="border-b border-gray-700 pb-4 last:border-b-0 last:pb-0">
                  <button
                    onClick={() => toggleSection(section.title)}
                    className="w-full flex justify-between items-center text-left"
                  >
                    <h3 className="text-lg font-semibold tracking-wide hover:text-blue-400 transition-colors">
                      {section.title}
                    </h3>
                    {openSection === section.title ? (
                      <ChevronUp className="w-5 h-5" />
                    ) : (
                      <ChevronDown className="w-5 h-5" />
                    )}
                  </button>
                  <AnimatePresence>
                    {openSection === section.title && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <div className="mt-4">
                          <ul className="space-y-2">
                            {section.services.map((service, serviceIndex) => (
                              <li key={serviceIndex}>
                                <Link
                                  href={`/solutions/${section.title.toLowerCase().replace(/\s+/g, '')}/${service.slug}`}
                                  className="group flex items-center text-gray-300 hover:text-white transition-colors"
                                >
                                  <span className="text-sm">{service.name}</span>
                                  {/* {index === 1 && serviceIndex === 1 && (
                                    <ArrowRight className="w-4 h-4 ml-2 opacity-100" />
                                  )} */}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

