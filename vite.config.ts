/// <reference types="vitest/config" />
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  test: {
    // A fake browser so components can render in tests.
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
  },
})
