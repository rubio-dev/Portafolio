import tailwindcss from '@tailwindcss/vite' // Official Tailwind CSS v4 integration for Vite
import react from '@vitejs/plugin-react' // JSX transform and React Fast Refresh support
import { defineConfig } from 'vite' // Typed Vite configuration helper

// ENTRY POINT
// Main build and development server configuration
export default defineConfig({
  plugins: [react(), tailwindcss()],
})
