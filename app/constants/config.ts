import { listURL } from '@/constants/url';
import type { IReleaseCode } from '~/types/url.type';

/**
 * Set default type menu (sidebar)
 */
export const defaultMenuType = 'menu-sub-hidden'; // "menu-default", "menu-sub-hidden", "menu-hidden"
export const defaultPath = process.env.VUE_APP_DEFAULT_URL;

/**
 * Set default load map && forecast
 */
export const defaultRegionCode = 'HoChiMinh'; // DaNang VietNam, NhaTrang //update ver 2 sử dụng VietNam
export const defaultRegionWMS = 'CanTho'; // "HoChiMinh"; // CanTho, LongAn
export const releaseCode: IReleaseCode = process.env.VUE_APP_SERVICE_RELEASE as IReleaseCode;

/**
 * Set encryption key
 */
export const defaultKey = listURL[releaseCode].defaultKey;
export const defaultKeyLevel2 = listURL[releaseCode].defaultKeyLevel2;

/**
 * Set default router && project deploy
 */
export const urlImage = listURL[releaseCode].urlImage;
export const defaultMap = listURL[releaseCode].defaultMap;
export const defaultMiniMap = listURL[releaseCode].defaultMiniMap;
export const vapidKey = listURL[releaseCode].vapidKey;
export const apiUrl = listURL[releaseCode].urlAPI;
export const urlImageDashboard = listURL[releaseCode].urlImageDashboard;
export const urlLogo = listURL[releaseCode].urlLogo;
export const urlLogoLarge = listURL[releaseCode].urlLogoLarge;

export const timer = 500;

export const subHiddenBreakpoint = 3000; //1440
export const menuHiddenBreakpoint = 768;

export const defaultLocale = 'vn'; // vn, en
export const defaultDirection = 'ltr';

/**
 * Kim Tín DEV
 */
// Đổi firebaseConfig public/firebase-messaging-sw.js
export const firebaseConfig = {
	apiKey: 'AIzaSyBc7Ipi6w8BwB_pSYkZnmltvgVCTEDZBzQ',
	authDomain: 'ktgroup-7c49b.firebaseapp.com',
	projectId: 'ktgroup-7c49b',
	storageBucket: 'ktgroup-7c49b.firebasestorage.app',
	messagingSenderId: '424596460320',
	appId: '1:424596460320:web:da0bcd69f046fb893c7d45',
	measurementId: 'G-3N7YEPVYPW',
};
export const themeRadiusStorageKey = 'flat';
export const defaultColor = process.env.VUE_APP_COLOR;
export const colors = [
	'light.purple',
	'dark.purple',
	'light.blue',
	'dark.blue',
	'light.green',
	'dark.green',
	'light.orange',
	'dark.orange',
	'light.red',
	'dark.red',
	'light.ver2',
];
