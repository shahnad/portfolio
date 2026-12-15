import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' makes asset paths relative, so the same build works on
// https://<user>.github.io/ AND https://<user>.github.io/<repo>/
export default defineConfig({
  plugins: [react()],
  base: './',
})
