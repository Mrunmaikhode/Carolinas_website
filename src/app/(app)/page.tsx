
"use client"
import { useEffect, useState } from "react";
import { Navbar } from '@/components/navbar'
import Hero from '@/components/HeroSection'
import MarqueeScroll from '@/components/marquee-scroll'
import { AboutSection } from '@/components/about-section'
import { ServicesSection } from '@/components/services-section'
import { PartnerAdvice } from '@/components/partner-advice'
import { MinorityOwnedSection } from '@/components/minority-owned-section'
import { ScrollingCard } from '@/components/scrolling-card'
import { CoreValues } from '@/components/core-values'
import { SecurityProtocols } from '@/components/security-protocols'
// import { Testimonials } from '@/components/testimonials'
import { SmartOutsourcing } from '@/components/smart-outsourcing'
import { MetricsSection } from '@/components/metrics-section'
import Footer from '@/components/footer-home'
import AnimatedBackground from '@/components/AnimatedBackground'



export default function Home() {
  const [circles, setCircles] = useState([]);
  
    // useEffect(() => {
    //   const circleArray = Array.from({ length: 10 }, (_, i) => ({
    //     left: ${Math.random() * 100}%,
    //     width: ${Math.random() * 150 + 10}px,
    //     height: ${Math.random() * 150 + 10}px,
    //     animationDelay: ${Math.random() * 10}s,
    //     animationDuration: ${Math.random() * 30 + 10}s,
    //   }));
    //   setCircles(circleArray);
    // }, []);

  return (
    <main>
      <Navbar />
      <Hero />
      <MarqueeScroll />
      <AboutSection/>
      {/* <AnimatedBackground/> */}
      <ServicesSection/>
      <PartnerAdvice/>
      <MinorityOwnedSection/>
      <ScrollingCard/>
      <CoreValues/>
      <SecurityProtocols/>
      {/* <Testimonials/> */}
      <MetricsSection/>
      <SmartOutsourcing/>
      <Footer/>
    </main>
  )
}

// "use client";
// import { useEffect, useState } from "react";
// import MouseRace from "../../components/Mouse"; // Import MouseRace
// import { Navbar } from "@/components/navbar";
// import Hero from "@/components/HeroSection";
// import MarqueeScroll from "@/components/marquee-scroll";
// import { AboutSection } from "@/components/about-section";
// import { ServicesSection } from "@/components/services-section";
// import { PartnerAdvice } from "@/components/partner-advice";
// import { MinorityOwnedSection } from "@/components/minority-owned-section";
// import { ScrollingCard } from "@/components/scrolling-card";
// import { CoreValues } from "@/components/core-values";
// import { SecurityProtocols } from "@/components/security-protocols";
// import { SmartOutsourcing } from "@/components/smart-outsourcing";
// import { MetricsSection } from "@/components/metrics-section";
// import Footer from "@/components/footer-home";

// export default function Home() {
//   const [showMouseRace, setShowMouseRace] = useState(true);

//   useEffect(() => {
//     setTimeout(() => {
//       setShowMouseRace(false);
//     }, 7000); // The race runs for ~7 seconds before switching to home
//   }, []);

//   return (
//     <main>
//       {showMouseRace ? (
//         <MouseRace />
//       ) : (
//         <>
//           <Navbar />
//           <Hero />
//           <MarqueeScroll />
//           <AboutSection />
//           <ServicesSection />
//           <PartnerAdvice />
//           <MinorityOwnedSection />
//           <ScrollingCard />
//           <CoreValues />
//           <SecurityProtocols />
//           <MetricsSection />
//           <SmartOutsourcing />
//           <Footer />
//         </>
//       )}
//     </main>
//   );
// }