"use client"
import { useEffect, useState } from "react"
import { updateMetadata } from "../utils/updateMetadata"
import Footer from "@/components/footer-home"
import { Navbar } from "@/components/navbar"
import AnimatedButton from "@/components/AnimatedButton"
import Link from "next/link"
import CoreValues from "./CoreValues"
import PhaseProcesses from "./PhaseProcesses"

const About = () => {
  const [metadata, setMetadata] = useState([])
  const [aboutData, setAboutData] = useState({ description_one: "", description_two: "" })

  useEffect(() => {
    const fetchAboutData = async () => {
      try {
        const response = await fetch(`/api/aboutpage`, {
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
        const response = await fetch(`/api/metadata?pagination=false`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        })

        if (!response.ok) {
          throw new Error("Failed to fetch data")
        }

        const data = await response.json()
        const metadataDocs = data?.docs

        if (metadataDocs && Array.isArray(metadataDocs)) {
          const newoneMetadata = metadataDocs.find((item) => item.title === "About")

          if (newoneMetadata) {
            const { title, description, keywords } = newoneMetadata

            setMetadata([newoneMetadata])
            updateMetadata({
              title: `${title} | Carolinas Dev`,
              description: `${description}`,
              keywords: `${keywords.map((keywordObj) => keywordObj.keyword).join(", ")}`,
            })
          } else {
            console.log('No metadata found with the title "About"')
          }
        } else {
          console.log("No metadata found")
        }
      } catch (error) {
        console.error("Error fetching metadata:", error)
      }
    }

    fetchMetadata()
  }, [])

  return (
    <main className="min-h-screen bg-[#EEF3FF]">
      <Navbar />
      <section className="relative max-w-7xl mt-4 mx-auto px-4 py-20 flex items-center justify-between">
        <div className="max-w-xl">
          <h1 className="text-4xl font-bold mb-6">Who We Are</h1>
          <div>
            <p className="text-gray-600 md:text-lg text-base mb-6">{aboutData.description_one}</p>
            <p className="text-gray-600 md:text-lg text-base mb-6">{aboutData.description_two}</p>
          </div>
          <Link href="/Business-startup" className="">
            <AnimatedButton size="medium">Our Mission</AnimatedButton>
          </Link>
        </div>

        <svg width="500" height="500" viewBox="0 0 667 734" fill="none" xmlns="http://www.w3.org/2000/svg"     className="animate-scale-up">
        <g filter="url(#filter0_ii_1123_3827)">
        <path d="M507.479 157.608C529.745 187.592 509.511 229.132 473.535 240.907L456.699 246.417C435.419 253.382 413.825 242.186 399.244 225.66C391.19 216.532 381.963 209.496 371.563 204.551C361.164 199.606 349.746 196.986 337.31 196.693C324.986 196.172 312.041 198.132 298.474 202.572C274.41 210.448 255.45 223.579 241.595 241.965C227.902 260.298 219.763 282.98 217.179 310.01C214.756 336.987 218.361 367.494 227.995 401.531C238.022 436.956 251.111 465.119 267.261 486.017C283.524 506.689 301.936 520.302 322.496 526.854C343.169 533.181 365.295 532.485 388.876 524.767C402.119 520.433 413.635 514.671 423.424 507.483C433.375 500.242 441.485 491.8 447.756 482.158C454.139 472.289 458.57 461.447 461.049 449.63C465.746 427.802 478.02 406.331 498.927 399.635L516.008 394.165C552.596 382.447 590.671 405.532 585.245 444.158C585.044 445.592 584.83 447.029 584.602 448.469C580.592 474.828 572.06 500.484 559.006 525.439C545.902 550.22 527.68 572.501 504.338 592.284C481.158 612.015 452.529 627.456 418.451 638.61C373.552 653.305 330.338 655.874 288.81 646.317C247.394 636.534 210.655 614.594 178.593 580.499C146.53 546.403 122.217 500.094 105.653 441.572C89.0394 382.877 85.3746 329.715 94.6584 282.087C103.942 234.459 123.352 194.238 152.887 161.422C182.422 128.607 219.235 104.984 263.327 90.5535C293.367 80.7215 322.425 76.1446 350.499 76.8228C378.524 77.3274 404.66 83.004 428.907 93.8526C453.105 104.528 474.775 120.299 493.916 141.168C498.658 146.337 503.179 151.817 507.479 157.608Z" fill="#E9F6FF"/>
        </g>
        <defs>
        <filter id="filter0_ii_1123_3827" x="89.666" y="60.7572" width="513.099" className="scale-up" height="591.209" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
        <feFlood floodOpacity="0" result="BackgroundImageFix"/>
        <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
        <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
        <feOffset dx="17" dy="-16"/>
        <feGaussianBlur stdDeviation="14.5"/>
        <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/>
        <feColorMatrix type="matrix" values="0 0 0 0 0.0941176 0 0 0 0 0.0862745 0 0 0 0 0.298039 0 0 0 1 0"/>
        <feBlend mode="normal" in2="shape" result="effect1_innerShadow_1123_3827"/>
        <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
        <feOffset dx="15" dy="-6"/>
        <feGaussianBlur stdDeviation="10.2"/>
        <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/>
        <feColorMatrix type="matrix" values="0 0 0 0 0.996078 0 0 0 0 0.796078 0 0 0 0 0.768627 0 0 0 1 0"/>
        <feBlend mode="normal" in2="effect1_innerShadow_1123_3827" result="effect2_innerShadow_1123_3827"/>
        </filter>
        </defs>
        </svg>
      </section>

      <CoreValues />
      <PhaseProcesses />

      <section className="bg-[#4338CA] py-20">
        <div className="max-w-3xl mx-auto px-4 text-center text-white">
          <h2 className="text-3xl font-bold mb-6">{aboutData.ctatitle}</h2>
          {/* <h2 className="text-3xl font-bold mb-6">Ready to write Your Success Story?</h2> */}
          <p className="mb-8 md:text-lg text-base">
            {aboutData.ctadescription}
          </p>
          {/* <p className="mb-8">
            Join the ranks of businesses that have transformed with our expert solutions. Let's start your journey to
            success today.
          </p> */}
          <Link href="/CaseStudy" className="" style={{ marginRight: "10px" }}>
            <AnimatedButton size="medium" backgroundColor="#ffffff" textColor="#18164c">
              Start Your Journey
            </AnimatedButton>
          </Link>
        </div>
      </section>
      <Footer />
    </main>
  )
}

export default About

