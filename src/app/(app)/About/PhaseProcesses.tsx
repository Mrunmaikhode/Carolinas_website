"use client"

import { useEffect, useState } from "react"

const PhaseProcesses = () => {
  const [circles, setCircles] = useState([])
  const [aboutData, setAboutData] = useState({})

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
    const circleArray = Array.from({ length: 10 }, (_, i) => ({
      left: `${Math.random() * 100}%`,
      width: `${Math.random() * 150 + 10}px`,
      height: `${Math.random() * 150 + 10}px`,
      animationDelay: `${Math.random() * 10}s`,
      animationDuration: `${Math.random() * 30 + 10}s`,
    }))
    setCircles(circleArray)
  }, [])

  const phases = [
    {
      title: "Schedule Call",
      objective: "Initial interaction to understand customer needs and explain service offerings.",
      activities:
        "Book a call through a scheduling tool (e.g., Calendly). Discuss project requirements, timelines, and goals. Answer customer queries and establish expectations.",
    },
    {
      title: "Get Meeting/Requirement Gathering",
      objective: "Detailed discussion to gather all necessary requirements.",
      activities: "Conduct in-person or virtual meetings. Document customer expectations, technical needs, and scope.",
    },
    {
      title: "Design Phase",
      objective: "Create a blueprint or prototype of the service/product.",
      activities:
        "Develop mockups, wireframes, or prototypes. Share designs with the customer for feedback. Finalize design after revisions.",
    },
    {
      title: "Development Phase",
      objective: "Build the product/service based on the finalized design.",
      activities:
        "Code, configure, or create the service. Conduct internal testing to ensure functionality. Provide regular updates to the customer.",
    },
    {
      title: "Deployment Phase",
      objective: "Deliver the final product/service to the customer.",
      activities:
        "Deploy the service/product to the live environment. Conduct customer training, if required. Provide support and collect feedback post-deployment.",
    },
  ]

  return (
    <section
      style={{
        position: "relative",
        width: "100%",
        overflow: "hidden",
      }}
      className="py-12 px-6 sm:px-8 md:px-12 lg:px-20"
    >
      {circles.map((circle, index) => (
        <div
          key={index}
          className="z-0"
          style={{
            position: "absolute",
            bottom: "-150px",
            left: circle.left,
            width: circle.width,
            height: circle.height,
            background: "rgba(67, 56, 202, 0.8)",
            borderRadius: "50%",
            animation: `moveUp ${circle.animationDuration} linear infinite`,
            animationDelay: circle.animationDelay,
          }}
        />
      ))}
      <style jsx>{`
        @keyframes moveUp {
          0% {
            transform: translateY(0) rotate(0deg);
            opacity: 1;
            border-radius: 0;
          }
          100% {
            transform: translateY(-1000px) rotate(720deg);
            opacity: 0;
            border-radius: 50%;
          }
        }
      `}</style>
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="md:text-4xl text-3xl font-bold text-center mb-12">Phase Processes</h2>
        {aboutData && aboutData?.PhaseProcesses?.map((phase, index) => (
          <div
            key={index}
            className={`z-10 bg-white rounded-lg shadow-lg p-8 max-w-md md:h-[260px] h-[38vh] md:mb-2 mb-4 mx-auto ${index % 2 === 0 ? "md:ml-20" : "md:ml-[580px]"} transition-all duration-500 ease-out hover:shadow-xl hover:-translate-y-2 hover:shadow-x1-white opacity-0.5 hover:animate-fade-in`}
            style={{
              background: "linear-gradient(to top left, #473AE0,rgb(181, 179, 239), #E4F0FE, #ECF3FF, #ffffff)",
            }}
          >
            <h2 className="text-2xl font-bold text-gray-800 mb-4">{phase.title}</h2>
            <div className="text-gray-600 md:text-lg text-base mb-6">
              <p><b>Objective:</b> {phase.objective}</p>
              <div>
                <b>Activities:</b> {phase.activities}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default PhaseProcesses

