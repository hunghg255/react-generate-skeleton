import {defineConfig} from 'tsup';

export default defineConfig({
  entry: ['src/index.tsx'],
  esbuildOptions(options) {
    options.legalComments = 'inline';
  },
  clean: true,
});
