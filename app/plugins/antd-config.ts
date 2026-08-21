import { defineNuxtPlugin } from '#app';

/**
 * Nuxt Plugin: Ant Design Vue Configuration
 *
 * Note: Theme configuration is now handled dynamically via the useAntdTheme()
 * composable in app.vue, which creates a reactive connection to CSS variables
 * in main.css. This ensures the theme automatically updates when CSS changes.
 */
export default defineNuxtPlugin(() => {
  // Plugin reserved for future Ant Design Vue global configurations
  // Theme is now managed dynamically via composables
});
