"use client"
import React, { useEffect, useState } from "react";
import { updateMetadata } from '../utils/updateMetadata';
import Footer from '@/components/footer-home'
import { useRef } from 'react';
import Image from 'next/image'
import { Navbar } from '@/components/navbar';
import AnimatedButton from '@/components/AnimatedButton'
import Link from 'next/link'



const clients=[
  {
    name:'John Doe',
    occupation:'CEO, Tech Solutions Inc.',
    description:"“Carolinas provided exceptional service and delivered beyond our expectations. Their pricing was transparent and the value for money was outstanding.”",
    image:"/images/client.png"
  },
  {
    name:'John',
    occupation:'CEO, Tech Solutions Inc.',
    description:"“Carolinas provided exceptional service and delivered beyond our expectations. Their pricing was transparent and the value for money was outstanding.”",
    image:"/images/client.png"
  },
  {
    name:'John Doe',
    occupation:'CEO, Tech Solutions Inc.',
    description:"“Carolinas provided exceptional service and delivered beyond our expectations. Their pricing was transparent and the value for money was outstanding.”",
    image:"/images/client.png"
  },
  {
    name:'John',
    occupation:'CEO, Tech Solutions Inc.',
    description:"“Carolinas provided exceptional service and delivered beyond our expectations. Their pricing was transparent and the value for money was outstanding.”",
    image:"/images/client.png"
  }
]
// const priceProcess=[
//   {
//     title:"Cost of Production ",
//     description:'The price of raw materials, labor, and overhead costs directly affect the final pricing of a product or service.',
//     image: <svg width="369" height="58" viewBox="0 0 369 58" fill="none" color="gray" xmlns="http://www.w3.org/2000/svg">
//     <path d="M24.5455 0V14.3182C24.5455 15.9456 25.192 17.5065 26.3428 18.6572C27.4935 19.808 29.0544 20.4545 30.6818 20.4545H45V51.1364C45 52.7638 44.3535 54.3246 43.2027 55.4754C42.0519 56.6262 40.4911 57.2727 38.8636 57.2727H6.13636C4.5089 57.2727 2.94809 56.6262 1.7973 55.4754C0.646508 54.3246 0 52.7638 0 51.1364V6.13636C0 4.5089 0.646508 2.94809 1.7973 1.7973C2.94809 0.646508 4.5089 0 6.13636 0H24.5455ZM28.6364 0.239318V14.3182C28.6364 14.8607 28.8519 15.3809 29.2355 15.7645C29.6191 16.1481 30.1393 16.3636 30.6818 16.3636H44.7607C44.4736 15.3642 43.9373 14.4542 43.202 13.7189L31.2811 1.8C30.5461 1.06402 29.636 0.526977 28.6364 0.239318ZM24.5455 38.8636C24.5455 38.3211 24.33 37.8009 23.9464 37.4173C23.5628 37.0337 23.0425 36.8182 22.5 36.8182C21.9575 36.8182 21.4372 37.0337 21.0536 37.4173C20.67 37.8009 20.4545 38.3211 20.4545 38.8636V47.0455C20.4545 47.5879 20.67 48.1082 21.0536 48.4918C21.4372 48.8754 21.9575 49.0909 22.5 49.0909C23.0425 49.0909 23.5628 48.8754 23.9464 48.4918C24.33 48.1082 24.5455 47.5879 24.5455 47.0455V38.8636ZM12.2727 20.4545C11.7302 20.4545 11.21 20.67 10.8264 21.0536C10.4428 21.4372 10.2273 21.9575 10.2273 22.5V47.0455C10.2273 47.5879 10.4428 48.1082 10.8264 48.4918C11.21 48.8754 11.7302 49.0909 12.2727 49.0909C12.8152 49.0909 13.3355 48.8754 13.7191 48.4918C14.1027 48.1082 14.3182 47.5879 14.3182 47.0455V22.5C14.3182 21.9575 14.1027 21.4372 13.7191 21.0536C13.3355 20.67 12.8152 20.4545 12.2727 20.4545ZM34.7727 30.6818C34.7727 30.1393 34.5572 29.6191 34.1736 29.2355C33.79 28.8519 33.2698 28.6364 32.7273 28.6364C32.1848 28.6364 31.6645 28.8519 31.2809 29.2355C30.8973 29.6191 30.6818 30.1393 30.6818 30.6818V47.0455C30.6818 47.5879 30.8973 48.1082 31.2809 48.4918C31.6645 48.8754 32.1848 49.0909 32.7273 49.0909C33.2698 49.0909 33.79 48.8754 34.1736 48.4918C34.5572 48.1082 34.7727 47.5879 34.7727 47.0455V30.6818Z" fill="#1F2937"/>
// </svg>

