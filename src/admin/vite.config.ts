import { mergeConfig, type UserConfig } from 'vite';

/**
 * Parent Next.js workspace has postcss.config.mjs + Tailwind v3.
 * Inline PostCSS config stops Vite from walking up and breaking admin CSS.
 */
export default (config: UserConfig) => {
  return mergeConfig(config, {
    css: {
      postcss: {
        plugins: [],
      },
    },
  });
};
