"use client"
import React, { useEffect, useState } from "react";
import { updateMetadata } from '../../../utils/updateMetadata';
import { motion } from "framer-motion"
// import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/Card"
import { CheckCircle, DollarSign, Users } from 'lucide-react'
import Footer from '@/components/footer-home'
import { Navbar } from '@/components/navbar'
import AnimatedButton from '@/components/AnimatedButton';
import Link from 'next/link';
import ImageDisplay2 from "@/components/ImageDisplay2";

// Type definitions
interface WhyItem {
  why: string;
}

interface StartupSubpageCard {
  title: string;
  description: string;
  image: {
    id: string;
  };
}

interface StartupPageData {
  id: string;
  titleone: string;
  titletwo: string;
  description: string;
  ctatitle: string;
  ctadescription: string;
  why: WhyItem[];
  StartupSubpagesCard: StartupSubpageCard[];
}

interface MetadataItem {
  titleone: string;
  title: string;
  description: string;
  keywords: Array<{ keyword: string }>;
}
// Animation variants
const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.3,
      duration: 0.5,
      ease: "easeOut"
    }
  })
}

// Create a motion div wrapper instead of trying to animate the Card directly
const MotionWrapper = motion.div

export default function Home() {
  const [metadata, setMetadata] = useState<MetadataItem[]>([]);
  const [startupPageData, setStartupPageData] = useState<StartupPageData[]>([]);
  const [startupsubpagedata, setStartupSubpageData] = useState<StartupSubpageCard[]>([]);
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
         
           useEffect(() => {
             const fetchData = async () => {
               try {
                 const response = await fetch("http://localhost:3000/api/startupsubpages");
                 if (!response.ok) {
                   throw new Error(`HTTP error! Status: ${response.status}`);
                 }
                 const result = await response.json();
                 console.log("Fetched startup subpage data:", result);
                 setData(result.docs); 
                 console.log("startupsubpagedata")
               } catch (err) {
                 setError(err instanceof Error ? err.message : 'An error occurred');
               } finally {
                 setLoading(false);
               }
             };
         
             fetchData();
           }, []);
      useEffect(() => {
       const fetchStartupPageData = async () => {
           try {
               // Fetch startup page data from the API
               const response = await fetch(`http://localhost:3000/api/startupsubpages?pagination=false`, {
                   method: 'GET',
                   headers: {
                       'Content-Type': 'application/json',
                   },
               });
     
               if (!response.ok) {
                   console.error('Failed to fetch startup page data');
                   throw new Error('Failed to fetch startup page data');
               }
     
               const data = await response.json();
               console.log('Fetched startup page data:', data);
     
               // Extract the `docs` array from the response
               const startupDocs = data?.docs;
     
               if (startupDocs && Array.isArray(startupDocs)) {
                   // Find the page data with titleone "POC"
                   const pocPageData = startupDocs.find((item: any) => item.titleone === "Deployment and Release Management ") as StartupPageData;
     
                   if (pocPageData) {
                       console.log('Found POC page data:', pocPageData);
                       
                       // Set the startup page data
                       setStartupPageData([pocPageData]);
                       
                       // Set the startup subpage cards data
                       if (pocPageData.StartupSubpagesCard && Array.isArray(pocPageData.StartupSubpagesCard)) {
                           setStartupSubpageData(pocPageData.StartupSubpagesCard);
                       }
                   } else {
                       console.log('No POC page data found');
                   }
               } else {
                   console.log('No startup page data found');
               }
           } catch (error) {
               console.error('Error fetching startup page data:', error);
           }
       };
                          
     fetchStartupPageData();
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
                   // Find the metadata with title "POC"
                   const newoneMetadata = metadataDocs.find((item: any) => item.titleone === "Deployment and Release Management ") as MetadataItem;
     
                   if (newoneMetadata) {
                       // Set description, keywords, and title
                       console.log('Found matching metadata:', newoneMetadata);
     
                       const { title, description, keywords } = newoneMetadata;
     
                       setMetadata([newoneMetadata]); // Update the state if required
                       updateMetadata({
                           title: `${title} | Carolinas Dev`,
                           description: `${description}`,
                           keywords: `${keywords.map((keywordObj: any) => keywordObj.keyword).join(', ')}`,
                       });
                   } else {
                       console.log('No metadata found with the title "POC"');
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
  const features = [
    {
      icon: <DollarSign className="h-8 w-8 text-white" />,
      title: "Cost Savings",
      description: "At Carolinas Dev, we offer an onshore/offshore model that ensures you'll work directly with onshore projects management while production is handled by offshore production teams"
    },
    {
      icon: <Users className="h-8 w-8 text-white" />,
      title: "Access to Specialized Talent",
      description: "Carolinas Dev offers access to highly specialized talent may be difficult for startups to find on their own"
    }
  ]

  return (
    <main className="min-h-screen bg-[#EEF4FF]">
      <Navbar />
      
      {loading && (
        <section className="container mx-auto px-4 pt-20 pb-8 text-center mt-12">
          <div className="flex justify-center items-center min-h-[300px]">
            <div className="text-lg">Loading...</div>
          </div>
        </section>
      )}

      {error && (
        <section className="container mx-auto px-4 pt-20 pb-8 text-center mt-12">
          <div className="text-red-500 text-lg">Error: {error}</div>
        </section>
      )}

      {/* Hero Section */}
      {!loading && !error && startupPageData.length > 0 && startupPageData.map((pageData, index) => (
        <section key={index} className="container mx-auto px-4 pt-20 pb-8 text-center mt-12">
          <motion.h1 
            className="mb-4 py-2 text-4xl font-bold tracking-tight sm:text-5xl"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {pageData.ctatitle || "Proof Of Concept"}
          </motion.h1>
          <motion.p 
            className="mx-auto text-lg mb-8 max-w-2xl text-muted-foreground"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            {pageData.ctadescription || pageData.description}
          </motion.p>
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link href="/Get-Started">
              <AnimatedButton size='small'>Get Your Free Estimate Now</AnimatedButton>
            </Link>
          </motion.div>
        </section>
      ))}
      {/* <section className="container mx-auto px-4 pt-20 pb-8 text-center mt-12">
        <motion.h1 
          className="mb-4 text-4xl font-bold tracking-tight sm:text-5xl"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {data.title}
        </motion.h1>
        <motion.p 
          className="mx-auto mb-8 max-w-2xl text-muted-foreground"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
      Validate your ideas with POC development. We help you create a prototype to demonstrate the feasibility of your concept, gain stakeholder confidence, and lay the foundation for successful project execution.
      </motion.p>
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Link href="/Get-Started">
    <AnimatedButton size='small'>Get Your Free Estimate Now</AnimatedButton>
  </Link>
         
        </motion.div>
      </section> */}

      {/* Why Startups Choose Section */}
      {startupPageData.length > 0 && startupPageData.map((pageData, index) => (
        <div key={index}>
          <section className="container mx-auto px-4 py-16">
            <motion.h2 
              className="mb-12 text-center md:text-4xl text-3xl font-bold"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              {pageData.titleone}
            </motion.h2>
            <div className="grid gap-8 md:grid-cols-2">
              {startupsubpagedata.length > 0 && startupsubpagedata.map((feature, i) => (
                <MotionWrapper
                  key={i}
                  custom={i}
                  variants={cardVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="group"
                >
                  <Card className="transition-transform duration-200 group-hover:scale-105">
                    <CardContent className="flex flex-col items-center p-6 text-center md:h-[15rem] h-[17rem]">
                      <motion.div 
                        className="mb-4 rounded-full"
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.5 }}
                      >
                        <div className="">
                          <ImageDisplay2 imageId={feature.image?.id}/>
                        </div>
                      </motion.div>
                      <motion.h3 
                        className="mb-2 text-xl font-semibold"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 + i * 0.3, duration: 0.5 }}
                      >
                        {feature.title}
                      </motion.h3>
                      <motion.p 
                        className="text-muted-foreground"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4 + i * 0.3, duration: 0.5 }}
                      >
                        {feature.description}
                      </motion.p>
                    </CardContent>
                  </Card>
                </MotionWrapper>
              ))}
            </div>
          </section>
          
          <section className="container mx-auto px-4 py-16">
            <motion.h2 
              className="mb-12 text-center md:text-4xl text-3xl font-bold"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              {pageData.titletwo}
            </motion.h2>
            <div className="grid gap-8 md:grid-cols-2">
              <motion.div 
                className="space-y-6"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <p className="text-lg md:text-left text-center">
                  {pageData.description}
                </p>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="md:text-left text-center"
                >
                  <Link href="/Get-Started">
                    <AnimatedButton size='small'>Start Building Your Team</AnimatedButton>
                  </Link>      
                </motion.div>
              </motion.div>
              <motion.div 
                className="space-y-4"
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                {pageData.why && pageData.why.length > 0 && pageData.why.map((item: WhyItem, index: number) => (
                  <motion.div 
                    key={index} 
                    className="flex items-start gap-3"
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <CheckCircle className="mt-1 h-5 w-5 flex-shrink-0 text-[#4318FF]" />
                    <p className="text-muted-foreground">{item.why}</p>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </section>

          <motion.section 
            className="bg-[#4338CA] py-16 text-white"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="container mx-auto px-4 text-center">
              <h2 className="mb-4 text-3xl font-bold">
                {pageData.ctatitle}
              </h2>
              <p className="mx-auto text-lg mb-8 max-w-2xl">
                {pageData.ctadescription}
              </p>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link href="/Get-Started">
                  <AnimatedButton size='small'>Start Your Journey</AnimatedButton>
                </Link>             
              </motion.div>
            </div>
          </motion.section>
        </div>
      ))}
      {/* <section className="container mx-auto px-4 py-16">
        <motion.h2 
          className="mb-12 text-center text-3xl font-bold"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Why Startups choose Carolinas Dev
        </motion.h2>
        <div className="grid gap-8 md:grid-cols-2  ">
          {features.map((feature, i) => (
            <MotionWrapper
              key={i}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="group"
            >
              <Card className="transition-transform duration-200 group-hover:scale-105">
                <CardContent className="flex flex-col items-center p-6 text-center h-[14rem]">
                  <motion.div 
                    className="mb-4 rounded-full bg-[#4318FF] p-4"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.5 }}
                  >
                    {feature.icon}
                  </motion.div>
                  <motion.h3 
                    className="mb-2 text-xl font-semibold"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 + i * 0.3, duration: 0.5 }}
                  >
                    {feature.title}
                  </motion.h3>
                  <motion.p 
                    className="text-muted-foreground"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 + i * 0.3, duration: 0.5 }}
                  >
                    {feature.description}
                  </motion.p>
                </CardContent>
              </Card>
            </MotionWrapper>
          ))}
        </div>
      </section> */}

      {/* Build Your Team Section */}
      {/* <section className="container mx-auto px-4 py-16">
        <motion.h2 
          className="mb-12 text-center text-3xl font-bold"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Build Your team with Experts
        </motion.h2>
        <div className="grid gap-8 md:grid-cols-2">
          <motion.div 
            className="space-y-6"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-lg">
              Outsource your non-core activities to us, so you can stay focused on growing your business. Our dedicated team members seamlessly integrate with your business so you can scale with confidence.
            </p>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >

<Link href="/Get-Started">
    <AnimatedButton size='small'> Start Building Your Team</AnimatedButton>
  </Link>              
            </motion.div>
          </motion.div>
          <motion.div 
            className="space-y-4"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            {[
              "Credentialed: 100% of your staff will have a high school degree at a minimum; 70% of staff will have a master's degree.",
              "Skilled: We require at least 1 years experience. Each candidate is vetted using a series of screening tests with a focus on data review proficiencies.",
              "Dedicated: We have some of the lowest attrition rates in the business. The average tenure of our technicians in 5 years.",
              "Scalable team: Grow your team from 1 to 20 in just 48 hours.",
            ].map((item, index) => (
              <motion.div 
                key={index} 
                className="flex items-start gap-3"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <CheckCircle className="mt-1 h-5 w-5 flex-shrink-0 text-[#4318FF]" />
                <p className="text-muted-foreground">{item}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section> */}

      {/* CTA Section */}
      {/* <motion.section 
        className="bg-[#4338CA] py-16 text-white"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-4 text-3xl font-bold">
            Ready to write Your Success Story?
          </h2>
          <p className="mx-auto mb-8 max-w-2xl">
            Join the ranks of businesses that have transformed with our expert solutions. Let's start your journey to success today.
          </p>
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
             <Link href="/Get-Started">
    <AnimatedButton size='small'>Start Your Journey</AnimatedButton>
  </Link>
             
            
          </motion.div>
        </div>
      </motion.section> */}
        <Footer/>
    </main>
  )
}