//   },    
//   {
//     title:"Market Demand",
//     description:'Higher demand allows for premium pricing, while lower demand may require competitive or discounted pricing strategies.',
//     image:<svg width="50" height="60" viewBox="0 0 100 120" xmlns="http://www.w3.org/2000/svg">
   
//     <rect width="50" height="60" fill="#EFF6FF"/>

//     <rect x="10" y="10" width="130" height="150" rx="12" fill="#1F2937"/>
    
//     <rect x="20" y="20" width="50" height="8" rx="4" fill="#EFF6FF"/>
    
//     <rect x="20" y="45" width="9" height="9" rx="4" fill="#EFF6FF"/>
//     <rect x="42" y="45"width="9" height="9" rx="4" fill="#EFF6FF"/>
//     <rect x="64" y="45"width="9" height="9" rx="4" fill="#EFF6FF"/>
    
//     <rect x="20" y="67"width="9" height="9" rx="4" fill="#EFF6FF"/>
//     <rect x="42" y="67"width="9" height="9" rx="4" fill="#EFF6FF"/>
//     <rect x="64" y="67"width="9" height="9" rx="4" fill="#EFF6FF"/>
    
//     <rect x="20" y="89"width="9" height="9" rx="4" fill="#EFF6FF"/>
//     <rect x="42" y="89" width="30" height="9" rx="4" fill="#EFF6FF"/>
// </svg>
//   },
//   {
//     title:"Competitor Pricing",
//     description:' Understanding competitor prices helps in positioning a product effectively, whether through cost leadership or differentiation.',
//     image:<svg width="371" height="58" viewBox="0 0 371 58" fill="none" xmlns="http://www.w3.org/2000/svg">
//     <path d="M46.656 31.3284C48.5287 28.6363 49.6593 25.4985 49.9339 22.2307C50.2084 18.9628 49.6173 15.6803 48.22 12.7136C46.8227 9.74682 44.6686 7.20049 41.9744 5.3309C39.2802 3.46132 36.141 2.33445 32.8728 2.06373C29.6047 1.793 26.3229 2.38798 23.3578 3.78877C20.3926 5.18956 17.8489 7.34673 15.9824 10.0431C14.116 12.7395 12.9929 15.88 12.726 19.1485C12.4591 22.417 13.058 25.6981 14.4622 28.6615" stroke="#2D3748" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
//     <path d="M31.3349 12.661C28.3881 12.661 26.0013 14.453 26.0013 16.6612C26.0013 18.8693 28.3881 20.6614 31.3349 20.6614C34.2817 20.6614 36.6685 22.4535 36.6685 24.6616C36.6685 26.8697 34.2817 28.6618 31.3349 28.6618M31.3349 12.661C33.655 12.661 35.6338 13.773 36.3645 15.3278M31.3349 12.661V9.99414M31.3349 28.6618C29.0148 28.6618 27.036 27.5498 26.3053 25.995M31.3349 28.6618V31.3286M2 33.9954H8.38701C9.17105 33.9954 9.94443 34.1714 10.6458 34.5128L16.0914 37.1476C16.7928 37.4863 17.5662 37.6623 18.3529 37.6623H21.1317C23.8198 37.6623 26.0013 39.7717 26.0013 42.3746C26.0013 42.4812 25.9293 42.5719 25.8253 42.6012L19.0489 44.476C17.833 44.8119 16.5364 44.6944 15.4007 44.1453L9.57908 41.3292M26.0013 40.6625L38.25 36.8996C39.3163 36.5724 40.4587 36.5904 41.5143 36.951C42.5698 37.3116 43.4844 37.9964 44.1276 38.9077C45.1117 40.2678 44.7116 42.2199 43.2769 43.0466L23.2358 54.6125C22.6092 54.9751 21.9152 55.2063 21.1963 55.2921C20.4774 55.3778 19.7486 55.3163 19.0543 55.1112L2 50.0496" stroke="#2D3748" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
// </svg>

    
//   }
// ]

