'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { useEffect, useState } from 'react'
import Link from 'next/link'

const useServiceSections = () => {
  const [serviceSections, setServiceSections] = useState([]);

  useEffect(() => {
    const fetchServiceSections = async () => {
      try {
        const response = await fetch('http://localhost:3000/api/servicesection', {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
        });

        if (!response.ok) {
          throw new Error('Failed to fetch service sections');
        }

        const data = await response.json();
        const formattedSections = data.docs.map((doc: any) => ({
          title: doc.title,
          description: doc.description,
          imageSrc: `/servicesection/${doc.filename}`, // Modify image path as needed
          services: doc.services.map((service: any) => service.services), // Dynamically map services
          path: doc.path
        }));

        setServiceSections(formattedSections);
      } catch (error) {
        console.error('Error fetching service sections:', error);
      }
    };

    fetchServiceSections();
  }, []);

  return serviceSections;
};

interface ServiceCardProps {
  title: string
  description: string
  imageSrc: string
  path:string
  services: string[]
  isHighlighted?: boolean
}

function ServiceCard({ title, description, imageSrc, services, isHighlighted, path = '#' }: ServiceCardProps) {
  return (
    <Link href={path || '#'} className='cursor-pointer md:mb-0 mb-4'>
    <motion.div
      initial={{ opacity: 0, y: 20, scale: isHighlighted ? 0.95 : 1 }}
      whileInView={{
        opacity: 1,
        y: 0,
        scale: isHighlighted ? 1.05 : 1,
        transition: {
          duration: 0.5,
          scale: { type: 'spring', stiffness: 100, damping: 15 },
        },
      }}
      whileHover={{ scale: isHighlighted ? 1.08 : 1.03 }}
      viewport={{ once: true }}
      className={`bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-shadow ${
        isHighlighted ? 'ring-4 ring-[#5046E5]' : ''
      }`}
    >
      <div className="aspect-[2/1] relative">
        <Image
          src={imageSrc}
          alt={`Image representing ${title}`}
          fill
          className="object-cover"
        />
      </div>

      <div className="p-6 space-y-4">
        <motion.h3
          className="text-lg md:text-xl font-bold tracking-wide text-center text-gray-800"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          {title}
        </motion.h3>

        <motion.p
          className="text-sm md:text-base text-center text-gray-600"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          {description}
        </motion.p>

        <motion.div
          className="bg-[#5046E5] text-white rounded-2xl p-4 md:p-6 space-y-3"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="flex items-center gap-2 text-xs md:text-sm"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + index * 0.1 }}
            >
              <ArrowRight className="w-4 h-4 flex-shrink-0" />
              <span>{service}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.div>
    </Link>
  );
}

export function ServicesSection() {
  const serviceSections = useServiceSections();

  return (
    <section className="bg-blue-50 py-12 md:py-20">
      <div className="container mx-auto px-4 md:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-4xl lg:text-5xl font-bold font-Arial text-center text-gray-800 mb-12"
        >
          Our Services
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {serviceSections.length > 0 ? (
            serviceSections.map((service, index) => (
              
              <ServiceCard
                key={index}
                {...service}
                isHighlighted={index === 1} // Highlight the second card
              />
            ))
          ) : (
            <div>Loading...</div> // Add a loading state for when data is being fetched
          )}
        </div>
      </div>
    </section>
  );
}

// 'use client'

// import { motion } from 'framer-motion'
// import Image from 'next/image'
// import { ArrowRight } from 'lucide-react'
// import { useEffect, useState } from 'react'

// interface ServiceCardProps {
//   title: string
//   description: string
//   imageSrc: string
//   services: string[]
//   isHighlighted?: boolean
// }

// function ServiceCard({ title, description, imageSrc, services, isHighlighted = false }: ServiceCardProps) {
//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 20, scale: isHighlighted ? 0.95 : 1 }}
//       whileInView={{
//         opacity: 1,
//         y: 0,
//         scale: isHighlighted ? 1.05 : 1,
//         transition: {
//           duration: 0.5,
//           scale: { type: 'spring', stiffness: 100, damping: 15 },
//         },
//       }}
//       whileHover={{ scale: isHighlighted ? 1.08 : 1.03 }}
//       viewport={{ once: true }}
//       className={`bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-shadow ${
//         isHighlighted ? 'ring-4 ring-[#5046E5]' : ''
//       }`}
//     >
//       <div className="aspect-[2/1] relative">
//         <Image
//           src={imageSrc}
//           alt={`Image representing ${title}`}
//           fill
//           className="object-cover"
//         />
//       </div>

