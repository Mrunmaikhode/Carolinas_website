"use client"
import React, { useEffect, useState } from "react";
import { updateMetadata } from '../../../utils/updateMetadata';
import Footer from "@/components/footer-home";
import { Navbar } from "@/components/navbar";
import AnimatedButton from "@/components/AnimatedButton";
import { motion } from "framer-motion";
import Link from "next/link";

const WebDevelopment = () => {
  const [metadata, setMetadata] = useState([]);
  //get Solution page data
    const [solutionPageData, setSolutionPageData] = useState([]);
     const [data, setData] = useState([]);
          const [loading, setLoading] = useState(true);
          const [error, setError] = useState(null);
        
          useEffect(() => {
            const fetchData = async () => {
              try {
                const response = await fetch("http://localhost:3000/api/smallbusinessessubpages");
                if (!response.ok) {
                  throw new Error("Network response was not ok");
                }
                const result = await response.json();
                setData(result.docs);
              } catch (error) {
                setError(error.message);
              } finally {
                setLoading(false);
              }
            };
        
            fetchData();
          }, []);
                    useEffect(() => {
                     const fetchMetadata = async () => {
                         try {
                             // Fetch metadata from the API
                             const response = await fetch(`http://localhost:3000/api/smallbusinessessubpages?pagination=false`, {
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
                             console.log('Fetched solution page data:', data);
                   
                             // Extract the `docs` array from the response
                             const metadataDocs = data?.docs;
                   
                             if (metadataDocs && Array.isArray(metadataDocs)) {
                                 // Find the metadata with title "newone"
                                 const newonePageData = metadataDocs.find(item => item.titleone === "Ecommerce-Solutions");
                   
                                 if (newonePageData) {
                                     // Set description, keywords, and title
                                     console.log('Found matching data:', newonePageData);
              
                                     setSolutionPageData([newonePageData]); // Update the state if required
                                 } else {
                                     console.log('No page data found with the title');
                                 }
                             } else {
                                 console.log('No page data found');
                             }
                         } catch (error) {
                             console.error('Error fetching page data:', error);
                         }
                     };
                                        
                   fetchMetadata();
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
                  const newoneMetadata = metadataDocs.find(item => item.title === "E-Commerce Solution");
    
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
  const solutions = [
    {
      id: 1,
      image: "/images/one.png",
      heading: "SERVICE INTEGRATION",
      subtext: "We implement, test, and automate your project's integration with any CRM, payment systems, and widgets.",
    },
    {
      id: 2,
      image: "/images/two.png",
      heading: "COMPLEX FORMS",
      subtext: "We design and implement engaging and easy-to-use interactive elements to capture customer interest, such as calculators, conversion forms, and quizzes.",
    },
    {
      id: 3,
      image: "/images/three.png",
      heading: "MULTILANGUAGE",
      subtext: "We develop a multilingual version of your website, ensuring a steady flow of new clients from various regions.",
    },
    {
      id: 4,
      image: "/images/four.png",
      heading: "CUSTOMER SOLUTIONS",
      subtext: "We thoroughly analyze your niche to offer the best solution for your business, helping you stand out from competitors.",
    },
  ];

  return (
    <main className="min-h-screen bg-[#EEF3FF]">
      <Navbar />
      <motion.section
        className="text-center pt-32 pb-8 bg-[#EEF3FF]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        {/* Main Heading */}
        <motion.h1
          className="text-4xl md:text-5xl py-2 font-bold font-Arial tracking-tight leading-tight mb-4"
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1 }}
        >
          {solutionPageData.map((data, index)=>(<div key={index}>{data.title}</div>))}
          {/* E-Commerce Solution */}
        </motion.h1>
        <motion.p
          className="mx-auto text-lg mb-8 max-w-2xl text-muted-foreground"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          {solutionPageData.map((data, index)=>(<div key={index}>{data.description}</div>))}
                   {/* Empower your business with seamless online stores. Drive sales, enhance customer experiences, and scale effortlessly in the digital marketplace. */}

        </motion.p>
        <Link href="/Get-Started">
  <AnimatedButton size="medium" className="mb-20">
    Get Your Free Estimate Now
  </AnimatedButton>
</Link>
        {/* Development at Carolinas Dev Section */}
        <br />
         {solutionPageData.map((data, index)=>(
                                          <div key={index}> 
                                          <motion.h2
                                          className="text-3xl md:text-4xl lg:text-4xl font-bold font-Arial tracking-tight leading-tight mb-4"
                                          initial={{ scale: 0.8, opacity: 0 }}
                                          animate={{ scale: 1, opacity: 1 }}
                                          transition={{ duration: 1 }}
                                        >
                                          {data.titleone}
                                        </motion.h2>
                                        
                                        <motion.div
                                          className="flex flex-col lg:flex-row items-center justify-center gap-12 px-6 lg:px-42"
                                          initial={{ opacity: 0, y: 50 }}
                                          animate={{ opacity: 1, y: 0 }}
                                          transition={{ duration: 1 }}
                                        >
                                          <img
                                            src="/images/development.png"
                                            alt="Development Illustration"
                                            className="max-w-sm lg:max-w-md"
                                          />
                                          <div className="md:text-left text-center max-w-lg">
                                            <p className="text-lg text-gray-700 mb-8">
                                             {data.descriptionone}</p>
                                            <p className="text-lg text-gray-700">
                                            {data.descriptiontwo}</p>
                                          </div>
                                        </motion.div>
                                        
                                        <motion.h2
                                          className="text-3xl md:text-4xl font-bold px-2 font-Arial tracking-tight pt-14 pb-8 leading-tight mb-4"
                                          initial={{ opacity: 0 }}
                                          animate={{ opacity: 1 }}
                                          transition={{ duration: 1 }}
                                        >
                                          {data.titletwo}
                                        </motion.h2>
                                        
                                        <motion.div
                                          className="grid grid-cols-1 md:grid-cols-2 gap-8 px-6 lg:px-24"
                                          initial="hidden"
                                          animate="visible"
                                          variants={{
                                            hidden: { opacity: 0, scale: 0.8 },
                                            visible: { opacity: 1, scale: 1 },
                                          }}
                                          transition={{ duration: 1 }}
                                        >
                                          {data.SmallBusinessesSubpages.map((solution, index) => (
                                            <motion.div
                                              key={solution.id}
                                              className="flex bg-white rounded-lg shadow-lg p-6 items-center"
                                              whileHover={{ scale: 1.05 }}
                                            >
                                              <div className="w-1/4 md:block hidden">
                                                {/* <img
                                                  src={`/images/${index == '0' && "one" || index == '1' && "two" || index == '2' && "three" || index == '3' && "four"}.png` }
                                                  alt={`Solution ${solution.id}`}
                                                  className="w-full h-auto object-cover rounded-lg"
                                                /> */}
                                                                <div className="bg-[#4338CA] w-[100%] h-[18vh] rounded-2xl text-white md:flex  hidden justify-center items-center font-bold text-8xl">{index+1}</div>

                                              </div>
                                              <div className="md:w-3/4 w-full md:pl-6 md:text-left text-center">
                                                <h3 className="text-xl font-semibold mb-2">{solution.title}</h3>
                                                <p className="text-gray-600">{solution.description}</p>
                                              </div>
                                            </motion.div>
                                          ))}
                                        </motion.div>
                                        
                                        </div>))}
        {/* <motion.h2
          className="text-3xl md:text-4xl lg:text-4xl font-bold font-Arial tracking-tight leading-tight mb-8"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1 }}
        >
          Development at Carolinas Dev
        </motion.h2>
        <motion.div
          className="flex flex-col lg:flex-row items-center justify-center gap-12 px-6 lg:px-42"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <img
            src="/images/development.png"
            alt="Development Illustration"
            className="max-w-sm lg:max-w-md"
          />
          <div className="md:text-left text-center max-w-lg">
           
            <p className="text-lg text-gray-700">
            Empower your business with tailored e-commerce platforms that drive growth and streamline operations. From user-friendly online stores to advanced features like secure payment gateways and inventory management, we design solutions that deliver seamless shopping experiences. Our custom-built platforms prioritize performance, scalability, and conversion optimization, helping you reach more customers and achieve lasting success in the digital marketplace.               </p>
          </div>
        </motion.div> */}

        {/* Solutions Section */}
        {/* <motion.h2
          className="text-3xl md:text-4xl font-bold px-2 font-Arial tracking-tight leading-tight mb-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          Solution for Every Challenge
        </motion.h2>
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-8 px-6 lg:px-24"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0, scale: 0.8 },
            visible: { opacity: 1, scale: 1 },
          }}
          transition={{ duration: 1 }}
        >
          {solutions.map((solution) => (
            <motion.div
              key={solution.id}
              className="flex bg-white rounded-lg shadow-lg p-6 items-center"
              whileHover={{ scale: 1.05 }}
            >
              <div className="w-1/4 md:block hidden">
                <img
                  src={solution.image}
                  alt={`Solution ${solution.id}`}
                  className="w-full h-auto object-cover rounded-lg"
                />
              </div>
              <div className="md:w-3/4 w-full pl-6 md:text-left text-center">
                <h3 className="text-xl font-semibold mb-2">{solution.heading}</h3>
                <p className="text-gray-600">{solution.subtext}</p>
              </div>
            </motion.div>
          ))}
        </motion.div> */}
      </motion.section>
      {solutionPageData.map((data, index)=>(<> <section className="bg-[#4338CA] py-20">
      <div className="max-w-3xl mx-auto px-4 text-center text-white">
        <h2 className="text-3xl font-bold mb-6">{data.ctatitle}</h2>
        <p className="mb-8 text-lg">
        {data.ctadescription}
        </p>
        <Link href="/Get-Started" className='' style={{ marginRight: '10px' }}>
                    <AnimatedButton >Start Your Journey</AnimatedButton>
                </Link>
      </div>
    </section></>))}
      {/* <section className="bg-[#4338CA] py-20">
      <div className="max-w-3xl mx-auto px-4 text-center text-white">
        <h2 className="text-3xl font-bold mb-6">Ready to write Your Success Story?</h2>
        <p className="mb-8 text-lg">
        Join the ranks of businesses that have transformed with our expert solutions. Let’s start your journey to success today.        </p>
        <Link href=" /Get-Started" className='' style={{ marginRight: '10px' }}>
                    <AnimatedButton >Start Your Journey</AnimatedButton>
                </Link>
      </div>
    </section> */}
      <Footer />
    </main>
  );
};

export default WebDevelopment;
