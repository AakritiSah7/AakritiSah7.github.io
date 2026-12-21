import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Root path works for the recommended AakritiSah7.github.io user site.
  // For a project site, change this to '/<repository-name>/'.
  base: '/',
})
