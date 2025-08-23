import type { Config } from "tailwindcss";

export default {
  content: [
    "./pages/*/.{js,ts,jsx,tsx}', './components/*/.{js,ts,jsx,tsx}",
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      // screens: {
      //   'xs': '1440px', // Adds an `xs` breakpoint
      //   '2xl': '1450px', // Overrides or extends Tailwind’s breakpoints
      // },
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
      },
      fontFamily: {
        "font-Arial": ["Poppins"],
        // "font-Arial": ["Arial"],
     },
      animation: {
        'scale-up': 'scaleUp 4s ease-in-out infinite',
        'fade-in': `fadeIn 0.5s ease-out 0.2s forwards`
      },
      keyframes: {
        scaleUp: {
          '0%': { transform: ' scale(1)' },
          '50%': { transform: ' scale(1.2)' },
          '100%': { transform: ' scale(1)'},
        },
        fadeIn:{
          from : {
            opacity: '0.5',
            
          },
          to :{
            opacity: '1',
          
          }
        }
      },
    },
  },
  plugins: [],
} satisfies Config;
