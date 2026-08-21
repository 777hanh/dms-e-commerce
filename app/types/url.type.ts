export type IReleaseCode = 'DMS' | 'TMS' | 'DMS-UAT';
export type IURLConfig = {
	id: number;
	urlAPI: string;
	urlImage: string;
	defaultMap: {
		url: string;
		min: number;
		max: number;
		zoom: number;
	};
	defaultMiniMap: {
		url: string;
		min: number;
		max: number;
		zoom: number;
	};
	vapidKey: string;
	urlImageDashboard: string;
	urlLogo: string;
	urlLogoLarge: string;
	defaultKey: string;
	defaultKeyLevel2: string;
};
