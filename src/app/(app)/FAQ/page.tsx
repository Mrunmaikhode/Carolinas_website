"use client"
import React, { useEffect, useState } from "react";
import { updateMetadata } from '../utils/updateMetadata'; // Adjust the import path as needed
import { ChevronDown } from 'lucide-react';
import { Navbar } from '@/components/navbar'
import Footer from '@/components/footer-home'
import Link from 'next/link'

const AllComponents = () => {
  const [metadata, setMetadata] = useState([]);
  const [faqData, setFaqData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchFAQData = async () => {
      try {
        const response = await fetch("http://localhost:3000/api/faq");
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const data = await response.json();
        if (data.docs && data.docs.length > 0) {
          setFaqData(data.docs[0]); // Extracting the first document
        } else {
          setFaqData(null);
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchFAQData();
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
                                const newoneMetadata = metadataDocs.find(item => item.title === "FAQ");
                  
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
  // const faqs = [
  //   {
  //     category: "Getting Started",
  //     question: "How do I get started?",
  //     icon: "/images/gettingStarted.svg",
  //     answer:"Browse through our features or services to familiarize yourself with what we offer."
  //   },
  //   {
  //     category: "Pricing",
  //     question: "What are your pricing plans?",
  //     icon: "/images/pricing.svg",
  //     answer:"We offer flexible pricing plans based on your requirements. Please contact us for a customized quote."
  //   },
  //   {
  //     category: "Security",
  //     question: "Is my data safe and secure?",
  //     icon: "/images/security.svg",
  //     answer:"Yes, we prioritize your data security. We use industry-standard encryption and security protocols to protect your information."
  //   },
  //   {
  //     category: "General",
  //     question: "What is your turnaround time?",
  //     icon: "/images/general.svg",
  //     answer:"Our turnaround time depends on the scope of your project. However, we strive to deliver projects within the committed deadlines."
  //   },
  //   {
  //     category: "References",
  //     question: "Do you have references?",
  //     icon: "/images/references.svg",
  //     answer:"Yes! We have worked with several clients and would be happy to provide references upon request."
  //   },
  //   {
  //     category: "More Questions",
  //     question: "I have more questions, what should I do?",
  //     icon: "/images/questions.svg",
  //     answer:"No worries! Just go ahead and ask all the questions you have for the FAQ section, one by one, and I’ll assist you with each of them. You can ask as many as you like!"
  //   },
  //   {
  //     category: "Talk",
  //     question: "Who do I talk to if I have questions?",
  //     icon: "/images/talk.svg",
  //     answer:" If you have any questions, feel free to contact our support team at [email/contact information]."
  //   },
  //   {
  //     category: "Trust",
  //     question: "Can I trust Carolinas to treat me fairly?",
  //     icon: "/images/trust.svg",
  //     answer:"Absolutely! At Carolinas, we are committed to providing fair, transparent, and ethical services to all our customers. We prioritize your satisfaction and ensure that every interaction is handled with care and respect. If you have any concerns, our customer service team is always available to assist you."
  //   },
  // ];

  const faqs = faqData?.faq ? faqData.faq.map((data) => ({
    category: data.category,  // Use category from API response
    question: data.question,  // Use question from API response
    icon: data.icon,          // Use icon from API response
    answer: data.answer       // Use answer from API response
  })):[];
  
  // const features = [
  //   {
  //     title: "Custom AI-driven solutions",
  //     description: "Tailored processing solutions to address your unique challenges.",
  //     icon: "/images/ai.svg",
  //   },
  //   {
  //     title: "Onshore + Offshore Efficiency",
  //     description: "Local project management combined with cost-effective global production.",
  //     icon: "/images/onshore.svg",
  //   },
  //   {
  //     title: "US-based support",
  //     description: "Dedicated local support for seamless communication.",
  //     icon: "/images/support.svg",
  //   },
  //   {
  //     title: "High-Quality work",
  //     description: "Consistently delivering excellence in every project.",
  //     icon: "/images/qualityWork.svg",
  //   },
  // ];

  const features = faqData?.faqfeatures ? faqData.faqfeatures.map((data) => ({
      title: data.title,
      description:data.description,
      icon: data.icon,
    })):[];
  return (

    
    <div className="relative">
     
      <Navbar/>
      
      <div className="relative z-10">
        {/* FAQ Section */}
        <div className="max-w-6xl mx-auto mt-20 p-6">
          <div className="mb-16">
            <h2 className="md:text-5xl text-4xl   font-bold text-center mb-4">
              {faqData.title}
              {/* Frequently Asked Questions */}
            </h2>
            <p className="text-center md:text-xl text-lg font-[FK Grotesk Neue Trial] text-[#838383] text-xl">
              {faqData.description}
              {/* Answer to your most common queries. */}
            </p>
          </div>
          
          {faqs.map((faq, index) => (
            <div key={index} className="mb-6">
              <div className="flex items-center gap-2 mb-2">
                <img src={faq.icon} alt={`icon-${index}`} className="w-6 h-6" />
                <h2 className="text-xl ml-1 font-bold">{faq.category}</h2>
              </div>
              <details className="group border-2 border-[#D0D0D0] rounded-lg">
                <summary className="flex justify-between items-center w-full p-4 cursor-pointer list-none bg-[#E9F6FF] rounded-lg">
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
                  {faq.answer}
                </div>
              </details>
            </div>
          ))}
        </div>

        {/* Still Questions Section */}
        <section className="mt-16 pb-16">
          <div className="flex items-center justify-center">
            <div className="flex flex-col gap-2 items-center">
              <h2 className="text-3xl font-Arial text-center mb-2">
                Still Have Questions?
              </h2>
              <p className="text-[#848484] text-center text-2xl font-[FK Grotesk Neue Trial]">
                We're here to help. Reach out to us for personalized assistance.
              </p>
              <div className="flex justify-center">
                <button className="bg-[#18164C] text-[#FECBC4] px-10 py-3 rounded-3xl">
                  Contact us
                </button>
              </div>
              <p className="font-[FK Grotesk Neue Trial] text-lg font-normal text-[#848484]">
                Or Call us directly:{" "}
                <span className="text-[#18164C]">1 (234) 567-890</span>
              </p>
            </div>
          </div>
        </section>

        {/* Success Story Section */}
        <div className="bg-[#473AE0] flex flex-col items-center justify-center text-center pt-16 pb-10 px-4">
          <h1 className="text-white text-4xl font-bold mb-4">
            {faqData.ctatitle}
            {/* Ready to write Your Success Story? */}
          </h1>
          <p className="text-white text-lg mb-8">
            {faqData.ctadescription}
            {/* Join the ranks of businesses that have transformed with our expert
            solutions. Let's start your journey to success today. */}
          </p>
          <Link href="/Get-Started">
          <button  className="bg-white text-blue-600 font-semibold py-2 px-6 rounded-full hover:bg-gray-100 transition duration-300">
            Start Your Journey
            
          </button>
          </Link>
        </div>

        {/* Why Different Section */}
        <section className="max-w-6xl mx-auto p-6">
          <h2 className="text-4xl font-Arial text-center mb-12">
            Why Carolinas is Different?
          </h2>
          <p className="text-xl font-Arial text-center mb-12 text-gray-500">Carolinas Dev stands out as a dynamic platform built to empower startups, small businesses, and global teams with end-to-end digital solutions. Unlike traditional agencies, it blends local insight with global expertise — offering tailored strategies, design, development, and team-building services under one roof. Focused on agility and scalability, Carolinas Dev helps young businesses move fast, stay lean, and grow sustainably without sacrificing quality. Its transparent processes, startup-friendly approach, and ability to connect clients with skilled global talent make it more than just a service provider — it’s a long-term growth partner committed to transforming ideas into impactful digital realitie</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto ">
            {features.map((feature, index) => (
              <div
                key={index}
                className="relative p-6 rounded-3xl shadow-lg border-2 border-[#18164C] transition-all duration-500 ease-out hover:shadow-xl hover:-translate-y-2 hover:shadow-x1-white opacity-0.5 hover:animate-fade-in"
                style={{
                  background:
                    "linear-gradient(to top left, #473AE0, #7E7AEB, #E4F0FE, #ECF3FF, #E9F6FF)",
                }}
              >
                <div className="flex flex-col gap-3">
                  <img
                    src={feature.icon}
                    alt={`feature-icon-${index}`}
                    className="w-10"
                  />
                  <h3 className="text-2xl font-semibold text-gray-900">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 font-medium">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
      <Footer/>
    </div>
  );
};

export default AllComponents;

