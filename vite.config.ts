import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Абсолютні імпорти з псевдонімом @/ беруться з paths у tsconfig
  resolve: { tsconfigPaths: true },
});
