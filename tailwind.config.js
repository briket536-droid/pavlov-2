import forms from '@tailwindcss/forms';
import containerQueries from '@tailwindcss/container-queries';

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx,html}",
    "./public/**/*.html"
  ],
  theme: {
    screens: {
      'xs': '480px',
      'sm': '640px',
      'md': '768px',
      'lg': '1024px',
      'xl': '1280px',
      '2xl': '1536px'
    },
    extend: {
      colors: {
        "primary": "#0F172A",
        "accent": "#F59E0B",
        "accent-hover": "#D97706",
        "secondary-bg": "#F8FAFC",
        "text-main": "#1E293B",
        "text-muted": "#64748B",
        "success": "#10B981",
        "footer-bg": "#020617"
      },
      borderRadius: {
        "DEFAULT": "0.25rem",
        "button": "8px",
        "card": "16px",
        "xl": "0.75rem",
        "full": "9999px"
      },
      fontFamily: {
        "sans": ["Inter", "sans-serif"]
      }
    },
  },
  plugins: [forms, containerQueries]
}