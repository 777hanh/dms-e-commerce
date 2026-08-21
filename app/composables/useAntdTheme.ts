import type { ThemeConfig } from 'ant-design-vue/es/config-provider/context';
import { theme } from 'ant-design-vue';
import { computed, type ComputedRef } from 'vue';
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
export function useAntdTheme(): {
	antdTheme: ComputedRef<ThemeConfig>;
	themeProviderKey: ComputedRef<string>;
} {
	// Get reactive CSS variables from :root
	const colors = useCssVariables();
	// Get dark mode state
	const { isDark } = useDarkMode();

	// Create computed theme configuration that updates when CSS variables change or dark mode toggles
	const antdTheme = computed<ThemeConfig>(() => {
		const getCol = (refVar: any, lightVal: string, darkVal: string) => {
			// Nếu client đã mount thì lấy giá trị từ refVar
			// Nếu chưa mount thì lấy fallback dựa vào isDark để lúc SSR tránh hydration mismatch

			return refVar.value ? refVar.value : isDark.value ? darkVal : lightVal;
		};

		return {
			// Apply dark algorithm when in dark mode, default algorithm for light mode
			// Note: Using defaultAlgorithm instead of compactAlgorithm for better light mode consistency
			algorithm: isDark.value ? theme.darkAlgorithm : theme.defaultAlgorithm,

			token: {
				// Primary Colors - Using Blue-600 as primary brand color
				colorPrimary: getCol(colors.primaryBlue600, '#2563eb', '#60a5fa'),
				colorPrimaryBg: getCol(colors.primaryBlue50, '#eff6ff', '#172554'),
				colorPrimaryBgHover: getCol(colors.primaryBlue100, '#dbeafe', '#1e3a8a'),
				colorPrimaryBorder: getCol(colors.primaryBlue300, '#93c5fd', '#1d4ed8'),
				colorPrimaryBorderHover: getCol(colors.primaryBlue400, '#60a5fa', '#2563eb'),
				colorPrimaryHover: getCol(colors.primaryBlue500, '#3b82f6', '#3b82f6'),
				colorPrimaryActive: getCol(colors.primaryBlue700, '#1d4ed8', '#93c5fd'),
				colorPrimaryTextHover: getCol(colors.primaryBlue500, '#3b82f6', '#3b82f6'),
				colorPrimaryText: getCol(colors.primaryBlue600, '#2563eb', '#60a5fa'),
				colorPrimaryTextActive: getCol(colors.primaryBlue700, '#1d4ed8', '#93c5fd'),

				// Success Colors - Using Green scale
				colorSuccess: getCol(colors.primaryGreen600, '#16a34a', '#4ade80'),
				colorSuccessBg: getCol(colors.primaryGreen50, '#f0fdf4', '#052e16'),
				colorSuccessBgHover: getCol(colors.primaryGreen100, '#dcfce7', '#14532d'),
				colorSuccessBorder: getCol(colors.primaryGreen300, '#86efac', '#15803d'),
				colorSuccessBorderHover: getCol(colors.primaryGreen400, '#4ade80', '#16a34a'),
				colorSuccessHover: getCol(colors.primaryGreen500, '#22c55e', '#22c55e'),
				colorSuccessActive: getCol(colors.primaryGreen700, '#15803d', '#86efac'),
				colorSuccessTextHover: getCol(colors.primaryGreen500, '#22c55e', '#22c55e'),
				colorSuccessText: getCol(colors.primaryGreen600, '#16a34a', '#4ade80'),
				colorSuccessTextActive: getCol(colors.primaryGreen700, '#15803d', '#86efac'),

				// Warning Colors - Using Orange scale
				colorWarning: getCol(colors.primaryOrange600, '#d97706', '#fbbf24'),
				colorWarningBg: getCol(colors.primaryOrange50, '#fffbeb', '#451a03'),
				colorWarningBgHover: getCol(colors.primaryOrange100, '#fef3c7', '#78350f'),
				colorWarningBorder: getCol(colors.primaryOrange300, '#fcd34d', '#b45309'),
				colorWarningBorderHover: getCol(colors.primaryOrange400, '#fbbf24', '#d97706'),
				colorWarningHover: getCol(colors.primaryOrange500, '#f59e0b', '#f59e0b'),
				colorWarningActive: getCol(colors.primaryOrange700, '#b45309', '#fcd34d'),
				colorWarningTextHover: getCol(colors.primaryOrange500, '#f59e0b', '#f59e0b'),
				colorWarningText: getCol(colors.primaryOrange600, '#d97706', '#fbbf24'),
				colorWarningTextActive: getCol(colors.primaryOrange700, '#b45309', '#fcd34d'),

				// Error Colors - Using Red scale
				colorError: getCol(colors.primaryRed600, '#dc2626', '#f87171'),
				colorErrorBg: getCol(colors.primaryRed50, '#fef2f2', '#450a0a'),
				colorErrorBgHover: getCol(colors.primaryRed100, '#fee2e2', '#7f1d1d'),
				colorErrorBorder: getCol(colors.primaryRed300, '#fca5a5', '#b91c1c'),
				colorErrorBorderHover: getCol(colors.primaryRed400, '#f87171', '#dc2626'),
				colorErrorHover: getCol(colors.primaryRed500, '#ef4444', '#ef4444'),
				colorErrorActive: getCol(colors.primaryRed700, '#b91c1c', '#fca5a5'),
				colorErrorTextHover: getCol(colors.primaryRed500, '#ef4444', '#ef4444'),
				colorErrorText: getCol(colors.primaryRed600, '#dc2626', '#f87171'),
				colorErrorTextActive: getCol(colors.primaryRed700, '#b91c1c', '#fca5a5'),

				// Info Colors - Using Cyan scale
				colorInfo: getCol(colors.secondaryCyan600, '#0891b2', '#22d3ee'),
				colorInfoBg: getCol(colors.secondaryCyan50, '#ecfeff', '#083344'),
				colorInfoBgHover: getCol(colors.secondaryCyan100, '#cffafe', '#164e63'),
				colorInfoBorder: getCol(colors.secondaryCyan300, '#67e8f9', '#0e7490'),
				colorInfoBorderHover: getCol(colors.secondaryCyan400, '#22d3ee', '#0891b2'),
				colorInfoHover: getCol(colors.secondaryCyan500, '#06b6d4', '#06b6d4'),
				colorInfoActive: getCol(colors.secondaryCyan700, '#0e7490', '#67e8f9'),
				colorInfoTextHover: getCol(colors.secondaryCyan500, '#06b6d4', '#06b6d4'),
				colorInfoText: getCol(colors.secondaryCyan600, '#0891b2', '#22d3ee'),
				colorInfoTextActive: getCol(colors.secondaryCyan700, '#0e7490', '#67e8f9'),

				// Link Colors
				colorLink: getCol(colors.primaryBlue600, '#2563eb', '#60a5fa'),
				colorLinkHover: getCol(colors.primaryBlue500, '#3b82f6', '#3b82f6'),
				colorLinkActive: getCol(colors.primaryBlue700, '#1d4ed8', '#93c5fd'),

				// Text Colors - Using Gray scale
				colorText: getCol(colors.primaryGray800, '#1f2937', '#e5e7eb'),
				colorTextSecondary: getCol(colors.primaryGray600, '#4b5563', '#9ca3af'),
				colorTextTertiary: getCol(colors.primaryGray500, '#6b7280', '#6b7280'),
				colorTextQuaternary: getCol(colors.primaryGray400, '#9ca3af', '#4b5563'),
				colorTextDescription: getCol(colors.primaryGray500, '#6b7280', '#6b7280'),
				colorTextLabel: getCol(colors.primaryGray700, '#374151', '#d1d5db'),
				colorTextHeading: getCol(colors.primaryGray900, '#111827', '#f3f4f6'),
				colorTextDisabled: getCol(colors.primaryGray400, '#9ca3af', '#4b5563'),
				colorTextPlaceholder: getCol(colors.primaryGray400, '#9ca3af', '#4b5563'),

				// Background Colors
				colorBgLayout: getCol(colors.primaryGray50, '#f9fafb', '#030712'),
				colorBgContainer: getCol(colors.primaryWhite, '#ffffff', '#0a0a0a'),
				colorBgElevated: getCol(colors.primaryWhite, '#ffffff', '#0a0a0a'),
				colorBgSpotlight: getCol(colors.primaryWhite, '#ffffff', '#0a0a0a'),

				// Border Colors
				colorBorder: getCol(colors.primaryGray200, '#e5e7eb', '#1f2937'),
				colorBorderSecondary: getCol(colors.primaryGray100, '#f3f4f6', '#111827'),
				colorBorderBg: getCol(colors.primaryGray100, '#f3f4f6', '#111827'),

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
		};
	});

	// With hashed:false, remount when light/dark switches to clear style cache
	const themeProviderKey = computed(() => (isDark.value ? 'dark' : 'light'));

	return { antdTheme, themeProviderKey };
}