//       <div className="p-6 space-y-4">
//         <motion.h3
//           className="text-lg md:text-xl font-bold tracking-wide text-center text-gray-800"
//           initial={{ opacity: 0 }}
//           whileInView={{ opacity: 1 }}
//           transition={{ delay: 0.2 }}
//         >
//           {title}
//         </motion.h3>

//         <motion.p
//           className="text-sm md:text-base text-center text-gray-600"
//           initial={{ opacity: 0 }}
//           whileInView={{ opacity: 1 }}
//           transition={{ delay: 0.3 }}
//         >
//           {description}
//         </motion.p>

//         <motion.div
//           className="bg-[#5046E5] text-white rounded-2xl p-4 md:p-6 space-y-3"
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.4, duration: 0.5 }}
//         >
//           {services.map((service, index) => (
//             <motion.div
//               key={index}
//               className="flex items-center gap-2 text-xs md:text-sm"
//               initial={{ opacity: 0, x: -20 }}
//               whileInView={{ opacity: 1, x: 0 }}
//               transition={{ delay: 0.5 + index * 0.1 }}
//             >
//               <ArrowRight className="w-4 h-4 flex-shrink-0" />
//               <span>{service}</span>
//             </motion.div>
//           ))}
//         </motion.div>
//       </div>
//     </motion.div>
//   )
// }

// const services = [
//   {
//     title: 'STARTUPS',
//     description:
//       "We leverage AI-driven solutions to enhance your startup's efficiency and precision.",
//     imageSrc: '/images/services1.gif',
//     // imageSrc: '/servicesection/ss.png',
//     services: [
//      'MVP (Minimum Viable Product) Development',
//       'POC (Proof of Concept) Development',
//       'Custom Software Development',
//       'Technology Consulting',
//       'UI/UX Design',
//       'Web and Mobile App Development',
//       'API Development and Integration',
//       'Quality Assurance and Testing',
//       'Deployment and Release Management',
//       'Post-Launch Support',
//       'Build A Team',
//     ],
//   },
//   {
//     title: 'BUILD A GLOBAL TEAM',
//     description:
//       'We help you build a global team by providing skilled, scalable, and comprehensive back-office solutions.',
//     imageSrc: '/images/services2.gif',
//     services: [
//       'Talent Acquisition',
//       'Team Setup and Management',
//       'Technical Screening and Assessment',
//       'Onboarding Support',
//       'HR and Administrative Support',
//       'Project Management Support',
//     ],
//   },
//   {
//     title: 'SMALL BUSINESSES',
//     description:
//       'We provide fast, cost-effective, and precise data entry, and tagging services tailored for small businesses.',
//     imageSrc: '/images/services3.gif',
//     services: [
//       'Website Development',
//       'SEO (Search Engine Optimization)',
//       'PPC (Pay-Per-Click) Advertising',
//       'Content Marketing',
//       'Graphic Design',
//       'E-commerce Solutions',
//       'Analytics and Reporting',
//       'CRM Setup',
//       'Technical Support and Maintenance',
//     ],
//   },
// ]

// export function ServicesSection() {
  
//   return (
//     <section className="bg-blue-50 py-12 md:py-20">
//       <div className="container mx-auto px-4 md:px-8">
//         <motion.h2
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.5 }}
//           className="text-3xl md:text-4xl lg:text-5xl font-extrabold font-Arial text-center text-gray-800 mb-12"
//         >
//           Our Services
//         </motion.h2>

//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
//           {services.map((service, index) => (
//             <ServiceCard
//               key={index}
//               {...service}
//               isHighlighted={index === 1} // Highlight the second card
//             />
//           ))}
//         </div>
//       </div>
//     </section>
//   )
// }
