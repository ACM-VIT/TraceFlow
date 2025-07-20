/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      fontFamily: {
        'nevera': ['Nevera', 'sans-serif'],
        'moulpali': ['Moulpali', 'sans-serif'],
      },
    },
  },
  plugins: [],
} 