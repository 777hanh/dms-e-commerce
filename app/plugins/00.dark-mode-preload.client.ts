/**
 * Critical Dark Mode Preload Script
 *
 * This plugin MUST run first (00. prefix ensures it loads before other plugins).
 * It prevents Flash of Unstyled Content (FOUC) by applying the .dark class
 * IMMEDIATELY on page load, before Vue hydration or any other JavaScript.
 *
 * Why this is needed:
 * - useColorMode applies .dark class during Vue hydration (too late)
 * - CSS variables are read before .dark class is applied
 * - Ant Design components render with light theme, then flash to dark
 *
 * This script:
 * - Runs synchronously on plugin initialization (blocking)
 * - Reads localStorage directly (same key as useColorMode)
 * - Applies .dark class to HTML element immediately
 * - Prevents any visual flash during page reload
 */

export default defineNuxtPlugin({
  name: 'dark-mode-preload',
  // Run this plugin first, before any other plugins
  enforce: 'pre',
  setup() {
    // Only run on client-side
    if (import.meta.server) return;

    // Storage key must match useColorMode configuration
    const storageKey = 'vueuse-color-scheme';

    try {
      // Read theme preference from localStorage
      const savedTheme = localStorage.getItem(storageKey);

      // If dark mode is preferred, apply it IMMEDIATELY
      if (savedTheme === 'dark') {
        // Apply dark class to HTML element
        document.documentElement.classList.add('dark');
      } else if (savedTheme === 'light') {
        // Ensure dark class is removed (in case it was added by SSR or previous load)
        document.documentElement.classList.remove('dark');
      }
      // If no preference saved, default to light (no action needed)
    } catch (error) {
      // localStorage might not be available (private browsing, etc.)
      // Fail silently - default to light mode
      console.warn('[Dark Mode Preload] localStorage not accessible:', error);
    }
  },
});
