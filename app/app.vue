<script setup lang="ts">
import { useAntdTheme } from '~/composables/useAntdTheme';

const { antdTheme, themeProviderKey } = useAntdTheme();
useDarkMode();
useFontAwesome();

// Disable CSS-in-JS class hashing so SSR and client produce the same class names.
// Otherwise token/cache can differ between server and browser and Vue reports hydration mismatch.
const themeConfig = computed(() => ({
	...antdTheme.value,
	hashed: false,
}));
</script>

<template>
	<a-config-provider :theme="themeConfig" :key="themeProviderKey">
		<NuxtLayout>
			<NuxtPage />
		</NuxtLayout>
	</a-config-provider>
</template>
