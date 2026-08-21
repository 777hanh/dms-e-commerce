<script setup lang="ts">
import { useThemeStore } from '~/stores/themeStore';

const themeStore = useThemeStore();
const { isDark } = storeToRefs(themeStore);
const { toggleDark } = themeStore;

const isLoading = ref(false);

const handleChangeTheme = () => {
	toggleDark();
};

onMounted(() => {
	isLoading.value = true;
	setTimeout(() => {
		isLoading.value = false;
	}, 1000);
});
</script>

<template>
	<div class="flex flex-col">
		<p class="text-16-bold text-primary">Goodbye World!</p>
		<p class="text-16-bold text-blue-700">Goodbye World!</p>

		<a-skeleton :loading="isLoading">
			<a-button type="primary">Primary Button</a-button>
			<a-button danger type="dashed" @click="handleChangeTheme">
				{{ isDark ? 'Chuyển sang sáng' : 'Chuyển sang tối' }}
			</a-button>
		</a-skeleton>

		<a-row :gutter="[8, 12]">
			<a-col span="6"
				><p class="text-16-bold text-primary bg-blue-500 border-blue-50">col-6</p></a-col
			>
			<a-col span="6"
				><p class="text-16-bold text-primary bg-blue-500 border-blue-50">col-6</p></a-col
			>
			<a-col span="6"
				><p class="text-16-bold text-primary bg-blue-500 border-blue-50">col-6</p></a-col
			>
			<a-col span="6"
				><p class="text-16-bold text-primary bg-blue-500 border-blue-50">col-6</p></a-col
			>
			<a-col span="6"
				><p class="text-16-bold text-primary bg-blue-500 border-blue-50">col-6</p></a-col
			>
			<a-col span="6"
				><p class="text-16-bold text-primary bg-blue-500 border-blue-50">col-6</p></a-col
			>
			<a-col span="6"
				><p class="text-16-bold text-primary bg-blue-500 border-blue-50">col-6</p></a-col
			>
			<a-col span="6"
				><p class="text-16-bold text-primary bg-blue-500 border-blue-50">col-6</p></a-col
			>
		</a-row>
	</div>
</template>

<style lang="sass" scoped></style>
