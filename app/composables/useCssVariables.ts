import { ref, watch, nextTick, onMounted, type Ref } from 'vue';
import { useDarkMode } from './useDarkMode';

/**
 * Composable to read CSS custom properties from :root element
 * This creates a reactive connection between main.css variables and the application
 *
 * SSR-Safe: Returns empty strings during server-side rendering
 * Dark Mode Reactive: Automatically updates when dark mode toggles
 *
 * Implementation:
 * - Uses ref() to store CSS variable values
 * - Watches isDark changes with proper timing (flush: 'post')
 * - Uses nextTick() to wait for DOM updates before reading styles
 * - Read-only (never writes inline styles to element.style)
 * - Lets CSS classes (:root and .dark) control actual values
 *
 * FOUC Fix:
 * - Initializes refs with empty strings to prevent reading stale values
 * - Uses onMounted + nextTick + requestAnimationFrame for proper timing
 * - Ensures .dark class CSS is computed before reading values
 *
 * Usage:
 * ```ts
 * const colors = useCssVariables()
 * console.log(colors.primaryBlue600.value) // '#2563eb' or '#60a5fa' depending on dark mode
 * ```
 */
export function useCssVariables() {
  // Get dark mode state to watch for changes
  const { isDark } = useDarkMode();

  // Helper function to read a CSS variable from the DOM
  const getCssVarValue = (variableName: string): string => {
    // SSR safety check
    if (typeof window === 'undefined' || typeof document === 'undefined') {
      return '';
    }

    // Read the current computed value from the DOM
    // This respects :root and .dark CSS rules
    return getComputedStyle(document.documentElement).getPropertyValue(variableName).trim();
  };

  // Helper function to create a reactive CSS variable ref
  const createCssVarRef = (variableName: string): Ref<string> => {
    // Initialize with empty string to prevent reading stale values
    // Values will be populated after CSS is fully computed
    return ref('');
  };

  // Helper function to update a CSS variable ref
  const updateCssVarRef = (varRef: Ref<string>, variableName: string): void => {
    varRef.value = getCssVarValue(variableName);
  };

  // Primary Colors - Blue Scale
  const primaryBlue50 = createCssVarRef('--colors-primary-blue-50');
  const primaryBlue100 = createCssVarRef('--colors-primary-blue-100');
  const primaryBlue200 = createCssVarRef('--colors-primary-blue-200');
  const primaryBlue300 = createCssVarRef('--colors-primary-blue-300');
  const primaryBlue400 = createCssVarRef('--colors-primary-blue-400');
  const primaryBlue500 = createCssVarRef('--colors-primary-blue-500');
  const primaryBlue600 = createCssVarRef('--colors-primary-blue-600');
  const primaryBlue700 = createCssVarRef('--colors-primary-blue-700');
  const primaryBlue800 = createCssVarRef('--colors-primary-blue-800');
  const primaryBlue900 = createCssVarRef('--colors-primary-blue-900');

  // Primary Colors - Green Scale
  const primaryGreen50 = createCssVarRef('--colors-primary-green-50');
  const primaryGreen100 = createCssVarRef('--colors-primary-green-100');
  const primaryGreen300 = createCssVarRef('--colors-primary-green-300');
  const primaryGreen400 = createCssVarRef('--colors-primary-green-400');
  const primaryGreen500 = createCssVarRef('--colors-primary-green-500');
  const primaryGreen600 = createCssVarRef('--colors-primary-green-600');
  const primaryGreen700 = createCssVarRef('--colors-primary-green-700');

  // Primary Colors - Orange Scale
  const primaryOrange50 = createCssVarRef('--colors-primary-orange-50');
  const primaryOrange100 = createCssVarRef('--colors-primary-orange-100');
  const primaryOrange300 = createCssVarRef('--colors-primary-orange-300');
  const primaryOrange400 = createCssVarRef('--colors-primary-orange-400');
  const primaryOrange500 = createCssVarRef('--colors-primary-orange-500');
  const primaryOrange600 = createCssVarRef('--colors-primary-orange-600');
  const primaryOrange700 = createCssVarRef('--colors-primary-orange-700');

  // Primary Colors - Red Scale
  const primaryRed50 = createCssVarRef('--colors-primary-red-50');
  const primaryRed100 = createCssVarRef('--colors-primary-red-100');
  const primaryRed300 = createCssVarRef('--colors-primary-red-300');
  const primaryRed400 = createCssVarRef('--colors-primary-red-400');
  const primaryRed500 = createCssVarRef('--colors-primary-red-500');
  const primaryRed600 = createCssVarRef('--colors-primary-red-600');
  const primaryRed700 = createCssVarRef('--colors-primary-red-700');

  // Primary Colors - Gray Scale
  const primaryGray50 = createCssVarRef('--colors-primary-gray-50');
  const primaryGray100 = createCssVarRef('--colors-primary-gray-100');
  const primaryGray200 = createCssVarRef('--colors-primary-gray-200');
  const primaryGray400 = createCssVarRef('--colors-primary-gray-400');
  const primaryGray500 = createCssVarRef('--colors-primary-gray-500');
  const primaryGray600 = createCssVarRef('--colors-primary-gray-600');
  const primaryGray700 = createCssVarRef('--colors-primary-gray-700');
  const primaryGray800 = createCssVarRef('--colors-primary-gray-800');
  const primaryGray900 = createCssVarRef('--colors-primary-gray-900');

  // Secondary Colors - Cyan Scale
  const secondaryCyan50 = createCssVarRef('--colors-secondary-cyan-50');
  const secondaryCyan100 = createCssVarRef('--colors-secondary-cyan-100');
  const secondaryCyan300 = createCssVarRef('--colors-secondary-cyan-300');
  const secondaryCyan400 = createCssVarRef('--colors-secondary-cyan-400');
  const secondaryCyan500 = createCssVarRef('--colors-secondary-cyan-500');
  const secondaryCyan600 = createCssVarRef('--colors-secondary-cyan-600');
  const secondaryCyan700 = createCssVarRef('--colors-secondary-cyan-700');

  // White & Black
  const primaryWhite = createCssVarRef('--colors-primary-white');
  const primaryBlack = createCssVarRef('--colors-primary-black');

  // Helper function to update all CSS variable refs
  const updateAllCssVars = () => {
    // Primary Colors - Blue Scale
    updateCssVarRef(primaryBlue50, '--colors-primary-blue-50');
    updateCssVarRef(primaryBlue100, '--colors-primary-blue-100');
    updateCssVarRef(primaryBlue200, '--colors-primary-blue-200');
    updateCssVarRef(primaryBlue300, '--colors-primary-blue-300');
    updateCssVarRef(primaryBlue400, '--colors-primary-blue-400');
    updateCssVarRef(primaryBlue500, '--colors-primary-blue-500');
    updateCssVarRef(primaryBlue600, '--colors-primary-blue-600');
    updateCssVarRef(primaryBlue700, '--colors-primary-blue-700');
    updateCssVarRef(primaryBlue800, '--colors-primary-blue-800');
    updateCssVarRef(primaryBlue900, '--colors-primary-blue-900');

    // Primary Colors - Green Scale
    updateCssVarRef(primaryGreen50, '--colors-primary-green-50');
    updateCssVarRef(primaryGreen100, '--colors-primary-green-100');
    updateCssVarRef(primaryGreen300, '--colors-primary-green-300');
    updateCssVarRef(primaryGreen400, '--colors-primary-green-400');
    updateCssVarRef(primaryGreen500, '--colors-primary-green-500');
    updateCssVarRef(primaryGreen600, '--colors-primary-green-600');
    updateCssVarRef(primaryGreen700, '--colors-primary-green-700');

    // Primary Colors - Orange Scale
    updateCssVarRef(primaryOrange50, '--colors-primary-orange-50');
    updateCssVarRef(primaryOrange100, '--colors-primary-orange-100');
    updateCssVarRef(primaryOrange300, '--colors-primary-orange-300');
    updateCssVarRef(primaryOrange400, '--colors-primary-orange-400');
    updateCssVarRef(primaryOrange500, '--colors-primary-orange-500');
    updateCssVarRef(primaryOrange600, '--colors-primary-orange-600');
    updateCssVarRef(primaryOrange700, '--colors-primary-orange-700');

    // Primary Colors - Red Scale
    updateCssVarRef(primaryRed50, '--colors-primary-red-50');
    updateCssVarRef(primaryRed100, '--colors-primary-red-100');
    updateCssVarRef(primaryRed300, '--colors-primary-red-300');
    updateCssVarRef(primaryRed400, '--colors-primary-red-400');
    updateCssVarRef(primaryRed500, '--colors-primary-red-500');
    updateCssVarRef(primaryRed600, '--colors-primary-red-600');
    updateCssVarRef(primaryRed700, '--colors-primary-red-700');

    // Primary Colors - Gray Scale
    updateCssVarRef(primaryGray50, '--colors-primary-gray-50');
    updateCssVarRef(primaryGray100, '--colors-primary-gray-100');
    updateCssVarRef(primaryGray200, '--colors-primary-gray-200');
    updateCssVarRef(primaryGray400, '--colors-primary-gray-400');
    updateCssVarRef(primaryGray500, '--colors-primary-gray-500');
    updateCssVarRef(primaryGray600, '--colors-primary-gray-600');
    updateCssVarRef(primaryGray700, '--colors-primary-gray-700');
    updateCssVarRef(primaryGray800, '--colors-primary-gray-800');
    updateCssVarRef(primaryGray900, '--colors-primary-gray-900');

    // Secondary Colors - Cyan Scale
    updateCssVarRef(secondaryCyan50, '--colors-secondary-cyan-50');
    updateCssVarRef(secondaryCyan100, '--colors-secondary-cyan-100');
    updateCssVarRef(secondaryCyan300, '--colors-secondary-cyan-300');
    updateCssVarRef(secondaryCyan400, '--colors-secondary-cyan-400');
    updateCssVarRef(secondaryCyan500, '--colors-secondary-cyan-500');
    updateCssVarRef(secondaryCyan600, '--colors-secondary-cyan-600');
    updateCssVarRef(secondaryCyan700, '--colors-secondary-cyan-700');

    // White & Black
    updateCssVarRef(primaryWhite, '--colors-primary-white');
    updateCssVarRef(primaryBlack, '--colors-primary-black');
  };

  // Initialize CSS variables on mount with proper timing
  // This ensures .dark class CSS is computed before reading values
  if (typeof window !== 'undefined') {
    onMounted(async () => {
      // Wait for Vue to finish mounting and updating DOM
      await nextTick();

      // Wait for browser to compute CSS (critical for .dark class styles)
      await new Promise((resolve) => requestAnimationFrame(resolve));

      // Now read all CSS variables with correct values
      updateAllCssVars();
    });

    // Watch for dark mode changes and update all CSS variables
    // Use flush: 'post' to ensure DOM updates (class changes) happen first
    watch(
      isDark,
      async () => {
        // Wait for next tick to ensure .dark class has been applied to DOM
        await nextTick();

        // Wait one more frame to ensure CSS has been computed
        await new Promise((resolve) => requestAnimationFrame(resolve));

        // Now update all refs with the new computed values
        updateAllCssVars();
      },
      { flush: 'post' } // Run after DOM updates
    );
  }

  return {
    // Primary Colors - Blue
    primaryBlue50,
    primaryBlue100,
    primaryBlue200,
    primaryBlue300,
    primaryBlue400,
    primaryBlue500,
    primaryBlue600,
    primaryBlue700,
    primaryBlue800,
    primaryBlue900,

    // Primary Colors - Green
    primaryGreen50,
    primaryGreen100,
    primaryGreen300,
    primaryGreen400,
    primaryGreen500,
    primaryGreen600,
    primaryGreen700,

    // Primary Colors - Orange
    primaryOrange50,
    primaryOrange100,
    primaryOrange300,
    primaryOrange400,
    primaryOrange500,
    primaryOrange600,
    primaryOrange700,

    // Primary Colors - Red
    primaryRed50,
    primaryRed100,
    primaryRed300,
    primaryRed400,
    primaryRed500,
    primaryRed600,
    primaryRed700,

    // Primary Colors - Gray
    primaryGray50,
    primaryGray100,
    primaryGray200,
    primaryGray400,
    primaryGray500,
    primaryGray600,
    primaryGray700,
    primaryGray800,
    primaryGray900,

    // Secondary Colors - Cyan
    secondaryCyan50,
    secondaryCyan100,
    secondaryCyan300,
    secondaryCyan400,
    secondaryCyan500,
    secondaryCyan600,
    secondaryCyan700,

    // Base Colors
    primaryWhite,
    primaryBlack,
  };
}

/**
 * Helper type for CSS variable values
 */
export type CssVariables = ReturnType<typeof useCssVariables>;