const page = () => {
 const [metadata, setMetadata] = useState([]);
 const [aboutData, setAboutData] = useState({})

  useEffect(() => {
    const fetchAboutData = async () => {
      try {
        const response = await fetch(`/api/pricing`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        })
        if (!response.ok) {
          throw new Error(`Error: ${response.statusText}`)
        }
        const data = await response.json()

        if (data.docs && data.docs.length > 0) {
          const aboutInfo = data.docs[0]
          console.log("Fetched About Info:", aboutInfo)
          setAboutData(aboutInfo)
        } else {
          console.error("No about data available")
        }
      } catch (err) {
        console.error("Error fetching data:", err.message)
      }
    }
    fetchAboutData()
  }, [])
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
                                              const newoneMetadata = metadataDocs.find(item => item.title === "Pricing");
                                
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
  const scrollableRef = useRef(null);

  // Function to handle scrolling right
  const scrollRight = () => {
    if (scrollableRef.current) {
      scrollableRef.current.scrollBy({
        left: 250, // Amount to scroll right (adjustable)
        behavior: 'smooth', // Smooth scroll animation
      });
    }
  };
  const priceProcess2=[
    {
      title:aboutData.PricingProcessOne,
      description:aboutData.PricingProcessDescriptionOne,
      // title:"Free Data Sample",
      // description:'We review a free sample to assess your project scope.',
      image: <svg width="369" height="58" viewBox="0 0 369 58" fill="none" color="gray" xmlns="http://www.w3.org/2000/svg">
      <path d="M24.5455 0V14.3182C24.5455 15.9456 25.192 17.5065 26.3428 18.6572C27.4935 19.808 29.0544 20.4545 30.6818 20.4545H45V51.1364C45 52.7638 44.3535 54.3246 43.2027 55.4754C42.0519 56.6262 40.4911 57.2727 38.8636 57.2727H6.13636C4.5089 57.2727 2.94809 56.6262 1.7973 55.4754C0.646508 54.3246 0 52.7638 0 51.1364V6.13636C0 4.5089 0.646508 2.94809 1.7973 1.7973C2.94809 0.646508 4.5089 0 6.13636 0H24.5455ZM28.6364 0.239318V14.3182C28.6364 14.8607 28.8519 15.3809 29.2355 15.7645C29.6191 16.1481 30.1393 16.3636 30.6818 16.3636H44.7607C44.4736 15.3642 43.9373 14.4542 43.202 13.7189L31.2811 1.8C30.5461 1.06402 29.636 0.526977 28.6364 0.239318ZM24.5455 38.8636C24.5455 38.3211 24.33 37.8009 23.9464 37.4173C23.5628 37.0337 23.0425 36.8182 22.5 36.8182C21.9575 36.8182 21.4372 37.0337 21.0536 37.4173C20.67 37.8009 20.4545 38.3211 20.4545 38.8636V47.0455C20.4545 47.5879 20.67 48.1082 21.0536 48.4918C21.4372 48.8754 21.9575 49.0909 22.5 49.0909C23.0425 49.0909 23.5628 48.8754 23.9464 48.4918C24.33 48.1082 24.5455 47.5879 24.5455 47.0455V38.8636ZM12.2727 20.4545C11.7302 20.4545 11.21 20.67 10.8264 21.0536C10.4428 21.4372 10.2273 21.9575 10.2273 22.5V47.0455C10.2273 47.5879 10.4428 48.1082 10.8264 48.4918C11.21 48.8754 11.7302 49.0909 12.2727 49.0909C12.8152 49.0909 13.3355 48.8754 13.7191 48.4918C14.1027 48.1082 14.3182 47.5879 14.3182 47.0455V22.5C14.3182 21.9575 14.1027 21.4372 13.7191 21.0536C13.3355 20.67 12.8152 20.4545 12.2727 20.4545ZM34.7727 30.6818C34.7727 30.1393 34.5572 29.6191 34.1736 29.2355C33.79 28.8519 33.2698 28.6364 32.7273 28.6364C32.1848 28.6364 31.6645 28.8519 31.2809 29.2355C30.8973 29.6191 30.6818 30.1393 30.6818 30.6818V47.0455C30.6818 47.5879 30.8973 48.1082 31.2809 48.4918C31.6645 48.8754 32.1848 49.0909 32.7273 49.0909C33.2698 49.0909 33.79 48.8754 34.1736 48.4918C34.5572 48.1082 34.7727 47.5879 34.7727 47.0455V30.6818Z" fill="#1F2937"/>
  </svg>
  
    },    
    {
      title:aboutData.PricingProcessTwo,
      description:aboutData.PricingProcessDescriptionTwo,
      // title:"Precise Estimate",
      // description:'We provides detailed and competitive pricing estimate.',
      image:<svg width="50" height="60" viewBox="0 0 100 120" xmlns="http://www.w3.org/2000/svg">
     
      <rect width="50" height="60" fill="#EFF6FF"/>
  
      <rect x="10" y="10" width="130" height="150" rx="12" fill="#1F2937"/>
      
      <rect x="20" y="20" width="50" height="8" rx="4" fill="#EFF6FF"/>
      
      <rect x="20" y="45" width="9" height="9" rx="4" fill="#EFF6FF"/>
      <rect x="42" y="45"width="9" height="9" rx="4" fill="#EFF6FF"/>
      <rect x="64" y="45"width="9" height="9" rx="4" fill="#EFF6FF"/>
      
      <rect x="20" y="67"width="9" height="9" rx="4" fill="#EFF6FF"/>
      <rect x="42" y="67"width="9" height="9" rx="4" fill="#EFF6FF"/>
      <rect x="64" y="67"width="9" height="9" rx="4" fill="#EFF6FF"/>
      
      <rect x="20" y="89"width="9" height="9" rx="4" fill="#EFF6FF"/>
      <rect x="42" y="89" width="30" height="9" rx="4" fill="#EFF6FF"/>
  </svg>
  
    
    },
    {
      title:aboutData.PricingProcessThree,
      description:aboutData.PricingProcessDescriptionThree,
      // title:"Cost-Effective Solution",
      // description:'Flexible pricing options from $5-$25/hour depending.',
      image:<svg width="371" height="58" viewBox="0 0 371 58" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M46.656 31.3284C48.5287 28.6363 49.6593 25.4985 49.9339 22.2307C50.2084 18.9628 49.6173 15.6803 48.22 12.7136C46.8227 9.74682 44.6686 7.20049 41.9744 5.3309C39.2802 3.46132 36.141 2.33445 32.8728 2.06373C29.6047 1.793 26.3229 2.38798 23.3578 3.78877C20.3926 5.18956 17.8489 7.34673 15.9824 10.0431C14.116 12.7395 12.9929 15.88 12.726 19.1485C12.4591 22.417 13.058 25.6981 14.4622 28.6615" stroke="#2D3748" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M31.3349 12.661C28.3881 12.661 26.0013 14.453 26.0013 16.6612C26.0013 18.8693 28.3881 20.6614 31.3349 20.6614C34.2817 20.6614 36.6685 22.4535 36.6685 24.6616C36.6685 26.8697 34.2817 28.6618 31.3349 28.6618M31.3349 12.661C33.655 12.661 35.6338 13.773 36.3645 15.3278M31.3349 12.661V9.99414M31.3349 28.6618C29.0148 28.6618 27.036 27.5498 26.3053 25.995M31.3349 28.6618V31.3286M2 33.9954H8.38701C9.17105 33.9954 9.94443 34.1714 10.6458 34.5128L16.0914 37.1476C16.7928 37.4863 17.5662 37.6623 18.3529 37.6623H21.1317C23.8198 37.6623 26.0013 39.7717 26.0013 42.3746C26.0013 42.4812 25.9293 42.5719 25.8253 42.6012L19.0489 44.476C17.833 44.8119 16.5364 44.6944 15.4007 44.1453L9.57908 41.3292M26.0013 40.6625L38.25 36.8996C39.3163 36.5724 40.4587 36.5904 41.5143 36.951C42.5698 37.3116 43.4844 37.9964 44.1276 38.9077C45.1117 40.2678 44.7116 42.2199 43.2769 43.0466L23.2358 54.6125C22.6092 54.9751 21.9152 55.2063 21.1963 55.2921C20.4774 55.3778 19.7486 55.3163 19.0543 55.1112L2 50.0496" stroke="#2D3748" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>
  
      
    }
  ]
  const projectInclude=[
    {
      title:aboutData.projectIncludeOne,
      description:aboutData.projectIncludeDescriptionOne,
      // title:'Client Support',
      // description:"Onshore Client Support Manager.",
      image: <svg width="48" height="44" viewBox="0 0 48 44" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M45.6 22.128C45.6 8.952 35.376 0 24 0C12.744 0 2.4 8.76 2.4 22.272C0.96 23.088 0 24.624 0 26.4V31.2C0 33.84 2.16 36 4.8 36H7.2V21.36C7.2 12.072 14.712 4.56 24 4.56C33.288 4.56 40.8 12.072 40.8 21.36V38.4H21.6V43.2H40.8C43.44 43.2 45.6 41.04 45.6 38.4V35.472C47.016 34.728 48 33.264 48 31.536V26.016C48 24.336 47.016 22.872 45.6 22.128Z" fill="#4C40E1"/>
      <path d="M16.8004 26.4001C18.1259 26.4001 19.2004 25.3256 19.2004 24.0001C19.2004 22.6746 18.1259 21.6001 16.8004 21.6001C15.4749 21.6001 14.4004 22.6746 14.4004 24.0001C14.4004 25.3256 15.4749 26.4001 16.8004 26.4001Z" fill="#4C40E1"/>
      <path d="M31.2008 26.4001C32.5263 26.4001 33.6008 25.3256 33.6008 24.0001C33.6008 22.6746 32.5263 21.6001 31.2008 21.6001C29.8753 21.6001 28.8008 22.6746 28.8008 24.0001C28.8008 25.3256 29.8753 26.4001 31.2008 26.4001Z" fill="#4C40E1"/>
      <path d="M38.4003 19.2719C37.8281 15.8979 36.0805 12.8351 33.467 10.6257C30.8535 8.41626 27.5426 7.20276 24.1203 7.19995C16.8483 7.19995 9.02432 13.224 9.64832 22.68C12.6084 21.4698 15.2228 19.5455 17.2581 17.0789C19.2934 14.6122 20.6863 11.68 21.3123 8.54395C24.4563 14.856 30.9123 19.2 38.4003 19.2719Z" fill="#4C40E1"/>
      </svg>
      
    },
    {
      title:aboutData.projectIncludeTwo,
      description:aboutData.projectIncludeDescriptionTwo,
      // title:'Project Management',
      // description:"Comprehensive management and team.",
      image: <svg width="46" height="42" viewBox="0 0 46 42" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M2 5.3158L5.3158 8.63159L11.9474 2" stroke="#5146E2" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M2 20.7897L5.3158 24.1055L11.9474 17.4739" stroke="#5146E2" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M2 36.2633L5.3158 39.5791L11.9474 32.9475" stroke="#5146E2" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M19.6836 20.7896H43.9994" stroke="#5146E2" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M19.6836 36.2634H43.9994" stroke="#5146E2" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M19.6836 5.31592H43.9994" stroke="#5146E2" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
      
    }
  
  ]
  return (
    <div className="relative  bg-[#DEF1FF]">
      <Navbar/>
      <div className="relative z-10 bg-[#DEF1FF]">
        <div className="max-w-6xl mx-auto mt-20 p-6">
          <div className="mb-16">
            <h2 className="text-[45px] font-bold text-center mb-2">
              {/* Customized pricing for Every Business */}
              {aboutData.title}
            </h2>
            <p className="text-center font-[FK Grotesk Neue Trial] text-[#838383] text-xl mb-10">
             {aboutData.description}
              {/* Tailored pricing based on your team size, project needs, and
              duration. */}
            </p>
            <div className="flex justify-center">
            <Link href=" " className="" style={{ marginRight: '10px' }}>
        <AnimatedButton>Get You Free Estimate Now</AnimatedButton>
      </Link>
               
            </div>
          </div>
        </div>
      </div>
      <div className='bg-[#DEF1FF]'>
          <p className="text-3xl md:text-4xl font-Arial text-center mb-20">
          Our Pricing Process
          </p>
          <div className='grid grid-cols-1 md:grid-cols-3 md:px-20  gap-20 mb-20'>
             {priceProcess2.map((item,index)=>(
            <div className='w-[100%] md:w-[100%] rounded-2xl p-4  shadow-2xl transition-all duration-500 ease-out hover:shadow-xl hover:-translate-y-2 hover:shadow-x1-white opacity-0.5 hover:animate-fade-in' style={{
              background:
                "linear-gradient(to top left, #473AE0,rgb(181, 179, 239), #E4F0FE, #ECF3FF, #ffffff)",
            }} key={index}>
             <div className='text-gray-800  mb-4 '>{item.image}</div>
             <p className='text-gray-800 md:text-lg text-lg mb-2'>{item.title}</p>
             <p className='md:text-base text-base font-[FK Grotesk Neue Trial] text-[#838383]  mb-6'>{item. description}</p>
            </div>
              ))}
          </div>
        </div>
      {/* <div className='bg-[#DEF1FF]'>
          <p className="text-3xl font-Arial text-center mb-20">
          What Impacts pricing?
          </p>
          <div  className='grid grid-cols-1 md:grid-cols-3 px-20 gap-20 mb-20'>
           {priceProcess.map((item,index)=>(
            <div style={{
              background:
                "linear-gradient(to top left, #473AE0,rgb(181, 179, 239), #E4F0FE, #ECF3FF, #ffffff)",
            }}
            //  className='rounded-2xl p-4 w-50 shadow-2xl transition-all duration-500 ease-out hover:shadow-xl hover:-translate-y-2 hover:shadow-x1-white opacity-0.5 hover:animate-fade-in  bg-gradient-to-br from-black via-black via-blue-900 to-purple-800'
             className='rounded-2xl p-4 w-50 shadow-2xl transition-all duration-500 ease-out hover:shadow-xl hover:-translate-y-2 hover:shadow-x1-white opacity-0.5 hover:animate-fade-in  '
                  key={index}>
              <div className='mb-4'>{item.image}</div>
               <p className='text-gray-800 mb-2'>{item.title}</p>
               <p className='font-[FK Grotesk Neue Trial] text-[#838383] text-sm mb-6'>{item.description}</p>
             </div>
              ))}
          </div>
      </div> */}
      <div className='relative bg-[#DEF1FF]'>
          <p className="text-3xl md:text-4xl font-Arial text-center mb-20">

              What’s Included in Every Project?
          </p>
            <div className='grid  -cols-1 md:grid-cols-2 gap-12 px-20 mb-20'>
              {projectInclude.map((item,index)=>(
                <div className='border-2 border-[#5348E2] p-4 rounded-lg transition-all duration-500 ease-out hover:shadow-xl hover:-translate-y-2 hover:shadow-x1-white opacity-0.5 hover:animate-fade-in' key={index}  style={{
                  background:
                    "linear-gradient(to top left, #473AE0,rgb(181, 179, 239), #E4F0FE, #ECF3FF, #ffffff)",
                }}> 
                <div className='mb-2'>{item.image}</div>
                <p className='font-bold font-[FK Grotesk Neue Trial] text-[#000000] text-lg sm:text-lg mb-2'>{item.title}</p>
                <p className='font-[FK Grotesk Neue Trial] text-base text-[#838383] mb-2'>{item.description}</p>
              </div>
              ))}
            </div>
      </div>
     
      <section className=" pb-16 bg-[#DEF1FF]">
          <div className="flex md:px-0 px-2 items-center justify-center">
            <div className="flex flex-col gap-2 items-center">
              <h2 className="text-3xl md:text-4xl font-Arial text-center mb-2">
                {aboutData.ctatitle}
              {/* Ready to Get Started? */}
              </h2>
              <p className="text-[#848484] text-center text-xl font-[FK Grotesk Neue Trial] mb-4">
              {aboutData.ctadescription}
                {/* Let’s discuss your project needs and create a tailored solution for you. */}
              </p>
              <div className="flex justify-center">
              <Link href="/Global-Team " className="" style={{ marginRight: '10px' }}>
        <AnimatedButton>Start Building Your Team</AnimatedButton>
      </Link>
            
              </div>
            </div>
          </div>
        </section>
        <div className="bg-[#4834d4] flex flex-col items-center justify-center text-center pt-16 pb-10 px-4">
          <h1 className="text-white text-4xl font-bold mb-4">
          {aboutData.ctatitletwo}
            {/* Ready to write Your Success Story? */}
          </h1>
          <p className="text-white text-lg mb-8">
          {aboutData.ctadescriptiontwo}
            {/* Join the ranks of businesses that have transformed with our expert
            solutions. Let's start your journey to success today. */}
          </p>
          <Link href="/CaseStudy" className="" style={{ marginRight: '10px' }}>
        <AnimatedButton>Start Your Journey</AnimatedButton>
      </Link>
         
        </div>
      <Footer />
    </div>
  );
}
export default page