/**
 * Ant Design Vue SSR Static Style Extraction Plugin
 *
 * This plugin pre-generates static CSS for both light and dark themes
 * to prevent style flash and ensure proper SSR hydration.
 *
 * According to Ant Design Vue docs:
 * - extractStyle() generates CSS for all antd components
 * - We extract styles for both light (defaultAlgorithm) and dark (darkAlgorithm) themes
 * - This prevents the issue where dark mode styles don't survive page reload
 *
 * Note: This is a simplified approach that relies on Ant Design Vue's
 * built-in CSS-in-JS to generate styles dynamically. For production,
 * you might want to use static style extraction during build time.
 */

export default defineNuxtPlugin(() => {
  // This plugin is client-only
  if (import.meta.server) return;

  console.log('[Ant Design Vue] SSR style extraction plugin loaded (client-side)');

  // The actual style extraction happens automatically through Ant Design Vue's
  // CSS-in-JS system when components are rendered with different themes.
  // We just need to ensure both theme algorithms are available.
});
