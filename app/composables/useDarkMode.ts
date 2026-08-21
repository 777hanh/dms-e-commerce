import { useColorMode } from '@vueuse/core';
import { computed } from 'vue';

/**
 * Dark Mode Composable
 *
 * Provides a reactive dark mode state with automatic localStorage persistence
 * and CSS class management on the HTML element.
 *
 * Features:
 * - Automatic .dark class toggle on <html> element
 * - localStorage persistence (key: 'vueuse-color-scheme')
 * - No CSS flash on page reload
 * - Seamless integration with Tailwind CSS and Ant Design Vue
 * - Uses useColorMode for better SSR handling and smoother transitions
 *
 * Usage:
 * ```vue
 * <script setup>
 * import { useDarkMode } from '~/composables/useDarkMode'
 *
 * const { isDark, toggleDark } = useDarkMode()
 * </script>
 *
 * <template>
 *   <button @click="toggleDark()">
 *     {{ isDark ? '🌙 Dark' : '☀️ Light' }}
 *   </button>
 * </template>
 * ```
 */
export function useDarkMode() {
  /**
   * Reactive color mode state using useColorMode
   * - More robust than useDark for complex theming scenarios
   * - Better handles SSR and client-side hydration
   * - Prevents CSS-in-JS regeneration flash
   */
  const mode = useColorMode({
    // The CSS selector for the target element
    selector: 'html',

    // The attribute to modify (class, data-theme, etc.)
    attribute: 'class',

    // Define mode mappings: dark mode adds 'dark' class, light mode adds nothing
    modes: {
      dark: 'dark',
      light: '',
    },

    // localStorage key for persistence
    storageKey: 'vueuse-color-scheme',

    // Disable CSS transitions during theme switch to prevent flash
    disableTransition: true,

    // Emit value on change for better reactivity
    emitAuto: false,

    // Initial value if not set - explicitly 'light' for predictable fallback
    initialValue: 'light',
  });

  /**
   * Computed boolean for convenience (backwards compatible with useDark)
   */
  const isDark = computed(() => mode.value === 'dark');

  /**
   * Toggle function to switch between dark and light mode
   */
  const toggleDark = () => {
    mode.value = mode.value === 'dark' ? 'light' : 'dark';
  };

  return {
    isDark,
    toggleDark,
    mode, // Expose mode for advanced use cases
  };
}
