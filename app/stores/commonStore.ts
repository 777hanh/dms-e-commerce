import vietname from '@/assets/svg/vietname.svg';
import english from '@/assets/svg/england.svg';
import googlePlay from '@/assets/svg/google-play.svg';
import appStore from '@/assets/svg/app-store.svg';

export const useCommonStore = defineStore('commonStore', () => {
	const info = ref({
		phone: '+84 938 55 8748',
		downloadApp: {
			android: 'https://play.google.com/store/apps/details?id=dms',
			imgAndroid: googlePlay,
			ios: 'https://apps.apple.com/vn/app/dms',
			imgIos: appStore,
		},
	});

	const listLanguage = ref([
		{
			label: 'Tiếng Việt',
			key: 'vn',
			icon: vietname,
		},
		{
			label: 'English',
			key: 'en',
			icon: english,
		},
	]);

	const listLocation = ref([
		{
			label: 'Hồ Chí Minh',
			key: 'hcm',
		},
		{
			label: 'Hà Nội',
			key: 'hn',
		},
	]);

	const currentLanguage = ref(listLanguage.value[0]);
	const currentLocation = ref(listLocation.value[0]);

	const changeLanguage = (key: string) => {
		currentLanguage.value = listLanguage.value.find((item) => item.key === key);
	};

	const changeLocation = (key: string) => {
		currentLocation.value = listLocation.value.find((item) => item.key === key);
	};

	return {
		info,
		listLanguage,
		currentLanguage,
		listLocation,
		currentLocation,
		changeLanguage,
		changeLocation,
	};
});
