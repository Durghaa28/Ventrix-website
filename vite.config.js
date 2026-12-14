import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Vite configuration: only the React plugin is needed
export default defineConfig({
  plugins: [react()],
});
