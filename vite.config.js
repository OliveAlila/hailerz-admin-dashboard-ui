import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // GitHub Pages serves this project from /hailerz-admin-dashboard-ui/
  base: '/hailerz-admin-dashboard-ui/'
});
