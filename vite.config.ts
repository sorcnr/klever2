import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import generouted from '@generouted/react-router/plugin'
import { shopierApiPlugin } from './server/apiMiddleware'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), generouted(), shopierApiPlugin()],
  assetsInclude: ['**/*.JPG'], // Allow .JPG files to be treated as assets
})
