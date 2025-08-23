import React from "react";

const Spinner = () => {
  return (
    <div className="relative inline-block w-20 h-20">
      {[...Array(4)].map((_, i) => (
        <div
          key={i}
          className="absolute w-16 h-16 m-2 border-8 border-current border-transparent border-t-current rounded-full animate-spin"
          style={{ animationDelay: `${-0.15 * i}s` }}
        ></div>
      ))}
    </div>
  );
};

export default Spinner;

