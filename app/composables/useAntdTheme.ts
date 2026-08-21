import type { ThemeConfig } from 'ant-design-vue/es/config-provider/context';
import { theme } from 'ant-design-vue';
import { computed } from 'vue';
import { useCssVariables } from './useCssVariables';
import { useDarkMode } from './useDarkMode';

/**
 * Dynamic Ant Design Vue Theme Configuration
 *
 * This composable creates a reactive theme configuration that automatically
 * syncs with CSS custom properties defined in main.css and responds to
 * dark/light mode changes.
 *
 * Features:
 * - Automatic dark/light mode algorithm switching
 * - CSS variable synchronization
 * - Seamless integration with Tailwind CSS dark mode
 *
 * Usage:
 * ```vue
 * <script setup>
 * import { useAntdTheme } from '~/composables/useAntdTheme'
 *
 * const antdTheme = useAntdTheme()
 * </script>
 *
 * <template>
 *   <a-config-provider :theme="antdTheme">
 *     <NuxtPage />
 *   </a-config-provider>
 * </template>
 * ```
 */
export function useAntdTheme() {
  // Get reactive CSS variables from :root
  const colors = useCssVariables();

  // Get dark mode state
  const { isDark } = useDarkMode();

  // Create computed theme configuration that updates when CSS variables change or dark mode toggles
  const antdTheme = computed<ThemeConfig>(() => ({
    // Apply dark algorithm when in dark mode, default algorithm for light mode
    // Note: Using defaultAlgorithm instead of compactAlgorithm for better light mode consistency
    algorithm: isDark.value ? theme.darkAlgorithm : theme.defaultAlgorithm,

    token: {
      // Primary Colors - Using Blue-600 as primary brand color
      colorPrimary: colors.primaryBlue600.value || '#2563eb',
      colorPrimaryBg: colors.primaryBlue50.value || '#eff6ff',
      colorPrimaryBgHover: colors.primaryBlue100.value || '#dbeafe',
      colorPrimaryBorder: colors.primaryBlue300.value || '#93c5fd',
      colorPrimaryBorderHover: colors.primaryBlue400.value || '#60a5fa',
      colorPrimaryHover: colors.primaryBlue500.value || '#3b82f6',
      colorPrimaryActive: colors.primaryBlue700.value || '#1d4ed8',
      colorPrimaryTextHover: colors.primaryBlue500.value || '#3b82f6',
      colorPrimaryText: colors.primaryBlue600.value || '#2563eb',
      colorPrimaryTextActive: colors.primaryBlue700.value || '#1d4ed8',

      // Success Colors - Using Green scale
      colorSuccess: colors.primaryGreen600.value || '#16a34a',
      colorSuccessBg: colors.primaryGreen50.value || '#f0fdf4',
      colorSuccessBgHover: colors.primaryGreen100.value || '#dcfce7',
      colorSuccessBorder: colors.primaryGreen300.value || '#86efac',
      colorSuccessBorderHover: colors.primaryGreen400.value || '#4ade80',
      colorSuccessHover: colors.primaryGreen500.value || '#22c55e',
      colorSuccessActive: colors.primaryGreen700.value || '#15803d',
      colorSuccessTextHover: colors.primaryGreen500.value || '#22c55e',
      colorSuccessText: colors.primaryGreen600.value || '#16a34a',
      colorSuccessTextActive: colors.primaryGreen700.value || '#15803d',

      // Warning Colors - Using Orange scale
      colorWarning: colors.primaryOrange600.value || '#d97706',
      colorWarningBg: colors.primaryOrange50.value || '#fffbeb',
      colorWarningBgHover: colors.primaryOrange100.value || '#fef3c7',
      colorWarningBorder: colors.primaryOrange300.value || '#fcd34d',
      colorWarningBorderHover: colors.primaryOrange400.value || '#fbbf24',
      colorWarningHover: colors.primaryOrange500.value || '#f59e0b',
      colorWarningActive: colors.primaryOrange700.value || '#b45309',
      colorWarningTextHover: colors.primaryOrange500.value || '#f59e0b',
      colorWarningText: colors.primaryOrange600.value || '#d97706',
      colorWarningTextActive: colors.primaryOrange700.value || '#b45309',

      // Error Colors - Using Red scale
      colorError: colors.primaryRed600.value || '#dc2626',
      colorErrorBg: colors.primaryRed50.value || '#fef2f2',
      colorErrorBgHover: colors.primaryRed100.value || '#fee2e2',
      colorErrorBorder: colors.primaryRed300.value || '#fca5a5',
      colorErrorBorderHover: colors.primaryRed400.value || '#f87171',
      colorErrorHover: colors.primaryRed500.value || '#ef4444',
      colorErrorActive: colors.primaryRed700.value || '#b91c1c',
      colorErrorTextHover: colors.primaryRed500.value || '#ef4444',
      colorErrorText: colors.primaryRed600.value || '#dc2626',
      colorErrorTextActive: colors.primaryRed700.value || '#b91c1c',

      // Info Colors - Using Cyan scale
      colorInfo: colors.secondaryCyan600.value || '#0891b2',
      colorInfoBg: colors.secondaryCyan50.value || '#ecfeff',
      colorInfoBgHover: colors.secondaryCyan100.value || '#cffafe',
      colorInfoBorder: colors.secondaryCyan300.value || '#67e8f9',
      colorInfoBorderHover: colors.secondaryCyan400.value || '#22d3ee',
      colorInfoHover: colors.secondaryCyan500.value || '#06b6d4',
      colorInfoActive: colors.secondaryCyan700.value || '#0e7490',
      colorInfoTextHover: colors.secondaryCyan500.value || '#06b6d4',
      colorInfoText: colors.secondaryCyan600.value || '#0891b2',
      colorInfoTextActive: colors.secondaryCyan700.value || '#0e7490',

      // Link Colors
      colorLink: colors.primaryBlue600.value || '#2563eb',
      colorLinkHover: colors.primaryBlue500.value || '#3b82f6',
      colorLinkActive: colors.primaryBlue700.value || '#1d4ed8',

      // Text Colors - Using Gray scale
      colorText: colors.primaryGray800.value || '#1f2937',
      colorTextSecondary: colors.primaryGray600.value || '#4b5563',
      colorTextTertiary: colors.primaryGray500.value || '#6b7280',
      colorTextQuaternary: colors.primaryGray400.value || '#9ca3af',
      colorTextDescription: colors.primaryGray500.value || '#6b7280',
      colorTextLabel: colors.primaryGray700.value || '#374151',
      colorTextHeading: colors.primaryGray900.value || '#111827',
      colorTextDisabled: colors.primaryGray400.value || '#9ca3af',
      colorTextPlaceholder: colors.primaryGray400.value || '#9ca3af',

      // Background Colors
      colorBgLayout: colors.primaryGray50.value || '#f9fafb',
      colorBgContainer: colors.primaryWhite.value || '#ffffff',
      colorBgElevated: colors.primaryWhite.value || '#ffffff',
      colorBgSpotlight: colors.primaryWhite.value || '#ffffff',

      // Border Colors
      colorBorder: colors.primaryGray200.value || '#e5e7eb',
      colorBorderSecondary: colors.primaryGray100.value || '#f3f4f6',
      colorBorderBg: colors.primaryGray100.value || '#f3f4f6',

      // Border Radius - Matching project border radius tokens
      borderRadius: 4,
      borderRadiusLG: 8,
      borderRadiusSM: 2,
      borderRadiusXS: 2,

      // Typography - Matching project font sizes
      fontSize: 14,
      fontSizeSM: 12,
      fontSizeLG: 16,
      fontSizeXL: 20,
      fontSizeHeading1: 48,
      fontSizeHeading2: 36,
      fontSizeHeading3: 30,
      fontSizeHeading4: 24,
      fontSizeHeading5: 20,

      // Font Weight
      fontWeightStrong: 600,

      // Line Heights
      lineHeight: 1.5714,
      lineHeightLG: 1.5,
      lineHeightSM: 1.66,
      lineHeightHeading1: 1.2,
      lineHeightHeading2: 1.3,
      lineHeightHeading3: 1.3,
      lineHeightHeading4: 1.4,
      lineHeightHeading5: 1.5,

      // Spacing
      padding: 16,
      paddingSM: 12,
      paddingLG: 24,
      paddingXL: 32,
      paddingXS: 8,
      paddingXXS: 4,

      margin: 16,
      marginSM: 12,
      marginLG: 24,
      marginXL: 32,
      marginXS: 8,
      marginXXS: 4,

      // Control Heights
      controlHeight: 32,
      controlHeightLG: 40,
      controlHeightSM: 24,
      controlHeightXS: 16,

      // Motion
      motionUnit: 0.1,
      motionBase: 0,
      motionEaseInOut: 'cubic-bezier(0.645, 0.045, 0.355, 1)',
      motionEaseOut: 'cubic-bezier(0.215, 0.61, 0.355, 1)',

      // Z-Index
      zIndexBase: 0,
      zIndexPopupBase: 1000,
    },

    // Component-specific customizations (optional)
    components: {
      Button: {
        borderRadius: 4,
      },
      Input: {
        borderRadius: 4,
      },
      Select: {
        borderRadius: 4,
      },
      Card: {
        borderRadiusLG: 8,
      },
      Modal: {
        borderRadiusLG: 8,
      },
    },
  }));

  return antdTheme;
}
