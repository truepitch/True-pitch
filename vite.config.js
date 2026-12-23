import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
    server: {
    allowedHosts: [
      'true-pitch-website-29ff81d1097455c2.v0.build',
      'true-pitch-app-preview-true-pitch-f490303d1d8fbc02.v0.build'
    ]
  }

});
