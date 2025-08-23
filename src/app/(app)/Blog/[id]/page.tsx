// app/blog/[id]/page.js
import React from 'react';
import { notFound } from 'next/navigation';
import Footer from '@/components/footer-home';
import { Navbar } from '@/components/navbar';
import Image from 'next/image';
import BlogList from '@/components/BlogList';
import ImageDisplay3 from '@/components/ImageDisplay3';
// Fetch blog post data
async function getBlogPost(id) {
  const response = await fetch(`http://localhost:3000/api/addblog/${id}`);

  if (!response.ok) {
    return null; // Return null if the blog post is not found
  }

  const data = await response.json(); // Parse JSON once
  console.log(data); // Log the parsed JSON
  return data; // Return the parsed JSON
}


// Generate metadata dynamically
export async function generateMetadata({ params }) {
  const { id } = params;

  // Fetch blog post data
  const blogPost = await getBlogPost(id);

  if (!blogPost) {
    return {
      title: 'Blog Post Not Found',
      description: 'The blog post you are looking for does not exist.',
    };
  }

  // Return metadata for the blog post
  return {
    title: `${blogPost.metatitle} | Carolinas Dev`, // Dynamic title
    description: blogPost.meta_description, // Dynamic description
    keywords: blogPost.meta_keywords, // Dynamic keywords (if available)
    openGraph: {
      title: blogPost.metatitle,
      description: blogPost.meta_description,
      images: blogPost.image ? [blogPost.image] : [], // Add blog post image if available
    },
  };
}

// Blog post page component
export default async function BlogPost({ params }) {
  const { id } = params;

  // Fetch blog post data
  const blogPost = await getBlogPost(id);

  if (!blogPost) {
    notFound(); // Show 404 page if the blog post is not found
  }

  return (
    <main>
       <Navbar /> 
       
    <div className="min-h-screen bg-gray-50 text-black">
      <div className="container  mx-auto px-4 py-12">
          <div className="flex justify-center mt-10">
            <div className='md:w-[50vw] w-[97vw] md:ml-6 md:mr-6'>
            <h1 className="text-4xl font-bold mb-4">{blogPost.title}</h1>
            <p className="text-gray-700"><span className='font-bold'><span className="font-semibold">{blogPost.name + "- "}</span></span>{new Date(blogPost.createdAt).toDateString().split(" ").slice(1).join(" ").replace(/(\d+)/, "$1,")}
            </p>
              <Image 
              className='rounded-lg my-2 md:w-[70vw] w-[97vw] h-[40vh] md:h-[60vh]'
                  src={`/blog/${blogPost.filename}`} 
                  alt="Example Image"
                  width={300} 
                  height={300} 
                />
              
              <h2 className="text-2xl font-semibold mb-4">{blogPost.sub_title}</h2>
              <p className="text-lg">{blogPost.description}</p>
            </div>
          </div>
      </div>
      
    {blogPost.section.map((section, index)=>(<div key={index}>
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-center md:mt-2">
            <div className='md:w-[50vw] w-[97vw] md:ml-6 md:mr-6'>
            <h1 className="text-4xl font-bold mb-4">{section.title}</h1>
                <div className="flex justify-center my-4">
              {section.image && <ImageDisplay3  imageId={section.image.id}/>}
              </div>
              <h2 className="text-2xl font-semibold mb-4">{section.sub_title}</h2>
              <p className="text-lg">{section.description}</p>
            </div>
          </div>
          
        
      </div>
      {section.sub_section && section.sub_section.map((sub_section, index)=>(<div key={index}>
      <div className="container mx-auto px-4 py-4 mb-2">
        <div className="flex justify-center md:mt-2">
            <div className='w-[97vw] md:w-[50vw] md:ml-6 md:mr-6'>
              
            <h2 className="text-2xl font-semibold mb-4"><span className="font-bold">{index+1}.</span> {sub_section.sub_title}</h2>
                <div className="flex justify-center my-4">
              {sub_section.image && <ImageDisplay3  imageId={sub_section.image.id}/>}
              </div>
              <p className="text-lg">{sub_section.description}</p>
            </div>
          </div>
          </div></div>))}
          </div>))}
      </div>
    <Footer/>
    </main>
  );
}