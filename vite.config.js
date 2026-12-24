import { defineConfig } from 'vite'
import { existsSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import tailwindcss from '@tailwindcss/vite';
import laravel from 'laravel-vite-plugin'
import { wordpressPlugin, wordpressThemeJson } from '@roots/vite-plugin';

// Every block's style.css and editor-style.css is its own entry, so WordPress
// can load it with the block (see App\Providers\BlockServiceProvider).
const blockStyles = readdirSync(resolve(import.meta.dirname, 'resources/scripts/blocks'), { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .flatMap(({ name }) => [
    `resources/scripts/blocks/${name}/style.css`,
    `resources/scripts/blocks/${name}/editor-style.css`,
  ])
  .filter((file) => existsSync(resolve(import.meta.dirname, file)));

// Set APP_URL if it doesn't exist for Laravel Vite plugin
if (! process.env.APP_URL) {
  process.env.APP_URL = 'https://flowcraftanalytics.lndo.site';
}

export default defineConfig({
  base: '/app/themes/sage/public/build/',
  plugins: [
    tailwindcss(),
    laravel({
      input: [
        'resources/css/app.css',
        'resources/scripts/app.js',
        'resources/css/editor.css',
        'resources/scripts/editor.js',
        ...blockStyles,
      ],
      refresh: true,
      assets: ['resources/images/**', 'resources/fonts/**'],
    }),

    wordpressPlugin(),

    // Generate the theme.json file in the public/build/assets directory
    // based on the Tailwind config and the theme.json file from base theme folder
    wordpressThemeJson({
      disableTailwindColors: false,
      disableTailwindFonts: false,
      disableTailwindFontSizes: false,
      disableTailwindBorderRadius: false,
    }),
  ],
  resolve: {
    alias: {
      '@scripts': resolve(import.meta.dirname, 'resources/scripts'),
      '@styles': resolve(import.meta.dirname, 'resources/css'),
      '@fonts': resolve(import.meta.dirname, 'resources/fonts'),
      '@images': resolve(import.meta.dirname, 'resources/images'),
    },
  },
})
