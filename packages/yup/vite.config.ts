import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  build: {
    lib: {
      entry: resolve(__dirname, 'src/index.ts'),
      name: 'StandardSchemaPOCYup',
      fileName: 'index',
      formats: ['es'],
    },
    rollupOptions: {
      external: ['yup', '@standard-schema-poc/core'],
    },
  },
});
