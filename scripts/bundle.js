/* eslint-disable */
// Bundles a TypeScript entry point under src/ for Node and returns its exports.

const path = require('path');
const esbuild = require('esbuild');

const ROOT = path.resolve(__dirname, '..');

/**
 * @param {string} entry path relative to the repo root
 * @param {{ publicUrl?: string, resolveAsset?: (file: string) => string }} options
 *   resolveAsset maps an image filename to the URL it is served from.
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
      define: {
        'process.env.NODE_ENV': '"production"',
        'process.env.PUBLIC_URL': JSON.stringify(publicUrl),
      },
      plugins: [
        {
          name: 'assets',
          setup(build) {
            // asset-manifest.json is keyed by filename alone.
            const seen = new Map();
            build.onLoad({ filter: /\.(jpe?g|png|webp)$/ }, ({ path: file }) => {
              const name = path.basename(file);
              if (seen.has(name) && seen.get(name) !== file) {
                throw new Error(`${file} and ${seen.get(name)} need distinct filenames`);
              }
              seen.set(name, file);
              return {
                contents: `export default ${JSON.stringify(resolveAsset(name))}`,
                loader: 'js',
              };
            });
          },
        },
      ],
    })
    .then(() => {
      delete require.cache[outfile];
      return require(outfile);
    });
};
