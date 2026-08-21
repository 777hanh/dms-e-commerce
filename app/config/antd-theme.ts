import type { ThemeConfig } from 'ant-design-vue/es/config-provider/context';

/**
 * Ant Design Vue Theme Configuration
 * Maps project color system to Ant Design design tokens
 */
export const antdTheme: ThemeConfig = {
	token: {
		// Primary Colors - Using Blue-600 as primary brand color
		colorPrimary: 'var(--colors-blue-600)',
		colorPrimaryBg: 'var(--colors-blue-50)', // blue-50
		colorPrimaryBgHover: 'var(--colors-blue-100)', // blue-100
		colorPrimaryBorder: 'var(--colors-blue-300)', // blue-300
		colorPrimaryBorderHover: 'var(--colors-blue-400)', // blue-400
		colorPrimaryHover: 'var(--colors-blue-500)', // blue-500
		colorPrimaryActive: 'var(--colors-blue-700)', // blue-700
		colorPrimaryTextHover: 'var(--colors-blue-500)', // blue-500
		colorPrimaryText: 'var(--colors-blue-600)', // blue-600
		colorPrimaryTextActive: 'var(--colors-blue-700)', // blue-700

		// Success Colors - Using Green scale
		colorSuccess: 'var(--colors-green-600)', // green-600
		colorSuccessBg: 'var(--colors-green-50)', // green-50
		colorSuccessBgHover: 'var(--colors-green-100)', // green-100
		colorSuccessBorder: 'var(--colors-green-300)', // green-300
		colorSuccessBorderHover: 'var(--colors-green-400)', // green-400
		colorSuccessHover: 'var(--colors-green-500)', // green-500
		colorSuccessActive: 'var(--colors-green-700)', // green-700
		colorSuccessTextHover: 'var(--colors-green-500)', // green-500
		colorSuccessText: 'var(--colors-green-600)', // green-600
		colorSuccessTextActive: 'var(--colors-green-700)', // green-700

		// Warning Colors - Using Orange scale
		colorWarning: 'var(--colors-orange-600)', // orange-600
		colorWarningBg: 'var(--colors-orange-50)', // orange-50
		colorWarningBgHover: 'var(--colors-orange-100)', // orange-100
		colorWarningBorder: 'var(--colors-orange-300)', // orange-300
		colorWarningBorderHover: 'var(--colors-orange-400)', // orange-400
		colorWarningHover: 'var(--colors-orange-500)', // orange-500
		colorWarningActive: 'var(--colors-orange-700)', // orange-700
		colorWarningTextHover: 'var(--colors-orange-500)', // orange-500
		colorWarningText: 'var(--colors-orange-600)', // orange-600
		colorWarningTextActive: 'var(--colors-orange-700)', // orange-700

		// Error Colors - Using Red scale
		colorError: 'var(--colors-red-600)', // red-600
		colorErrorBg: 'var(--colors-red-50)', // red-50
		colorErrorBgHover: 'var(--colors-red-100)', // red-100
		colorErrorBorder: 'var(--colors-red-300)', // red-300
		colorErrorBorderHover: 'var(--colors-red-400)', // red-400
		colorErrorHover: 'var(--colors-red-500)', // red-500
		colorErrorActive: 'var(--colors-red-700)', // red-700
		colorErrorTextHover: 'var(--colors-red-500)', // red-500
		colorErrorText: 'var(--colors-red-600)', // red-600
		colorErrorTextActive: 'var(--colors-red-700)', // red-700

		// Info Colors - Using Cyan scale
		colorInfo: 'var(--colors-cyan-600)', // cyan-600
		colorInfoBg: 'var(--colors-cyan-50)', // cyan-50
		colorInfoBgHover: 'var(--colors-cyan-100)', // cyan-100
		colorInfoBorder: 'var(--colors-cyan-300)', // cyan-300
		colorInfoBorderHover: 'var(--colors-cyan-400)', // cyan-400
		colorInfoHover: 'var(--colors-cyan-500)', // cyan-500
		colorInfoActive: 'var(--colors-cyan-700)', // cyan-700
		colorInfoTextHover: 'var(--colors-cyan-500)', // cyan-500
		colorInfoText: 'var(--colors-cyan-600)', // cyan-600
		colorInfoTextActive: 'var(--colors-cyan-700)', // cyan-700

		// Link Colors
		colorLink: 'var(--colors-blue-600)', // blue-600 (same as primary)
		colorLinkHover: 'var(--colors-blue-500)', // blue-500
		colorLinkActive: 'var(--colors-blue-700)', // blue-700

		// Text Colors - Using Gray scale
		colorText: 'var(--colors-gray-800)', // gray-800
		colorTextSecondary: 'var(--colors-gray-600)', // gray-600
		colorTextTertiary: 'var(--colors-gray-500)', // gray-500
		colorTextQuaternary: 'var(--colors-gray-400)', // gray-400
		colorTextDescription: 'var(--colors-gray-500)', // gray-500
		colorTextLabel: 'var(--colors-gray-700)', // gray-700
		colorTextHeading: 'var(--colors-gray-900)', // gray-900
		colorTextDisabled: 'var(--colors-gray-400)', // gray-400
		colorTextPlaceholder: 'var(--colors-gray-400)', // gray-400

		// Background Colors
		colorBgLayout: 'var(--colors-gray-50)', // gray-50
		colorBgContainer: 'var(--colors-white)', // white
		colorBgElevated: 'var(--colors-white)', // white
		colorBgSpotlight: 'var(--colors-white)', // white
		// colorBgBlur: 'rgba(255, 255, 255, 0.8)', // white with transparency

		// Border Colors
		colorBorder: 'var(--colors-gray-200)', // gray-200
		colorBorderSecondary: 'var(--colors-gray-100)', // gray-100
		colorBorderBg: 'var(--colors-gray-100)', // gray-100

		// Border Radius - Matching project border radius tokens
		borderRadius: 4, // --border-radius-rounded (4px)
		borderRadiusLG: 8, // --border-radius-rounded-lg (8px)
		borderRadiusSM: 2, // --border-radius-rounded-sm (2px)
		borderRadiusXS: 2, // --border-radius-rounded-sm (2px)

		// Typography - Matching project font sizes
		fontSize: 14, // --text-14 (14px)
		fontSizeSM: 12, // --text-12 (12px)
		fontSizeLG: 16, // --text-16 (16px)
		fontSizeXL: 20, // --text-20 (20px)
		fontSizeHeading1: 48, // --text-48 (48px)
		fontSizeHeading2: 36, // --text-36 (36px)
		fontSizeHeading3: 30, // --text-30 (30px)
		fontSizeHeading4: 24, // --text-24 (24px)
		fontSizeHeading5: 20, // --text-20 (20px)

		// Font Weight - Matching project font weights
		fontWeightStrong: 600, // --semibold (600)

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
		// motionEaseIn: 'cubic-bezier(0.55, 0.055, 0.675, 0.19)',

		// Z-Index
		zIndexBase: 0,
		zIndexPopupBase: 1000,
	},

	// Component-specific customizations (optional)
	components: {
		Button: {
			// Button-specific overrides if needed
			// primaryColor: '#2563eb', // blue-600
			borderRadius: 4,
		},
		Input: {
			// Input-specific overrides if needed
			borderRadius: 4,
		},
		Select: {
			// Select-specific overrides if needed
			borderRadius: 4,
		},
		Card: {
			// Card-specific overrides if needed
			borderRadiusLG: 8,
		},
		Modal: {
			// Modal-specific overrides if needed
			borderRadiusLG: 8,
		},
	},
};
