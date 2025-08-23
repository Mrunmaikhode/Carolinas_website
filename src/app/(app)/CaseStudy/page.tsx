"use client"
import React, { useEffect, useState } from "react";
import { updateMetadata } from '../utils/updateMetadata'; // Adjust the import path as needed
import Footer from '@/components/footer-home'
import { Navbar } from '@/components/navbar'
import AnimatedButton from '@/components/AnimatedButton';
import AnimatedHero from '@/components/animated-hero';
import { useRouter } from 'next/navigation';

import Image from 'next/image'
import Link from 'next/link'

export default function Home() {
   const [expandedBlogId, setExpandedBlogId] = useState(null); // Tracks which blog is expanded
    const [metadata, setMetadata] = useState([]);
    const [blogData, setBlogData] = useState([]);
    const router = useRouter(); // Initialize the router
  const [loading, setLoading] = useState(true);
  const [loadArticle, setLoadArticle] = useState(false);
    useEffect(() => {
      const fetchBlogData = async () => {
        try {
          const response = await fetch(`http://localhost:3000/api/addblog?pagination=false`, {
            method: 'GET',
            headers: {
              'Content-Type': 'application/json',
            },
          });
          if (!response.ok) {
            throw new Error(`Error: ${response.statusText}`);
          }
          const result = await response.json();
          console.log("Fetched Data blog:", result);
          setLoading(false)
          setBlogData(result.docs);
        } catch (err) {
          console.error("Error fetching data:", err.message);
        }
      };
  
      fetchBlogData();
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
                            const newoneMetadata = metadataDocs.find(item => item.title === "CaseStudy");
              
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
              const handleReadMore = (id) => {
                router.push(`/Blog/${id}`); // Navigate to the blog post page
              };


const displayedBlogs = loadArticle ? blogData : blogData?.slice(0, 3);
  return (

   
    <main className="min-h-screen">
      <Navbar />
      <AnimatedHero />
     
    {/* Featured Blog Post */}
    <section className="py-16 bg-[#6366F1] px-4">
      <div className="max-w-6xl mx-auto">
        {/* Center the title */}
        <h2 className="md:text-4xl text-3xl font-bold text-white mb-8 text-center">Featured Blog Post</h2>
        <div className="bg-white rounded-xl p-6 shadow-lg">
          <div className="flex flex-col md:flex-row gap-6 items-center">
            <div className="w-full md:w-1/3">
              <Image
                src="/images/Pencil.gif"
                alt="Featured post illustration"
            width={300}
            height={400}
            className="rounded-lg w-full h-[300px] md:h-[400px]"
          />
        </div>
        <div className="w-full md:w-2/3">
          <span className="text-red-500 font-medium">1 min read</span>
          <h3 className="text-2xl font-bold mt-2">Top 10 Tips for startup success in 2023</h3>
          <p className="text-gray-600  pb-12 mt-2">
            Discover how successful startups are adapting and thriving in the current market...
            
          </p>
          {/* <AnimatedButton size='small'>Read More</AnimatedButton> */}
        </div>
      </div>
    </div>
  </div>
</section>


      {/* Latest Articles */}
      <section className="py-16 bg-[#6366F1] px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="md:text-4xl text-3xl text-white font-bold mb-12 text-center">Latest Articles</h2>
           {loading ? (
                        <div className="flex items-center justify-center" >
              <Image className="" src={"/Rolling2.gif"} alt="Rolling Animation" width={100} height={100} />
              </div>
            ) :  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* blog start  */}
              { displayedBlogs && displayedBlogs.map((data, index) => (<div key={index} className="bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
            <Image
              src={`/blog/${data.filename}`}
              alt="The importance of branding"
              width={400}
              height={250}
              className="w-full h-48 object-cover border-b-2 border-[#ffff8]"
            />
            <div className="p-6">
              {/* <button className="bg-[#fecbc4] mt-2 text-[#18164c] px-3 py-1 mb-2 rounded-lg inline-block ">Branding</button> */}
              {/* <span className="text-[#18164c] text-sm pl-4">3 min read</span> */}
              {/* <h3 className="font-bold text-xl mt-2">The importance of branding for startups</h3> */}
              <h3 className="font-bold text-xl h-[4rem] overflow-hidden mt-2">{data.title}</h3>
              <p className="text-gray-600 mt-2 mb-8 h-[3.2rem] overflow-hidden">{data.description}</p>
              {/* <p className="text-gray-600 mt-2 mb-8">Learn why brand identity matters...</p> */}
              <div className='' onClick={() => handleReadMore(data.id)}>
              <AnimatedButton size='small'>Read More</AnimatedButton>
              </div>
            </div>
          </div>))}
              {/* blog end */}
              </div>}
          {/* <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <Image
                src="/images/An Animation-Internship-Concept Title.gif"
                alt="The importance of branding"
                width={400}
                height={250}
                className="w-full h-48 object-cover border-b-2 border-[#ffff8]"
              />
              <div className="p-6">
                <button className="bg-[#fecbc4] mt-2 text-[#18164c] px-3 py-1 mb-2 rounded-lg inline-block ">Branding</button>
                <span className="text-[#18164c] text-sm pl-4">3 min read</span>
                <h3 className="font-bold text-xl mt-2">The importance of branding for startups</h3>
                <p className="text-gray-600 mt-2 mb-8">Learn why brand identity matters...</p>
                <div className=''>
                <AnimatedButton size='small'>Read More</AnimatedButton>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <Image
                src="/images/WFH be like.gif"
                alt="Mastering social media marketing"
                width={400}
                height={250}
                className="w-full h-48 object-cover border-b-2 border-[#ffff8]"
              />
              <div className="p-6">
                <button className="bg-[#fecbc4] mt-2 text-[#18164c] px-3 py-1 mb-2 rounded-lg inline-block ">Marketing</button>
                <span className="text-[#18164c] text-sm pl-4">5 min read</span>
                <h3 className="font-bold text-xl mt-2">Mastering social media marketing</h3>
                <p className="text-gray-600 mt-2 mb-8">Strategies that drive engagement...</p>
                <AnimatedButton size='small'>Read More</AnimatedButton>
              </div>
            </div>

            <div className="bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <Image
                src="/images/Skateboarding animation.gif"
                alt="Funding options"
                width={400}
                height={250}
                className="w-full h-48 object-cover border-b-2 border-[#ffff8]"
              />
              <div className="p-6">
                <button className="bg-[#fecbc4] mt-2 text-[#18164c] px-3 py-1 mb-2 rounded-lg inline-block ">NFT</button>
                <span className="text-[#18164c] text-sm pl-4">4 min read</span>
                <h3 className="font-bold text-xl mt-2">Funding options for Early-stage startups</h3>
                <p className="text-gray-600 mt-2 mb-8">Explore various funding sources...</p>
                <AnimatedButton size='small'>Read More</AnimatedButton>
              </div>
            </div>
          </div> */}
          <div className="text-center mt-12">
          <AnimatedButton onClick={()=>{setLoadArticle((prev) => !prev)}} size='medium' backgroundColor='#ffffff' textColor='#18164C'> {loadArticle ? "Show Less Articles" : "View All Articles"}</AnimatedButton>
          </div>
        </div>
      </section>

    {/* Newsletter Section */}
{/* <div className="min-h-screen bg-[#f0f7ff] flex items-center justify-center p-4">
  <div className="max-w-6xl w-full bg-white rounded-3xl shadow-xl overflow-hidden">
    <div className="grid md:grid-cols-2 items-center">
      <div className="bg-[#fecbc4] p-12 flex items-center justify-center">
        <div className="relative w-full h-[300px] md:h-[400px]">
          <Image
            src="/images/Chill out man!.gif"
            alt="Relaxed person at desk"
            fill
            style={{ objectFit: 'cover' }}  
            priority
          />
        </div>
      </div>
      <div className="p-12">
        <div className="space-y-6">
          <h1 className="text-4xl font-bold text-gray-900">
            Never Miss an Update!
          </h1>
          <p className="text-lg text-gray-600">
            Get the latest insights delivered straight to your inbox
          </p>

          <form className="space-y-4">
            <div>
              <input
                type="text"
                placeholder="Your Name"
                className="w-full px-4 py-3 rounded-2xl border-2 border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-150"
              />
            </div>
            <div>
              <input
                type="email"
                placeholder="Your email address"
                className="w-full px-4 py-3 rounded-2xl border-2 border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-150"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-[#1e1b4b] text-white py-3 px-6 rounded-2xl hover:bg-[#2d2a5d] transition duration-300 flex items-center justify-center space-x-2"
            >
              <span>Subscribe</span>
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M14 5l7 7m0 0l-7 7m7-7H3"
                />
              </svg>
            </button>
          </form>
        </div>
      </div>
    </div>
  </div>
</div> */}


      {/* CTA Section */}
      <section className="bg-[#4834d4] text-white py-16 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to write Your Success Story?</h2>
          <p className="mb-8">
            Join the ranks of businesses that have transformed with our expert solutions. Let's start your journey to success today.
          </p>
          <Link href="/Get-Started" className="">
          <AnimatedButton    backgroundColor="#ffffff" textColor="#18164c"  size='medium'>Start Your Journey</AnimatedButton>
          </Link>
        </div>
      </section>
      <Footer/>
    </main>
  )
}
