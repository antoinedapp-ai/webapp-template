/// <reference types="vitest/config" />
import { execSync } from 'child_process'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

function getVersion(): string {
  try {
    return execSync('git describe --tags --always --dirty', {
      encoding: 'utf-8',
      cwd: import.meta.dirname,
    }).trim()
  } catch {
    return '0.0.0-dev'
  }
}

export default defineConfig({
  plugins: [react()],
  // Relative by default so the build works under any GitLab Pages subpath.
  // Override with the VITE_BASE env var (e.g. VITE_BASE=/power-conversion/<project>/) for a fixed absolute path.
  base: process.env.VITE_BASE ?? './',
  define: {
    'import.meta.env.VITE_APP_VERSION': JSON.stringify(getVersion()),
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
    // vmForks avoids a vitest 4.1.11 runner double-load seen on some machines
    pool: 'vmForks',
    css: false,
  },
})
