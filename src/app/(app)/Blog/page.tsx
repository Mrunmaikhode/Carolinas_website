
"use client";

import React, { useEffect, useState } from "react";
import { updateMetadata } from '../utils/updateMetadata'; // Adjust the import path as needed
import { Card, CardContent } from '@/components/ui/Card';
import { ArrowRight } from 'lucide-react';

import AnimatedButton from '@/components/AnimatedButton';
import Footer from '@/components/footer-home';
import { Navbar } from '@/components/navbar';
import { useRouter } from 'next/navigation'; // Import the useRouter hook
import Image from 'next/image';
import Spinner from "@/components/Spinner";

export default function BlogPage() {
  const [expandedBlogId, setExpandedBlogId] = useState(null); // Tracks which blog is expanded
  const [metadata, setMetadata] = useState([]);
  const [blogData, setBlogData] = useState([]);
  const router = useRouter(); // Initialize the router

  const [loading, setLoading] = useState(true);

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

        const metadataDocs = data?.docs;

        if (metadataDocs && Array.isArray(metadataDocs)) {
          const newoneMetadata = metadataDocs.find(item => item.title === "Blog");

          if (newoneMetadata) {
            const { title, description, keywords } = newoneMetadata;

            setMetadata([newoneMetadata]);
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

  const toggleDescription = (id) => {
    setExpandedBlogId((prevId) => (prevId === id ? null : id));
  };

  const handleReadMore = (id) => {
    router.push(`/Blog/${id}`); // Navigate to the blog post page
  };

  return (
    <main>
      <Navbar />
      <div className="min-h-screen bg-[#1B1464] text-[#1B1464]">
        <div className="container mx-auto px-4 py-12">
          <div className="mb-16 text-center mt-12">
            <h1 className="text-4xl font-bold mb-4 text-white">Latest Insights</h1>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">
              Discover the latest trends and strategies in technology, business growth, and team building
            </p>
          </div>

          {/* Featured Posts Grid */}
          
            {loading ? (
              <div className="flex items-center justify-center" >
    <Image className="" src={"/Rolling.gif"} alt="Rolling Animation" width={100} height={100} />
    </div>
  ) :
  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
           {/* { blogData && blogData.map((data, index) => (
              <div key={index}>
                <Card className="md:h-[60vh] w-[30vw] hover:shadow-2xl transition-all duration-300 ease-in-out transform hover:-translate-y-2 animate-fade-in">
                  <CardContent>
                  <Image 
                  className="h-[20vh]  rounded-lg"
                    src={`/blog/${data.filename}`} // Local or Remote URL
                    alt="Example Image"
                    width={550} // Width in pixels
                    height={350} // Height in pixels
                  />
                    <h3 className="text-xl font-semibold mb-2 text-blue-600">{data.title}</h3>
                    <div className="">
                      <article className=" pb-4 group">
                      
                        <h4 className="font-medium mb-2 group-hover:text-blue-600 transition-colors">
                          {data.sub_title}
                        </h4>
                        <p className="text-base text-gray-600 mb-2">
                          {expandedBlogId === data.id
                            ? data.description
                            : data.description.length > 100
                            ? `${data.description.slice(0, 100)}...`
                            : data.description}
                        </p>
                        <button
                          className="mb-2 text-blue-600 p-0 h-auto font-normal group-hover:translate-x-2 transition-transform flex items-center"
                          onClick={() => handleReadMore(data.id)} // Navigate to the blog post page
                        >
                          Read More <ArrowRight className="w-4 h-4 ml-1" />
                        </button>
                      </article>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))} */}
             { blogData && blogData.map((data, index) => (<div key={index} className="bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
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
                          <h3 className="font-bold text-xl mt-2">{data.title}</h3>
                          <p className="text-gray-600 mt-2 mb-8 h-20 overflow-hidden">{expandedBlogId === data.id
                            ? data.description
                            : data.description.length > 100
                            ? `${data.description.slice(0, 100)}...`
                            : data.description}</p>
                          {/* <p className="text-gray-600 mt-2 mb-8">Learn why brand identity matters...</p> */}
                          <div className='' onClick={() => handleReadMore(data.id)}>
                          
                          <AnimatedButton  onClick={() => handleReadMore(data.id)}  size='small'>Read More</AnimatedButton>
                          </div>
                        </div>
                      </div>))}
          </div>
            }
        </div>
        <Footer />
      </div>
    </main>
  );
}
// import Image from "next/image"
// import Link from "next/link"
// import type { Metadata } from "next"
// import { FacebookIcon, TwitterIcon, LinkedinIcon } from "lucide-react"

// export const metadata: Metadata = {
//   title: "Understanding Server Components in Next.js",
//   description: "Learn about Server Components in Next.js and how they can improve your web application performance.",
//   openGraph: {
//     title: "Understanding Server Components in Next.js",
//     description: "Learn about Server Components in Next.js and how they can improve your web application performance.",
//     type: "article",
//     publishedTime: "2023-05-15",
//     authors: ["Jane Doe"],
//   },
// }

// export default function BlogPage() {
//   const post = {
//     title: "Understanding Server Components in Next.js",
//     date: "2023-05-15",
//     author: {
//       name: "Jane Doe",
//       avatar: "/placeholder.svg?height=100&width=100",
//       bio: "Jane is a senior developer with 10 years of experience in web development.",
//     },
//     content: `
//       <p>Server Components are a new feature in React that allow you to render components on the server. This can lead to improved performance and a better user experience.</p>
//       <h2>Benefits of Server Components</h2>
//       <ul>
//         <li>Reduced JavaScript bundle size</li>
//         <li>Improved initial page load</li>
//         <li>Better SEO</li>
//       </ul>
//       <p>In Next.js, Server Components are the default, making it easy to build performant applications out of the box.</p>
//     `,
//     relatedPosts: [
//       { id: 1, title: "Introduction to Next.js", slug: "intro-to-nextjs" },
//       { id: 2, title: "Building a Blog with Next.js", slug: "building-blog-nextjs" },
//     ],
//   }

//   return (
//     <article className="container mx-auto px-4 py-8 max-w-3xl">
//       <header className="mb-8">
//         <h1 className="text-4xl font-bold mb-2">{post.title}</h1>
//         <p className="text-gray-600">Published on {post.date}</p>
//       </header>

//       <div className="prose max-w-none mb-12" dangerouslySetInnerHTML={{ __html: post.content }} />

//       <section className="mb-12">
//         <h2 className="text-2xl font-bold mb-4">About the Author</h2>
//         <div className="flex items-center">
//           <Image
//             src={post.author.avatar || "/placeholder.svg"}
//             alt={post.author.name}
//             width={100}
//             height={100}
//             className="rounded-full mr-4"
//           />
//           <div>
//             <h3 className="font-semibold">{post.author.name}</h3>
//             <p className="text-gray-600">{post.author.bio}</p>
//           </div>
//         </div>
//       </section>

//       <section className="mb-12">
//         <h2 className="text-2xl font-bold mb-4">Share this post</h2>
//         <div className="flex space-x-4">
//           <a href="#" className="text-blue-500 hover:text-blue-600">
//             <FacebookIcon size={24} />
//             <span className="sr-only">Share on Facebook</span>
//           </a>
//           <a href="#" className="text-blue-400 hover:text-blue-500">
//             <TwitterIcon size={24} />
//             <span className="sr-only">Share on Twitter</span>
//           </a>
//           <a href="#" className="text-blue-700 hover:text-blue-800">
//             <LinkedinIcon size={24} />
//             <span className="sr-only">Share on LinkedIn</span>
//           </a>
//         </div>
//       </section>

//       <section className="mb-12">
//         <h2 className="text-2xl font-bold mb-4">Related Posts</h2>
//         <ul className="space-y-4">
//           {post.relatedPosts.map((relatedPost) => (
//             <li key={relatedPost.id} className="bg-gray-100 p-4 rounded">
//               <Link href={`/blog/${relatedPost.slug}`} className="text-blue-600 hover:underline">
//                 {relatedPost.title}
//               </Link>
//             </li>
//           ))}
//         </ul>
//       </section>

//       <section>
//         <h2 className="text-2xl font-bold mb-4">Comments</h2>
//         <div className="bg-gray-100 p-4 rounded mb-4">
//           <p className="font-semibold">John Smith</p>
//           <p className="text-gray-600">Great article! I learned a lot about Server Components.</p>
//         </div>
//         <div className="bg-gray-100 p-4 rounded">
//           <p className="font-semibold">Sarah Johnson</p>
//           <p className="text-gray-600">Thanks for explaining this so clearly. Looking forward to more posts!</p>
//         </div>
//       </section>
//     </article>
//   )
// }

