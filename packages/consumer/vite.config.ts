import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  build: {
    lib: {
      entry: resolve(__dirname, 'src/index.ts'),
      name: 'StandardSchemaPOCConsumer',
      fileName: 'index',
      formats: ['es'],
    },
    rollupOptions: {
      external: [
        'fs',
        'path',
        '@standard-schema-poc/core',
        '@standard-schema-poc/zod-v3',
        '@standard-schema-poc/zod-v4',
        '@standard-schema-poc/yup',
        '@standard-schema-poc/joi',
        '@standard-schema-poc/valibot',
      ],
    },
  },
});
