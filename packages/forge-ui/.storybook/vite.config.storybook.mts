// Storybook's Vite config. Kept apart from the library build so the
// declaration plugin and library-mode settings never run inside Storybook.
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react()],
});
