// Storybook's Vite config. Kept apart from the library build so the
// declaration plugin and library-mode settings never run inside Storybook.
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
});
