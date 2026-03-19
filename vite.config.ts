import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: '/Yarisma/',   // 🔥 BU SATIR ÇOK KRİTİK
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});