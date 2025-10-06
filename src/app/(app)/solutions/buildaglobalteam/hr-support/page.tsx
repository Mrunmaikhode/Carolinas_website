
"use client"
import React, { useEffect, useState } from "react";
import { updateMetadata } from '../../../utils/updateMetadata';
import Footer from '@/components/footer-home'
import { Navbar } from '@/components/navbar'
import AnimatedButton from '@/components/AnimatedButton'
import Link from 'next/link'
import ImageDisplay from "@/components/ImageDisplay";

const Talent = () => {
  const [metadata, setMetadata] = useState([]);
  //get Solution page data
      const [solutionPageData, setSolutionPageData] = useState([]);
      const [data, setData] = useState([]);
      const [loading, setLoading] = useState(true);
      const [error, setError] = useState(null);
      
        useEffect(() => {
          const fetchData = async () => {
            try {
              const response = await fetch("http://localhost:3000/api/globalteamsubpages");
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
          const fetchSolutionData = async () => {
              try {
                  // Fetch metadata from the API
                  const response = await fetch(`http://localhost:3000/api/globalteamsubpages?pagination=false`, {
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
                      const newonePageData = metadataDocs.find(item => item.titleone === "HR and Administrative Support");
        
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
                            
          fetchSolutionData();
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
                      const newoneMetadata = metadataDocs.find(item => item.title === "HR And Administrative Support");
        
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
                          console.log('No metadata found with the title "HR And Administrative Support"');
                      }
                  } else {
                      console.log('No metadata found');
                  }
              } catch (error) {
                  console.error('Error fetching metadata:', error);
              }
          };
                            
        //fetchMetadata();
      }, []);
  return (
    <main className="min-h-screen bg-[#EEF3FF]">
    <Navbar/>
    <section className="max-w-7xl mt-16 mx-auto px-4 py-20 flex items-center justify-between">
    <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="mb-4 py-2 text-4xl font-bold tracking-tight sm:text-5xl">
            {/* {solutionPageData.map((data, index)=>(<div key={index}>{data.title}</div>))} */}
             HR And Administrative Support
            </h1>
            
            {solutionPageData.map((data, index)=>(<p key={index} className="text-lg text-muted-foreground mb-8">{data.description}</p>))}
            {/* <p className="text-lg text-muted-foreground mb-8">
            Focus on your core business while we handle HR and administrative tasks. From payroll to compliance, we provide reliable support to keep your operations running smoothly. 
            </p> */}
            <Link href="/Get-Started " className='' style={{ marginRight: '10px' }}>
                    <AnimatedButton >Get Your Free Estimate Now</AnimatedButton>
                </Link>
          </div>
        </div> 
    </section>

    {solutionPageData.map((data, index)=>(<div key={index}> <section className=" max-w-7xl py-4 justify-between w-ful mx-auto">
    <div className=" container  ">
          <div className=" max-w-12xl   ">
            <h1 className="mb-12 text-center md:text-4xl text-3xl font-bold">
            {data.titleone}
            </h1>

            <div className="grid  md:flex mx-auto justify-between p-12 font-sans text-gray-800 md:mt-[50px]">
      <div className="flex-1 pr-8">
        <h1 className="text-xl md:text-left text-center leading-relaxed">
        {data.descriptionone}<br/><br/>
       {data.descriptiontwo} </h1>
       
      </div>
      <div className="flex-1 flex flex-col gap-5 mx-auto">
      <div className="bg-white md:mt-0 mt-4 min-w-[200px] md:ml-[150px]  ">
      <div className="md:p-12 p-8  font-sans text-gray-800">
      <h1 className="md:text-2xl text-xl md:text-left text-center font-bold mb-6">KEY CAPABILITIES</h1>
      <div className="grid grid-cols-1 gap-4">
        
        {data.keycapabilities.map((keycapabilities, index)=>(<div key={index} className="flex items-start">
          <span className="text-blue-900 text-lg mr-3">✔</span>
          <p className="text-lg leading-relaxed">{keycapabilities.KEYCAPABILITIES}</p>
        </div>))}
          
        
      </div>
    </div>

</div>
      </div>
    </div>
            
          </div>
        </div>
    </section>
    
    <div className="px-16 ">
    <h1 className="md:text-4xl text-3xl font-bold text-center mb-16">
            {data.titletwo}
      </h1>
      <div className="flex gap-6 flex-wrap">
      {data.experts.map((experts, index)=>(<div key={index} className=" w-[96%] md:w-[48%]"> 
      <div  className="grid grid-cols-1 md:flex justify-center items-center gap-12 mb-20">
        <div className="bg-white rounded-2xl border-2 border-solid border-gray p-8">
          <div className="flex flex-wrap gap-12">
        {/* <svg width="180" height="170" viewBox="0 0 200 209" fill="none" xmlns="http://www.w3.org/2000/svg">
                 <path d="M72.5043 76.4738C74.6473 74.1908 75.2723 74.0977 88.7552 74.0977C100.899 74.0977 101.301 74.1443 103.086 75.0761C105.676 76.4272 106.792 78.3375 106.792 81.4125C106.792 84.1615 105.721 86.0717 103.399 87.6558C102.149 88.4945 101.39 88.5411 89.5142 88.6342C82.1924 88.6808 76.3438 88.5411 75.4509 88.2615C70.8524 86.9104 69.1559 80.0148 72.5043 76.4738ZM99.9166 120.503C75.8527 120.503 75.0044 120.596 73.04 122.413C71.4774 123.857 70.4952 126.793 70.7631 128.889C71.0756 131.079 72.9061 133.595 74.8705 134.48C75.8527 134.946 81.1655 135.272 100.006 135.039L121.391 134.76L125.498 134.061C129.517 131.685 130.186 125.954 126.883 122.693C124.516 120.503 124.65 120.503 99.9166 120.503ZM199.655 181.119C198.092 194.351 189.386 204.601 176.841 207.909C173.626 208.747 172.51 208.794 99.6488 208.747C29.1982 208.747 25.5819 208.701 22.8585 207.909C19.1083 206.884 15.8938 205.346 12.9025 203.25C10.4024 201.479 6.69682 197.752 5.31281 195.609C3.61629 192.999 1.65188 188.48 0.848264 185.358C0.0446455 182.237 0 180.979 0 104.569C0 28.5777 0 26.947 0.803619 23.639C3.61629 12.1308 12.3668 3.32503 23.6621 0.715904C26.9212 -0.0295614 171.93 -0.169338 175.457 0.576128C184.922 2.57957 192.377 8.54329 196.708 17.5355C200.146 24.664 199.833 16.8366 199.967 101.68C200.056 155.633 199.967 178.323 199.655 181.119ZM161.527 94.8309C161.036 92.5013 159.652 90.3581 158.09 89.4729C157.599 89.1933 154.518 88.8672 151.17 88.6808C145.634 88.4013 145.009 88.3081 143.223 87.2365C140.455 85.5592 139.696 83.6955 139.651 78.7102C139.651 69.2055 135.856 60.3531 128.356 52.386C122.998 46.7018 117.06 42.8347 110.23 40.6915C108.622 40.179 104.962 39.9926 92.7287 39.8528C73.5758 39.6199 69.2898 40.0392 62.7716 42.7415C50.7173 47.7268 42.1007 58.3031 38.9309 71.8147C38.3505 74.3306 38.2165 78.4307 38.0826 101.773C37.904 131.033 38.0826 135.366 39.8684 141.143C44.199 155.447 56.4319 166.023 68.7094 168.352C72.8168 169.145 123.266 169.331 128.4 168.585C137.374 167.327 144.428 163.554 151.036 156.518C155.813 151.44 158.804 145.895 160.768 138.58C162.197 133.502 162.063 97.3935 161.527 94.8309Z" fill="#473AE0"/>
          </svg> */}
          <ImageDisplay imageId={experts.image.id} />
          
          <h2 className="mt-4 text-2xl md:text-left text-center  min-w-48 font-bold">{experts.expertstitle}</h2>
          </div>
          <p className="text-gray-700 text-lg md:text-left  text-center  mt-2">
          {experts.expertsdescription}
          </p>
        </div>
         
      </div></div>))}
      </div>
      
      {/* <div className="w-10 h-10 bg-blue-700 text-white flex items-center justify-center rounded-full">
            <span className="text-2xl">→</span>
          </div>
        <div className="bg-white rounded-2xl border-2 border-solid border-gray p-8">
          <div className="flex  gap-12">
          <svg width="180" height="180" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M177.778 22.2222V177.778H22.2222V22.2222H177.778ZM200 0H0V200H200V0ZM155.556 155.556H44.4444V144.444H155.556V155.556ZM155.556 133.333H44.4444V122.222H155.556V133.333ZM155.556 100H44.4444V44.4444H155.556V100Z" fill="#473AE0"/>
</svg>
          <h2 className="mt-4 text-xl font-bold">{data.expertstitletwo}</h2>
          </div>
          <p className="text-gray-700 mt-2">
          {data.expertsdescriptiontwo}
          </p>
        </div> */}
    </div>
     
    <section className="bg-[#4338CA] py-20">
      <div className="max-w-3xl mx-auto px-4 text-center text-white">
        <h2 className="text-3xl font-bold mb-6">{data.ctatitle}</h2>
        <p className="mb-8">
         {data.ctadescription} </p>
        <Link href="/Get-Started " className='' style={{ marginRight: '10px' }}>
                    <AnimatedButton >Start Your Journey</AnimatedButton>
                </Link>
      </div>
    </section></div>))}
    {/* <section className=" max-w-7xl py-4 justify-between w-ful mx-auto">
    <div className=" container  ">
          <div className=" max-w-12xl   ">
            <h1 className="text-4xl text-center mb-4">
            Manage the full talent acquisition lifecycle
            </h1>

            <div className=" grid md:flex mx-auto justify-between p-12 font-sans text-gray-800 md:mt-[50px]">
      <div className="flex-1 pr-8">
        <h1 className="text-2xl leading-relaxed">
        Streamline your operations with our HR and administrative support services. We handle employee relations, compliance, payroll, and day-to-day administrative tasks, allowing you to focus on growing your business.
        </h1>
       
      </div>
      <div className="flex-1 flex flex-col gap-5 mx-auto">
      <div className="bg-white md:mt-0 mt-4 min-w-[200px] md:ml-[150px]    ">
      <div className="md:p-12 p-8  font-sans text-gray-800">
      <h1 className="text-xl font-bold mb-6">KEY CAPABILITIES</h1>
      <div className="grid grid-cols-1 gap-4">
        <div className="flex items-start">
          <span className="text-blue-900 text-lg mr-3">✔</span>
          <p className="text-base leading-relaxed">Candidate engagement and marketing</p>
        </div>
        <div className="flex items-start">
          <span className="text-blue-700 text-lg mr-3">✔</span>
          <p className="text-base leading-relaxed">Seamless recruiter and candidate experience</p>
        </div>
        <div className="flex items-start">
          <span className="text-blue-700 text-lg mr-3">✔</span>
          <p className="text-base leading-relaxed">Hiring team collaboration</p>
        </div>
        <div className="flex items-start">
          <span className="text-blue-700 text-lg mr-3">✔</span>
          <p className="text-base leading-relaxed">High-volume efficiency</p>
        </div>
        <div className="flex items-start">
          <span className="text-blue-700 text-lg mr-3">✔</span>
          <p className="text-base leading-relaxed">SMS messaging and interview management</p>
        </div>
        <div className="flex items-start">
          <span className="text-blue-700 text-lg mr-3">✔</span>
          <p className="text-base leading-relaxed">Reporting, compliance and analytics</p>
        </div>
        <div className="flex items-start">
          <span className="text-blue-700 text-lg mr-3">✔</span>
          <p className="text-base leading-relaxed">Internal mobility</p>
        </div>
      </div>
    </div>

</div>
      </div>
    </div>
            
          </div>
        </div>
        
     
    </section>
    <div className="px-16">
       <h1 className="text-4xl text-center mb-16">
            Build Your team with Experts
      </h1>
      <div  className="grid grid-cols-1 md:flex justify-center items-center gap-12 mb-20">
        <div className="bg-white rounded-2xl border-2 border-solid border-gray p-8">
          <div className="flex  gap-12">
        <svg width="180" height="170" viewBox="0 0 200 209" fill="none" xmlns="http://www.w3.org/2000/svg">
                 <path d="M72.5043 76.4738C74.6473 74.1908 75.2723 74.0977 88.7552 74.0977C100.899 74.0977 101.301 74.1443 103.086 75.0761C105.676 76.4272 106.792 78.3375 106.792 81.4125C106.792 84.1615 105.721 86.0717 103.399 87.6558C102.149 88.4945 101.39 88.5411 89.5142 88.6342C82.1924 88.6808 76.3438 88.5411 75.4509 88.2615C70.8524 86.9104 69.1559 80.0148 72.5043 76.4738ZM99.9166 120.503C75.8527 120.503 75.0044 120.596 73.04 122.413C71.4774 123.857 70.4952 126.793 70.7631 128.889C71.0756 131.079 72.9061 133.595 74.8705 134.48C75.8527 134.946 81.1655 135.272 100.006 135.039L121.391 134.76L125.498 134.061C129.517 131.685 130.186 125.954 126.883 122.693C124.516 120.503 124.65 120.503 99.9166 120.503ZM199.655 181.119C198.092 194.351 189.386 204.601 176.841 207.909C173.626 208.747 172.51 208.794 99.6488 208.747C29.1982 208.747 25.5819 208.701 22.8585 207.909C19.1083 206.884 15.8938 205.346 12.9025 203.25C10.4024 201.479 6.69682 197.752 5.31281 195.609C3.61629 192.999 1.65188 188.48 0.848264 185.358C0.0446455 182.237 0 180.979 0 104.569C0 28.5777 0 26.947 0.803619 23.639C3.61629 12.1308 12.3668 3.32503 23.6621 0.715904C26.9212 -0.0295614 171.93 -0.169338 175.457 0.576128C184.922 2.57957 192.377 8.54329 196.708 17.5355C200.146 24.664 199.833 16.8366 199.967 101.68C200.056 155.633 199.967 178.323 199.655 181.119ZM161.527 94.8309C161.036 92.5013 159.652 90.3581 158.09 89.4729C157.599 89.1933 154.518 88.8672 151.17 88.6808C145.634 88.4013 145.009 88.3081 143.223 87.2365C140.455 85.5592 139.696 83.6955 139.651 78.7102C139.651 69.2055 135.856 60.3531 128.356 52.386C122.998 46.7018 117.06 42.8347 110.23 40.6915C108.622 40.179 104.962 39.9926 92.7287 39.8528C73.5758 39.6199 69.2898 40.0392 62.7716 42.7415C50.7173 47.7268 42.1007 58.3031 38.9309 71.8147C38.3505 74.3306 38.2165 78.4307 38.0826 101.773C37.904 131.033 38.0826 135.366 39.8684 141.143C44.199 155.447 56.4319 166.023 68.7094 168.352C72.8168 169.145 123.266 169.331 128.4 168.585C137.374 167.327 144.428 163.554 151.036 156.518C155.813 151.44 158.804 145.895 160.768 138.58C162.197 133.502 162.063 97.3935 161.527 94.8309Z" fill="#473AE0"/>
          </svg>
          <h2 className="mt-4 text-xl font-bold">Blog</h2>
          </div>
          <p className="text-gray-700 mt-2">
            Drive organizational success with a skills-first approach to hiring and employment.
          </p>
        </div>
          <div className="w-10 h-10 bg-blue-700 text-white flex items-center justify-center rounded-full">
            <span className="text-2xl">→</span>
          </div>
        <div className="bg-white rounded-2xl border-2 border-solid border-gray p-8">
          <div className="flex  gap-12">
          <svg width="180" height="180" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M177.778 22.2222V177.778H22.2222V22.2222H177.778ZM200 0H0V200H200V0ZM155.556 155.556H44.4444V144.444H155.556V155.556ZM155.556 133.333H44.4444V122.222H155.556V133.333ZM155.556 100H44.4444V44.4444H155.556V100Z" fill="#473AE0"/>
</svg>
          <h2 className="mt-4 text-xl font-bold">Customer Case Study</h2>
          </div>
          <p className="text-gray-700 mt-2">
          Drive organizational success with a skills-first approach to hiring and employment.
          </p>
        </div>
      </div>
    </div> */}
    {/* <section className=" max-w-7xl  justify-between w-ful mx-auto">
    <div className=" container  ">
          <div className=" max-w-12xl  ">
            <h1 className="text-4xl  tracking-tight  ml-[430px]  ">
            Build Your team with Experts
            </h1>
            </div>
            <div className="px-20 bg-blue flex items-center justify-center min-h-screen font-sans mt-0">
      <div className="grid  md:flex  overflow-hidden ">
       
        <div className="p-6 w-80  rounded-2xl border-2 border-solid border-gray bg-white flex flex-col items-center border-rounded ">
          <div className="flex justify-center items-center gap-4">
          <svg width="180" height="170" viewBox="0 0 200 209" fill="none" xmlns="http://www.w3.org/2000/svg">
                 <path d="M72.5043 76.4738C74.6473 74.1908 75.2723 74.0977 88.7552 74.0977C100.899 74.0977 101.301 74.1443 103.086 75.0761C105.676 76.4272 106.792 78.3375 106.792 81.4125C106.792 84.1615 105.721 86.0717 103.399 87.6558C102.149 88.4945 101.39 88.5411 89.5142 88.6342C82.1924 88.6808 76.3438 88.5411 75.4509 88.2615C70.8524 86.9104 69.1559 80.0148 72.5043 76.4738ZM99.9166 120.503C75.8527 120.503 75.0044 120.596 73.04 122.413C71.4774 123.857 70.4952 126.793 70.7631 128.889C71.0756 131.079 72.9061 133.595 74.8705 134.48C75.8527 134.946 81.1655 135.272 100.006 135.039L121.391 134.76L125.498 134.061C129.517 131.685 130.186 125.954 126.883 122.693C124.516 120.503 124.65 120.503 99.9166 120.503ZM199.655 181.119C198.092 194.351 189.386 204.601 176.841 207.909C173.626 208.747 172.51 208.794 99.6488 208.747C29.1982 208.747 25.5819 208.701 22.8585 207.909C19.1083 206.884 15.8938 205.346 12.9025 203.25C10.4024 201.479 6.69682 197.752 5.31281 195.609C3.61629 192.999 1.65188 188.48 0.848264 185.358C0.0446455 182.237 0 180.979 0 104.569C0 28.5777 0 26.947 0.803619 23.639C3.61629 12.1308 12.3668 3.32503 23.6621 0.715904C26.9212 -0.0295614 171.93 -0.169338 175.457 0.576128C184.922 2.57957 192.377 8.54329 196.708 17.5355C200.146 24.664 199.833 16.8366 199.967 101.68C200.056 155.633 199.967 178.323 199.655 181.119ZM161.527 94.8309C161.036 92.5013 159.652 90.3581 158.09 89.4729C157.599 89.1933 154.518 88.8672 151.17 88.6808C145.634 88.4013 145.009 88.3081 143.223 87.2365C140.455 85.5592 139.696 83.6955 139.651 78.7102C139.651 69.2055 135.856 60.3531 128.356 52.386C122.998 46.7018 117.06 42.8347 110.23 40.6915C108.622 40.179 104.962 39.9926 92.7287 39.8528C73.5758 39.6199 69.2898 40.0392 62.7716 42.7415C50.7173 47.7268 42.1007 58.3031 38.9309 71.8147C38.3505 74.3306 38.2165 78.4307 38.0826 101.773C37.904 131.033 38.0826 135.366 39.8684 141.143C44.199 155.447 56.4319 166.023 68.7094 168.352C72.8168 169.145 123.266 169.331 128.4 168.585C137.374 167.327 144.428 163.554 151.036 156.518C155.813 151.44 158.804 145.895 160.768 138.58C162.197 133.502 162.063 97.3935 161.527 94.8309Z" fill="#473AE0"/>
          </svg>
           <h2 className="mt-4 text-xl font-bold">Blog</h2>
          </div>
          
          <p className="text-center text-gray-700 mt-2">
            Drive organizational success with a skills-first approach to hiring and employment.
          </p>
        </div>
       
        <div className="flex items-center justify-center px-6 ml-16">
          <div className="w-10 h-10 bg-blue-700 text-white flex items-center justify-center rounded-full">
            <span className="text-2xl">→</span>
          </div>
        </div>
        
        <div className="p-6 w-80  rounded-2xl  border-2 border-solid border-gray bg-white flex flex-col items-center ml-16">
          <div className="flex justify-center items-center gap-4">
          <svg width="180" height="180" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M177.778 22.2222V177.778H22.2222V22.2222H177.778ZM200 0H0V200H200V0ZM155.556 155.556H44.4444V144.444H155.556V155.556ZM155.556 133.333H44.4444V122.222H155.556V133.333ZM155.556 100H44.4444V44.4444H155.556V100Z" fill="#473AE0"/>
</svg>
<h2 className="mt-4 text-xl font-bold">Customer Case Study</h2>

          </div>
         
          <p className="text-center text-gray-700 mt-2">
            Drive organizational success with a skills-first approach to hiring and employment.
          </p>
        </div>
      </div>
    </div>
         
        </div>
        
     
    </section>
     */}
     
    {/* <section className="bg-[#4338CA] py-20">
      <div className="max-w-3xl mx-auto px-4 text-center text-white">
        <h2 className="text-3xl font-bold mb-6">Ready to write Your Success Story?</h2>
        <p className="mb-8">
          Join the ranks of businesses that have transformed with our expert solutions. Let's start your journey to success today.
        </p>
        <Link href="/Get-Started " className='' style={{ marginRight: '10px' }}>
                    <AnimatedButton >Start Your Journey</AnimatedButton>
                </Link>
      </div>
    </section> */}

    <Footer/>
  </main>
  );
};

export default Talent;


 