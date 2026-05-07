import { defineConfig } from 'vite'
import path from 'path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  assetsInclude: ['**/*.svg', '**/*.csv'],

  // Custom dev server settings
  server: {
    port: 5173,
    open: false, // prevents auto-opening browser with Figma URL
  },

  // App metadata
  define: {
    __APP_NAME__: JSON.stringify('Debatrix'),
    __APP_VERSION__: JSON.stringify('1.0.0'),
    __APP_AUTHOR__: JSON.stringify('Akshay MA'),
  },
})