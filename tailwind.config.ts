import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        olive: {
          50: '#F4F6F4',
          100: '#E2E7E2',
          200: '#C3CEC4',
          300: '#A4B5A5',
          400: '#759077',
          500: '#4D6B50',
          600: '#384D3B',
          700: '#2A3A2C', // Core Brand Olive
          800: '#1C2A1E',
          900: '#121C13',
        },
        noir: {
          50: '#F6F6F6',
          100: '#E7E7E7',
          400: '#8E8E8E',
          700: '#2E2E2E',
          800: '#171717',
          900: '#0D0E0E', // Core Brand Noir
          950: '#060707',
        },
        silk: {
          50: '#FFFFFF',
          100: '#FAF8F5', // Core Brand Pearl White
          200: '#F3EFEA',
          300: '#E7DFC4',
          400: '#D6C8AF',
        },
        gold: {
          300: '#E4C988',
          400: '#D4AF37',
          500: '#C5A059', // Core Brand Champagne Gold
          600: '#A6823C',
          700: '#846429',
        }
      },
      fontFamily: {
        serif: ['Playfair Display', 'Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['Inter', 'Outfit', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'slide-up': 'slideUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
};
export default config;
