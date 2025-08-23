"use client";
import { ChevronDown } from "lucide-react";

const FAQSection = () => {
  const faqs = [
    {
      category: "Getting Started",
      question: "How do I get started?",
      icon: "/images/gettingStarted.svg",
    },
    {
      category: "Pricing",
      question: "What are your pricing plans?",
      icon: "/images/pricing.svg",
    },
    {
      category: "Security",
      question: "Is my data safe and secure?",
      icon: "/images/security.svg",
    },
    {
      category: "General",
      question: "What is your turnaround time?",
      icon: "/images/general.svg",
    },
    {
      category: "References",
      question: "Do you have references?",
      icon: "/images/references.svg",
    },
    {
      category: "More Questions",
      question: "I have more questions, what should I do?",
      icon: "/images/questions.svg",
    },
    {
      category: "Talk",
      question: "Who do I talk to if I have questions?",
      icon: "/images/talk.svg",
    },
    {
      category: "Trust",
      question: "Can I trust Carolinas to treat me fairly?",
      icon: "/images/trust.svg",
    },
  ];

  return (
    <div className="max-w-6xl mx-auto mt-20 p-6">
      <div className="mb-16">
        <h2 className="text-[45px] font-bold text-center mb-2">
          Frequently Asked Questions
        </h2>
        <p className="text-center font-[FK Grotesk Neue Trial] text-[#838383] text-xl">
          Answer to your most common queries.
        </p>
      </div>
      {faqs.map((faq, index) => (
        <div key={index} className="mb-6">
          <div className="flex items-center gap-2 mb-2">
            <img src={faq.icon} alt={`icon`} className="w-6 h-6" />
            <h2 className="text-xl ml-1 font-bold">{faq.category}</h2>
          </div>
          <details className="group border-2 border-[#D0D0D0] rounded-lg ">
            <summary className="flex justify-between items-center w-full p-4 cursor-pointer list-none rounded-lg ">
              <span className="text-gray-800 font-[FK Grotesk Neue Trial] font-semibold text-xl ml-6">
                {faq.question}
              </span>
              <img
                src="/images/Down.svg"
                alt="Chevron down"
                className="w-5 h-5 text-gray-600 transition-transform duration-200 group-open:rotate-180"
              />
            </summary>
            <div className="p-4  border-t border-blue-500">
              {/* Content would go here */}
            </div>
          </details>
        </div>
      ))}
    </div>
  );
};

export default FAQSection;