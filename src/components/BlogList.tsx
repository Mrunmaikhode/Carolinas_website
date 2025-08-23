'use client';

import { useEffect, useState } from 'react';

import { useRouter } from 'next/navigation'; 

const BlogList = () => {
  const [blogData, setBlogData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

   const [expandedBlogId, setExpandedBlogId] = useState(null);
    const router = useRouter(); // Initialize the router
  

  useEffect(() => {
    const fetchBlogData = async () => {
      try {
        const response = await fetch(`http://localhost:3000/api/addblog`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
        });
        if (!response.ok) {
          throw new Error(`Error: ${response.statusText}`);
        }
        const result = await response.json();
        console.log('Fetched Data blog:', result);
        setBlogData(result.docs);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchBlogData();
  }, []);

  
  const toggleDescription = (id) => {
    setExpandedBlogId((prevId) => (prevId === id ? null : id));
  };

  const handleReadMore = (id) => {
    router.push(`/Blog/${id}`); // Navigate to the blog post page
  };

  if (loading) return <p className="text-center text-gray-500">Loading...</p>;
  if (error) return <p className="text-center text-red-500">Error: {error}</p>;

  return (
    <div className=" h-[74vh]    overflow-y-scroll overflow-hidden ">
      <h1 className="text-2xl  font-bold text-center mb-4">Similar Blog </h1>
      <ul className="space-y-4 px-2 ">
        {blogData.map((blog) => (
          <li
          onClick={() => handleReadMore(blog.id)}
            key={blog.id}
            style={{ backgroundColor: 'rgb(255 255 255 / var(--tw-bg-opacity, 1))' }}
            // style={{ backgroundColor: 'rgb(27 20 100 / var(--tw-bg-opacity, 1))' }}
            className="p-4  cursor-pointer hover:bg-gray-300 shadow-md rounded-lg hover:shadow-lg transition"
          >
            <h2  className="text-lg font-semibold text-black">{blog.title}</h2>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default BlogList;
