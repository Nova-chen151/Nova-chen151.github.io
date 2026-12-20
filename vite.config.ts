import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

/**
 * Ensures the built dist/index.html works seamlessly BOTH when double-clicked directly
 * via the local file:// protocol (no HTTP server required) AND when deployed to GitHub Pages:
 * - Converts the built bundle from ESM (blocked by CORS on file://) to classic IIFE with `defer`.
 * - Removes `crossorigin` from local `./assets/...` script and stylesheet tags.
 */
function fileProtocolCompatPlugin(): Plugin {
  return {
    name: 'file-protocol-compat',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(html) {
        return html
          .replace(
            /<script\s+type="module"\s+(?:crossorigin\s+)?src="(\.\/assets\/[^"]+)"><\/script>/g,
            '<script defer src="$1"></script>'
          )
          .replace(
            /<link\s+rel="stylesheet"\s+crossorigin\s+href="(\.\/assets\/[^"]+)">/g,
            '<link rel="stylesheet" href="$1">'
          );
      },
    },
  };
}

// Using relative base './' + classic IIFE bundle makes dist/index.html work seamlessly
// both when opened directly offline via file:// and on GitHub Pages (root or subpath).
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), fileProtocolCompatPlugin()],
  build: {
    modulePreload: false,
    rollupOptions: {
      output: {
        format: 'iife',
        inlineDynamicImports: true,
      },
    },
  },
});
