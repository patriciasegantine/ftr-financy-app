/// <reference types="vitest/config" />
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // A zone ahead of UTC and without daylight saving, so tests of local dates
  // fail when the code uses UTC instead.
  test: { env: { TZ: 'Asia/Tokyo' } },
})
