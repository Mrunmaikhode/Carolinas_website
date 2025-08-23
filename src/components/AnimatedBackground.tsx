import { useEffect, useState } from "react";

export default function AnimatedBackground() {
  const [circles, setCircles] = useState([]);

  useEffect(() => {
    const circleArray = Array.from({ length: 10 }, (_, i) => ({
      left: `${Math.random() * 100}%`,
      width: `${Math.random() * 150 + 10}px`,
      height: `${Math.random() * 150 + 10}px`,
      animationDelay: `${Math.random() * 10}s`,
      animationDuration: `${Math.random() * 30 + 10}s`,
    }));
    setCircles(circleArray);
  }, []);

  return (
    <div style={{
      position: "relative",
      width: "100%",
      height: "100vh",
      // background: "linear-gradient(to left, #ffd7d7, #ffd7d7)",
      background: "linear-gradient(to left, #8f94fb, #4e54c8)",
      overflow: "hidden",
    }}>
      {circles.map((circle, index) => (
        <div
          key={index}
          style={{
            position: "absolute",
            bottom: "-150px",
            left: circle.left,
            width: circle.width,
            height: circle.height,
            background: "rgba(255, 255, 255, 0.2)",
            borderRadius: "50%",
            animation: `moveUp ${circle.animationDuration} linear infinite`,
            animationDelay: circle.animationDelay,
          }}
        />
      ))}
      <style>
        {`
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
        `}
      </style>
    </div>
  );
}
