"use client";
import React, { useState, useEffect } from "react";
import Lottie from "lottie-react";
import mouseAnimation from "./json/MouseAnimation.json";
import catIdleAnimation from "./json/CatIdle.json";

const MouseRace = ({ onComplete }: { onComplete: () => void }) => {
  const [mousePosition, setMousePosition] = useState({ top: "50%", left: "50%" });
  const [showPopup, setShowPopup] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [countdown, setCountdown] = useState(3);

  useEffect(() => {
    const moveMouseRandomly = () => {
      if (!gameOver) {
        const newX = Math.random() * (window.innerWidth - 100);
        const newY = Math.random() * (window.innerHeight - 100);
        setMousePosition({ top: `${newY}px`, left: `${newX}px` });
      }
    };
    
    const interval = setInterval(moveMouseRandomly, 500);
    return () => clearInterval(interval);
  }, [gameOver]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      requestAnimationFrame(() => {
        const catCursor = document.getElementById("cat-cursor");
        if (catCursor) {
          catCursor.style.left = `${e.clientX}px`;
          catCursor.style.top = `${e.clientY}px`;
        }
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useEffect(() => {
    const checkCollision = () => {
      const cat = document.getElementById("cat-cursor");
      const mouse = document.getElementById("mouse");
      if (cat && mouse) {
        const catRect = cat.getBoundingClientRect();
        const mouseRect = mouse.getBoundingClientRect();

        if (
          catRect.left < mouseRect.right &&
          catRect.right > mouseRect.left &&
          catRect.top < mouseRect.bottom &&
          catRect.bottom > mouseRect.top
        ) {
          setGameOver(true);
          setShowPopup(true);
          
          let count = 3;
          const countdownInterval = setInterval(() => {
            setCountdown(count);
            count--;
            if (count < 0) {
              clearInterval(countdownInterval);
              setShowPopup(false);
              onComplete();
            }
          }, 1000);
        }
      }
    };
    
    const interval = setInterval(checkCollision, 100);
    return () => clearInterval(interval);
  }, [gameOver]);

  return (
    <div className="relative w-screen h-screen flex items-center justify-center bg-gray-900">
      {/* Cat Cursor */}
      <div
        id="cat-cursor"
        className="fixed z-10 pointer-events-none transition-transform duration-100 ease-out"
        style={{ position: "fixed", transform: "translate(-50%, -50%)" }}
      >
        <Lottie animationData={catIdleAnimation} className="w-32 h-32" />
      </div>
      
      <p className="text-white text-xl">Catch the mouse to end the Rat Chase!</p>

      {/* Mouse Component */}
      {!gameOver && (
        <div
          id="mouse"
          className="flex flex-col items-center justify-center absolute transition-all duration-300 ease-in-out"
          style={{ top: mousePosition.top, left: mousePosition.left }}
        >
          <Lottie animationData={mouseAnimation} className="w-32 h-32" />
        </div>
      )}

      {/* Popup for Rat Chase End */}
      {showPopup && (
        <div className="fixed top-0 left-0 w-full h-full flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white p-6 rounded-lg shadow-lg text-center">
        <h2 className="text-2xl font-bold text-black mb-4">
          🎉 Rat Chase? Over 🎉
        </h2>
        <p className="text-lg text-gray-700">
      <br/>You can stop serching high and low for the perfect partner- you've found Carolinas <b>Dev!</b> We're ready to help you move<b> Point A</b> to <b>Point B</b>-smooth as can be.
      <br/> <b>Redirecting you in ..{countdown}</b>
      <br/>
        </p>
      </div>
        </div>
      )}
    </div>
  );
};

export default MouseRace;


// "use client";
// import React, { useState, useEffect } from "react";
// import Lottie from "lottie-react";
// import mouseAnimation from "./json/MouseAnimation.json";
// import catIdleAnimation from "./json/CatIdle.json";

// const MouseRace = ({ onComplete }: { onComplete: () => void }) => {
//   const [position, setPosition] = useState({ top: "50%", left: "50%" });
//   const [hoverCount, setHoverCount] = useState(0);
//   const [hoverText, setHoverText] = useState("Click Me");
//   const [showPopup, setShowPopup] = useState(false);
//   const maxHoverLimit = 5;
//   let hoverChangeLimit = Math.floor(Math.random() * 4) + 2;

//   useEffect(() => {
//     const handleMouseMove = (e: MouseEvent) => {
//       requestAnimationFrame(() => {
//         const catCursor = document.getElementById("cat-cursor");
//         if (catCursor) {
//           catCursor.style.left = `${e.clientX}px`;
//           catCursor.style.top = `${e.clientY}px`;
//         }
//       });
//     };

//     window.addEventListener("mousemove", handleMouseMove);

//     return () => window.removeEventListener("mousemove", handleMouseMove);
//   }, []);

//   const moveMouse = () => {
//     if (hoverCount < maxHoverLimit) {
//       if (hoverChangeLimit > 0) {
//         setHoverText("Catch Me");
//         hoverChangeLimit--;
//       } else {
//         setHoverText("Click Me");
//       }

//       requestAnimationFrame(() => {
//         const newX = Math.random() * (window.innerWidth - 100);
//         const newY = Math.random() * (window.innerHeight - 100);
//         setPosition({ top: `${newY}px`, left: `${newX}px` });
//       });

//       setHoverCount(hoverCount + 1);
//     }

//     if (hoverCount === maxHoverLimit - 1) {
//       setShowPopup(true); // Show popup when race ends

//       setTimeout(() => {
//         setShowPopup(false); // Hide popup after 3 sec
//         onComplete(); // Notify parent to show the Startups page
//       }, 5000);
//     }
//   };

//   return (
//     <div className="relative z-50 w-screen h-screen flex items-center justify-center bg-gray-900">
//       {/* Cat Cursor */}
//       <div
//         id="cat-cursor"
//         className="fixed z-10 pointer-events-none transition-transform duration-100 ease-out"
//         style={{ position: "fixed", transform: "translate(-50%, -50%)" }}
//       >
//         <Lottie animationData={catIdleAnimation} className="w-32 z-10 h-32" />
//       </div>
// <p className="text-white text-xl">Before getting into the page catch the rat</p>
//       {/* Remaining Attempts */}
//       <div className={`absolute top-4 left-4 p-4 text-xl font-bold rounded shadow-lg ${
//         hoverCount >= maxHoverLimit ? "bg-red-500 text-white" : "bg-white text-black"
//       }`}>
//         {Math.max(0, maxHoverLimit - hoverCount)} Left
//       </div>

//       {/* Mouse Component */}
//       <div
//         className="flex flex-col items-center justify-center absolute transition-all duration-500 ease-in-out"
//         style={{ top: position.top, left: position.left }}
//         onMouseEnter={moveMouse}
//       >
//         <Lottie animationData={mouseAnimation} className="w-32 h-32" />
//         <button className="mt-2 text-white font-semibold">{hoverText}</button>
//       </div>

//       {/* Popup for Rat Race End */}
//       {showPopup && (
//         <div className="fixed top-0 left-0 w-full h-full flex items-center justify-center bg-black bg-opacity-50">
//           <div className="bg-white p-6 rounded-lg shadow-lg text-center">
//             <h2 className="text-2xl font-bold text-black mb-4">
//               🎉 Rat Chase? Over 🎉
//             </h2>
//             <p className="text-lg text-gray-700">
//           <br/>You can stop serching high and low for the perfect partner- you've found Carolinas <b>Dev!</b> We're ready to help you move<b> Point A</b> to <b>Point B</b>-smooth as can be.
//           <br/> <b>Redirecting you in 3.. 2.. 1..</b>
//           <br/>
//             </p>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default MouseRace;
