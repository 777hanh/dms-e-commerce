import type { IReleaseCode, IURLConfig } from '~/types/url.type';

export const vapidKey_v1 =
	'BOJzrEu-3CUWUaSBF_LlNlahQl846xr4_NPdH-8ndcTGqE7QBfOx3nIgoCQohiwqzb5VmdhXxrlfIT7LLAW9dMU';
export const vapidKey_v2 =
	'BLW8yKRmhAe7RDFIBESMWYGHsSEXkRPxF3zr_FTXj5EWx-5HQGxG_luNGs-5VXa0BlK7eSRHP7DjSvEuSIRJQZM';
/** Load region default **/
export const listURL: Record<IReleaseCode, IURLConfig> = {
	DMS: {
		id: 1,
		// urlAPI: "https://control-api.nlt-group.com",
		// urlAPI: "http://192.168.1.133:8888",
		urlAPI: 'https://dmsapiadmin.nlt-group.com:9001/',
		urlImage: 'https://viewfile.nlt-group.com/',
		defaultMap: {
			url: 'https://{s}.google.com/vt/lyrs=m&x={x}&y={y}&z={z}',
			// url: "https://thuduc-maps.hcmgis.vn/thuducserver/gwc/service/wmts?layer=thuduc:thuduc_maps&style=&tilematrixset=EPSG:900913&Service=WMTS&Request=GetTile&Version=1.0.0&Format=image/png&TileMatrix=EPSG:900913:{z}&TileCol={x}&TileRow={y}",
			min: 1,
			max: 21,
			// zoom: 10,
			zoom: 14,
		},
		defaultMiniMap: {
			url: 'https://{s}.google.com/vt/lyrs=s&x={x}&y={y}&z={z}',
			min: 1,
			max: 21,
			// zoom: 2,
			zoom: 14,
		},
		vapidKey: vapidKey_v2,
		urlImageDashboard: '/assets/img/DMS/bg-auth.jpg',
		urlLogo: '/assets/img/DMS/kimtim-logo-square.png',
		urlLogoLarge: '/assets/img/DMS/kimtin-logo-square.png',
		defaultKey: 'NLT2024DEV@)@$)#',
		defaultKeyLevel2: 'NLT2024PASS@)@$#',
	},
	TMS: {
		id: 1,
		// urlAPI: "https://control-api.nlt-group.com",
		// urlAPI: "http://192.168.1.133:8888",
		urlAPI: 'https://dmsapiadmin.nlt-group.com:9001/',
		// urlAPI: "https://api-tmsver2.nlt-group.com:9012/",
		urlImage: 'https://viewfile.nlt-group.com/',
		defaultMap: {
			url: 'https://{s}.google.com/vt/lyrs=m&x={x}&y={y}&z={z}',
			// url: "https://thuduc-maps.hcmgis.vn/thuducserver/gwc/service/wmts?layer=thuduc:thuduc_maps&style=&tilematrixset=EPSG:900913&Service=WMTS&Request=GetTile&Version=1.0.0&Format=image/png&TileMatrix=EPSG:900913:{z}&TileCol={x}&TileRow={y}",
			min: 1,
			max: 21,
			// zoom: 10,
			zoom: 14,
		},
		defaultMiniMap: {
			url: 'https://{s}.google.com/vt/lyrs=s&x={x}&y={y}&z={z}',
			min: 1,
			max: 21,
			// zoom: 2,
			zoom: 14,
		},
		vapidKey: vapidKey_v2,
		urlImageDashboard: '/assets/img/npl/bg-auth.jpg',
		urlLogo: '/assets/img/npl/npl-logo.png',
		urlLogoLarge: '/assets/img/npl/npl-logo.png',
		defaultKey: 'NLT2024DEV@)@$)#',
		defaultKeyLevel2: 'NLT2024PASS@)@$#',
	},
	'DMS-UAT': {
		id: 1,
		// urlAPI: "https://control-api.nlt-group.com",
		urlAPI: 'https://uatapicontrol-dms.kimtingroup.com:44351/',
		urlImage: 'https://uatviewfile-dms.kimtingroup.kimtingroup.com:44352/',
		defaultMap: {
			url: 'https://{s}.google.com/vt/lyrs=m&x={x}&y={y}&z={z}',
			// url: "https://thuduc-maps.hcmgis.vn/thuducserver/gwc/service/wmts?layer=thuduc:thuduc_maps&style=&tilematrixset=EPSG:900913&Service=WMTS&Request=GetTile&Version=1.0.0&Format=image/png&TileMatrix=EPSG:900913:{z}&TileCol={x}&TileRow={y}",
			min: 1,
			max: 21,
			// zoom: 10,
			zoom: 14,
		},
		defaultMiniMap: {
			url: 'https://{s}.google.com/vt/lyrs=s&x={x}&y={y}&z={z}',
			min: 1,
			max: 21,
			// zoom: 2,
			zoom: 14,
		},
		vapidKey: vapidKey_v2,
		urlImageDashboard: '/assets/img/DMS/bg-auth.jpg',
		urlLogo: '/assets/img/DMS/kimtim-logo-square.png',
		urlLogoLarge: '/assets/img/DMS/kimtin-logo-square.png',
		defaultKey: 'NLT2024DEV@)@$)#',
		defaultKeyLevel2: 'NLT2024PASS@)@$#',
	},
};
