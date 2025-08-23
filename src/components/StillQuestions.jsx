"use client";

const StillQuestions = () => {
  return (
    <section className="mt-16 pb-16">
      <div className="flex items-center justify-center">
        <div className="flex flex-col gap-4 items-center">
          <h2 className="text-3xl font-mono text-center mb-4">
            Still Have Questions?
          </h2>
          <p className="text-[#848484] text-2xl font-['FK Grotesk Neue Trial'] text-center">
            We’re here to help. Reach out to us for personalized assistance.
          </p>
          <div className="flex justify-center">
            <button className="bg-[#18164C] text-[#FECBC4] px-10 py-3 rounded-3xl">
              Contact Us
            </button>
          </div>
          <p className="font-['FK Grotesk Neue Trial'] text-lg font-normal text-[#848484] text-center">
            Or Call us directly:{" "}
            <span className="text-[#18164C]">1 (234) 567-890</span>
          </p>
        </div>
      </div>
    </section>
  );
};

export default StillQuestions;
