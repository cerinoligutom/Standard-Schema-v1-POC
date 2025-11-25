import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  build: {
    lib: {
      entry: resolve(__dirname, 'src/index.ts'),
      name: 'StandardSchemaPOCZodV3',
      fileName: 'index',
      formats: ['es'],
    },
    rollupOptions: {
      external: ['zod', '@standard-schema-poc/core'],
    },
  },
});
