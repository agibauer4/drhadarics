import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import svgr from 'vite-plugin-svgr'

// BASE_PATH lets the site be built for a subfolder; the live deploy serves it from the root.
export default defineConfig({
  base: process.env.BASE_PATH ?? '/',
  plugins: [react(), svgr()],
})
