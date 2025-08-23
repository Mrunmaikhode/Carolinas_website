import React, { useEffect, useState } from "react";

const RandomSVGGenerator = () => {
  const [svgs, setSvgs] = useState([]);

  useEffect(() => {
    const generateSVGs = () => {
      const svgElements = [];
      const numOfSVGs = Math.floor(Math.random() * 2) + 20; // Generates 4 or 5 SVGs

      for (let i = 0; i < numOfSVGs; i++) {
        const randomX = Math.floor(Math.random() * 100) + "%";
        const randomY = Math.floor(Math.random() * 80) + "%";
        const randomRotation = Math.floor(Math.random() * 360);
        const randomScale = Math.random() * 0.5 + 0.75;

        svgElements.push(
          <svg
            key={i}
            xmlns="http://www.w3.org/2000/svg"
            width="100"
            height="100"
            fill="none"
            viewBox="0 0 63 58"
            style={{
              position: "absolute",
              top: randomY,
              left: randomX,
              transform: `rotate(${randomRotation}deg) scale(${randomScale})`,
              animation: `float${i} 5s infinite alternate ease-in-out`,
            }}
          >
            <path
              fill="url(#SvgjsLinearGradient1003)"
              d="M17.3 24.6C29.8 27.8 12 9.2 12 9.2l11.4 9.1c5.7 4.7 4.9 2.5 4.5-3L26.4 3l4.8 12.1c1.3 3.3 3.7 3.7 5-1L41.7.8l-1.5 14.6c-.6 5 .8 3.6 5.6-.9L58.9 3.1 48 16.7c-3.2 4.4-5.5 6.7-1.3 7.1l15.1-.7-13 3.2c-7.4 2.7-2.1 4.3 4.8 7l8.7 3.9-11-2.2c-8.2-2.3-10.4-.8-4.6 5.8l10.1 11.4-11.5-8.8c-2.5-2.3-6.8-4.2-6.6-.3l1.3 14L35.7 43c-1-3.7-2.1-3.8-4 2l-3.8 11.4.8-10.3c.2-6.4-.7-6.7-4.8-3.3L12 51.9l8.8-11.3c2.7-3.2 3.8-5.5.2-5.7L6.3 37.3l10.1-4.2c3.3-1.5 7.5-2.6-.3-5.6L.6 21l16.7 3.6Z"
            ></path>
            <defs>
              <linearGradient id="SvgjsLinearGradient1003">
                <stop stopColor="#18164C" offset="0"></stop>
                <stop stopColor="#18164C" offset="1"></stop>
                {/* <stop stopColor="#a1c4fd" offset="0"></stop>
                <stop stopColor="#c2e9fb" offset="1"></stop> */}
              </linearGradient>
            </defs>
          </svg>
        );
      }
      setSvgs(svgElements);
    };

    generateSVGs();
  }, []);

  return (
    <div
      style={{
        position: "relative",
        width: "168vh",
        height: "120vh",
        // background: "#18164C",
        overflow: "hidden",
      }}
    >
      {svgs}
      <style>
        {svgs.map((_, i) => `
          @keyframes float${i} {
            0% { transform: translateY(0px) rotate(${Math.floor(Math.random() * 360)}deg) scale(${Math.random() * 0.5 + 0.75}); }
            100% { transform: translateY(-20px) rotate(${Math.floor(Math.random() * 360)}deg) scale(${Math.random() * 0.5 + 0.75}); }
          }
        `).join("\n")}
      </style>
    </div>
  );
};

export default RandomSVGGenerator;
