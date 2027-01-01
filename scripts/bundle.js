/* eslint-disable */
// Bundles a TypeScript entry point under src/ for Node and returns its exports.

const path = require('path');
const esbuild = require('esbuild');

const ROOT = path.resolve(__dirname, '..');

/**
 * @param {string} entry path relative to the repo root
 * @param {{ publicUrl?: string, resolveAsset?: (file: string) => string }} options
 *   resolveAsset maps an image's absolute path to the URL it is served from.
 */
module.exports = function bundle(entry, { publicUrl = '', resolveAsset = (f) => f } = {}) {
  const outfile = path.join(
    ROOT,
    'node_modules/.cache/poker-bti',
    `${path.basename(entry).replace(/\.tsx?$/, '')}.cjs`,
  );

  return esbuild
    .build({
      absWorkingDir: ROOT,
      entryPoints: [entry],
      outfile,
      bundle: true,
      platform: 'node',
      format: 'cjs',
      jsx: 'automatic',
      logLevel: 'warning',
      // Stylesheets that App imports in an effect, which never runs here.
      external: ['@fontsource/*'],
      define: {
        'process.env.NODE_ENV': '"production"',
        'process.env.PUBLIC_URL': JSON.stringify(publicUrl),
      },
      plugins: [
        {
          name: 'assets',
          setup(build) {
            build.onLoad({ filter: /\.(jpe?g|png|webp)$/ }, (args) => ({
              contents: `export default ${JSON.stringify(resolveAsset(args.path))}`,
              loader: 'js',
            }));
          },
        },
      ],
    })
    .then(() => {
      delete require.cache[outfile];
      return require(outfile);
    });
};
