"use client"
const WhyDifferent = () => {
  const features = [
    {
      title: "Custom AI-driven solutions",
      description: "Tailored processing solutions to address your unique challenges.",
      icon: "/images/ai.svg",
    },
    {
      title: "Onshore + Offshore Efficiency",
      description: "Local project management combined with cost-effective global production.",
      icon: "/images/onshore.svg",
    },
    {
      title: "US-based support",
      description: "Dedicated local support for seamless communication.",
      icon: "/images/support.svg",
    },
    {
      title: "High-Quality work",
      description: "Consistently delivering excellence in every project.",
      icon: "/images/qualityWork.svg",
    },
  ];

  return (
    <section className="max-w-6xl mx-auto mt-20 p-6">
      <h2 className="text-4xl font-mono text-center mb-12">
        Why Carolinas is Different?
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
        {features.map((feature, index) => (
          <div
            key={index}
            className="relative p-6 rounded-3xl shadow-lg border-2 border-[#18164C]"
            style={{
              background: "linear-gradient(to top left, #473AE0, #7E7AEB, #E4F0FE, #ECF3FF, #E9F6FF ,#E9F6FF , #E9F6FF ,#E9F6FF)",
            }}
          >
            <div className="flex flex-col gap-3">
              <img src={feature.icon} alt="feture-icon"  className="w-10" />
              <h3 className="text-2xl font-semibold text-gray-900">
                {feature.title}
              </h3>
              <p className="text-gray-600 font-medium">{feature.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WhyDifferent;
