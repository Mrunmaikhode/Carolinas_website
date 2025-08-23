"use client"
import { Target, Shield, Zap } from "lucide-react"
import { useEffect, useState } from "react"


const CoreValues = () => {
  const [aboutData, setAboutData] = useState([])
  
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
  
        console.log("Fetched About Data:", data) // Debugging step
  
        if (data.docs && data.docs.length > 0) {
          const aboutInfo = data.docs[0] // This is likely an OBJECT, not an array
          console.log("Setting About Data:", aboutInfo) // Debugging step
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
  
  const coreValues = [
    {
      icon: <Target className="w-8 h-8 text-[#FF6B6B]" />,
      title: aboutData.CoreValueOne,
      description:
        // "Our process ensures near-perfect data accuracy through multiple validation layers and verification checks.",
        aboutData.CoreValueDescriptionOne,
    },
    {
      icon: <Shield className="w-8 h-8 text-[#FF6B6B]" />,
      title: aboutData.CoreValueTwo,
      // title: "Security",
      description:aboutData.CoreValueDescriptionTwo,
        // "At Carolinas Dev, we take our role in securely managing all your data seriously through state-of-the-art encryption.",
    },
    {
      icon: <Zap className="w-8 h-8 text-[#FF6B6B]" />,
      title: aboutData.CoreValueThree,
      description:
      aboutData.CoreValueDescriptionThree,
      // title: "Agility",
      // description:
      //   "We guarantee 100% on-time delivery while maintaining quality every step. Simply share your requirements, and we'll build a customized solution.",
    },
  ]
  return (
    <section className="bg-[#4338CA] py-20 px-16">
      <div className="max-w-7xl mx-auto md:px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-white mb-16">Our Core Values</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {coreValues.map((value, index) => (
              <div  key={index} className="bg-white p-8 rounded-xl transition-all duration-500 ease-out hover:shadow-xl hover:-translate-y-2 hover:shadow-x1-white opacity-0.5 hover:animate-fade-in"
            >
              <div className="bg-[#EEF3FF] w-16 h-16 md:w-18 md:h-18 rounded-full flex items-center justify-center mx-auto mb-6 transition-all duration-300 hover:scale-110 hover:rotate-[360deg]">
                {value.icon}
              </div>
              <h3 className="md:text-2xl text-xl font-semibold text-center mb-4">{value.title}</h3>
              <p className="text-gray-600 md:text-lg text-base text-center">{value.description}</p>
            </div>
              
          ))}
        </div>
      </div>
    </section>
  )
}

export default CoreValues

