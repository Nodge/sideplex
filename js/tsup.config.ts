import { defineConfig } from 'tsup';

export default defineConfig({
    entry: ['src/index.ts'],
    format: 'cjs',
    target: 'es2020',
    splitting: false,
    dts: true,
    sourcemap: true,
    clean: true,
    treeshake: true,
    env: {
        NODE_ENV: 'production',
    },
});
