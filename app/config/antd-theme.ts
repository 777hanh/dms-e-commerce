import type { ThemeConfig } from 'ant-design-vue/es/config-provider/context';

/**
 * Ant Design Vue Theme Configuration
 * Maps project color system to Ant Design design tokens
 */
export const antdTheme: ThemeConfig = {
  token: {
    // Primary Colors - Using Blue-600 as primary brand color
    colorPrimary: '#2563eb',
    colorPrimaryBg: '#eff6ff', // blue-50
    colorPrimaryBgHover: '#dbeafe', // blue-100
    colorPrimaryBorder: '#93c5fd', // blue-300
    colorPrimaryBorderHover: '#60a5fa', // blue-400
    colorPrimaryHover: '#3b82f6', // blue-500
    colorPrimaryActive: '#1d4ed8', // blue-700
    colorPrimaryTextHover: '#3b82f6', // blue-500
    colorPrimaryText: '#2563eb', // blue-600
    colorPrimaryTextActive: '#1d4ed8', // blue-700

    // Success Colors - Using Green scale
    colorSuccess: '#16a34a', // green-600
    colorSuccessBg: '#f0fdf4', // green-50
    colorSuccessBgHover: '#dcfce7', // green-100
    colorSuccessBorder: '#86efac', // green-300
    colorSuccessBorderHover: '#4ade80', // green-400
    colorSuccessHover: '#22c55e', // green-500
    colorSuccessActive: '#15803d', // green-700
    colorSuccessTextHover: '#22c55e', // green-500
    colorSuccessText: '#16a34a', // green-600
    colorSuccessTextActive: '#15803d', // green-700

    // Warning Colors - Using Orange scale
    colorWarning: '#d97706', // orange-600
    colorWarningBg: '#fffbeb', // orange-50
    colorWarningBgHover: '#fef3c7', // orange-100
    colorWarningBorder: '#fcd34d', // orange-300
    colorWarningBorderHover: '#fbbf24', // orange-400
    colorWarningHover: '#f59e0b', // orange-500
    colorWarningActive: '#b45309', // orange-700
    colorWarningTextHover: '#f59e0b', // orange-500
    colorWarningText: '#d97706', // orange-600
    colorWarningTextActive: '#b45309', // orange-700

    // Error Colors - Using Red scale
    colorError: '#dc2626', // red-600
    colorErrorBg: '#fef2f2', // red-50
    colorErrorBgHover: '#fee2e2', // red-100
    colorErrorBorder: '#fca5a5', // red-300
    colorErrorBorderHover: '#f87171', // red-400
    colorErrorHover: '#ef4444', // red-500
    colorErrorActive: '#b91c1c', // red-700
    colorErrorTextHover: '#ef4444', // red-500
    colorErrorText: '#dc2626', // red-600
    colorErrorTextActive: '#b91c1c', // red-700

    // Info Colors - Using Cyan scale
    colorInfo: '#0891b2', // cyan-600
    colorInfoBg: '#ecfeff', // cyan-50
    colorInfoBgHover: '#cffafe', // cyan-100
    colorInfoBorder: '#67e8f9', // cyan-300
    colorInfoBorderHover: '#22d3ee', // cyan-400
    colorInfoHover: '#06b6d4', // cyan-500
    colorInfoActive: '#0e7490', // cyan-700
    colorInfoTextHover: '#06b6d4', // cyan-500
    colorInfoText: '#0891b2', // cyan-600
    colorInfoTextActive: '#0e7490', // cyan-700

    // Link Colors
    colorLink: '#2563eb', // blue-600 (same as primary)
    colorLinkHover: '#3b82f6', // blue-500
    colorLinkActive: '#1d4ed8', // blue-700

    // Text Colors - Using Gray scale
    colorText: '#1f2937', // gray-800
    colorTextSecondary: '#4b5563', // gray-600
    colorTextTertiary: '#6b7280', // gray-500
    colorTextQuaternary: '#9ca3af', // gray-400
    colorTextDescription: '#6b7280', // gray-500
    colorTextLabel: '#374151', // gray-700
    colorTextHeading: '#111827', // gray-900
    colorTextDisabled: '#9ca3af', // gray-400
    colorTextPlaceholder: '#9ca3af', // gray-400

    // Background Colors
    colorBgLayout: '#f9fafb', // gray-50
    colorBgContainer: '#ffffff', // white
    colorBgElevated: '#ffffff', // white
    colorBgSpotlight: '#ffffff', // white
    // colorBgBlur: 'rgba(255, 255, 255, 0.8)', // white with transparency

    // Border Colors
    colorBorder: '#e5e7eb', // gray-200
    colorBorderSecondary: '#f3f4f6', // gray-100
    colorBorderBg: '#f3f4f6', // gray-100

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
