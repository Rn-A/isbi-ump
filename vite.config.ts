import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR can be disabled via DISABLE_HMR environment variable if needed.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Adjust file watching settings for container environments.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
