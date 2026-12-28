import { defineConfig } from 'tsdown'

export default defineConfig({
  entry: ['src/index.ts'],
  outDir: 'dist',
  format: ['esm', 'cjs'],
  deps: { neverBundle: true },
  minify: { mangle: false, codegen: { removeWhitespace: false } },
  sourcemap: true,
  outputOptions: { sourcemapExcludeSources: true },
  fixedExtension: false,
  dts: true
})
