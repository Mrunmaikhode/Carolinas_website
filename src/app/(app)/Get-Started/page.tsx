 "use client"
import React, { useEffect, useState } from "react";
import { updateMetadata } from "../utils/updateMetadata";
import AnimatedButton from "@/components/AnimatedButton";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import Image from "next/image";
import Footer from "@/components/footer-home";
import { Navbar } from "@/components/navbar";
import Link from 'next/link'
type DropdownOption = {
  value: string;
  label: string;
};

interface StyledDropdownProps {
  placeholder: string;
  options: DropdownOption[];
}

const StyledDropdown: React.FC<StyledDropdownProps> = ({
  placeholder,
  options,
}) => (
  <Select>
    <SelectTrigger className="w-full bg-blue-100 text-black rounded-lg border border-gray-300 shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500">
      <SelectValue placeholder={placeholder} />
    </SelectTrigger>
    <SelectContent className="bg-gradient-to-b from-purple-200 to-blue-200 rounded-lg shadow-lg">
      {options.map((option) => (
        <SelectItem
          key={option.value}
          value={option.value}
          className="px-4 py-2 text-black hover:bg-purple-300 hover:text-white rounded-lg transition-all"
        >
          {option.label}
        </SelectItem>
      ))}
    </SelectContent>
  </Select>
);

export default function Page() {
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
                                  const newoneMetadata = metadataDocs.find(item => item.title === "Get Started");
                    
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
    const script = document.createElement("script");
    script.src = "https://asset-tidycal.b-cdn.net/js/embed.js";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return (
    <main className="min-h-screen bg-blue-50">
      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <section className="py-12 px-4 md:px-6 text-center mt-16">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Get Started</h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Kickstart your project with confidence! Get a personalized estimate
          today and turn your vision into reality.
        </p>
      </section>

      {/* TidyCal Embed Section */}
      <section className="max-w-5xl mx-auto px-4 mb-16">
        <div className="tidycal-embed" data-path="carolinasdev/carolinas-dev-1-1">
          <p>Loading booking please wait...</p>
        </div>
      </section>
{/* <iframe
  src="https://tidycal.com/carolinasdev/carolinas-dev-1-1"
  style={{ width: "100%", height: "600px", border: "none" }}
  title="TidyCal Booking"
></iframe> */}

      {/* Case Studies Grid */}
      <section className="max-w-6xl mx-auto px-4 mb-16">
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { id: 1, gif: "/images/marble.gif", description:`Carolinas is a modern digital platform designed to empower
                  businesses, startups, and individuals by showcasing innovative
                  software solutions, engaging clients, and generating leads.`},
            { id: 2, gif: "/images/walkar.gif", description:`Carolinas is a comprehensive digital service hub built to help businesses transform ideas into scalable software. With a focus on seamless UX, smart automation, and cutting-edge technologies, Carolinas delivers tailored solutions that drive growth and efficiency across industries.` },
            { id: 3, gif: "/images/loop.gif", description:`Carolinas is a smart engagement engine designed to convert traffic into loyal customers. From personalized outreach to automated lead funnels, Carolinas helps businesses connect meaningfully with clients and accelerate their digital journey.` },
          ].map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-lg overflow-hidden shadow-lg"
            >
              <div className="relative h-48">
                <Image
                  src={item.gif}
                  alt={`Case study ${item.id}`}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-4">
                <p className="text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <div className="bg-[#EAF6FE] py-16">
        <section className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-normal text-center mb-8">
            Frequently Asked Questions
          </h2>
          <Accordion type="single" collapsible>
            {[
              {
                id: "item-1",
                question: "How do I get started?",
                answer:
                  "Contact us through the form above and we'll get back to you within 24 hours.",
              },
              {
                id: "item-2",
                question: "Is my data safe and secure?",
                answer:
                  "Yes, we follow industry-standard security practices to protect your data.",
              },
              {
                id: "item-3",
                question: "Who do I talk to if I have questions?",
                answer:
                  "Our support team is available 24/7 to answer any questions you may have.",
              },
              {
                id: "item-4",
                question: "Do you have references?",
                answer:
                  "Yes, we have numerous client testimonials and case studies available.",
              },
              {
                id: "item-5",
                question: "I have more questions, what should I do?",
                answer:
                  "Feel free to reach out through our contact form or support channels.",
              },
            ].map((item) => (
              <AccordionItem value={item.id} key={item.id}>
                <AccordionTrigger>{item.question}</AccordionTrigger>
                <AccordionContent>{item.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>
      </div>

      {/* Final CTA */}
      <section className="bg-[#4834d4] py-16 px-4 text-center text-white">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Ready to write Your Success Story?
        </h2>
        <p className="max-w-2xl mx-auto mb-8">
          Join the ranks of businesses that have transformed with our expert
          solutions. Let's start your journey to success today.
        </p>
        <Link href="/About">
        <AnimatedButton
          size="medium"
          textColor="black"
          backgroundColor="white"
          border="20px solid black"
          hoverTextColor="black"
          className="hover:bg-gray-100"
        >
          Start Your Journey
        </AnimatedButton>
        </Link>
      </section>

      <Footer />
    </main>
  );
}
