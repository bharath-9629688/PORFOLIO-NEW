/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        // Light mode colors
        light: {
          bg: '#ffffff',
          text: '#1f2937',
          secondary: '#6b7280',
          accent: '#3b82f6',
          card: '#f9fafb',
          border: '#e5e7eb',
        },
        // Dark mode colors (existing)
        dark: {
          bg: '#071226',
          text: '#ffffff',
          secondary: '#cbd5e1',
          accent: '#60a5fa',
          card: '#071018',
          border: '#1f2a36',
        },
      },
    },
  },
  plugins: [],
};
