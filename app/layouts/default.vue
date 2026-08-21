<template>
	<a-layout>
		<LayoutNavbar />
		<a-layout-content :class="route.meta.bgClass||''">
			<div class="text-gray-900 min-h-72 main-background">
				<div class="container mx-auto max-w-[1280px]">
					<slot></slot>
				</div>
			</div>
		</a-layout-content>
		<LayoutFooter />
	</a-layout>
</template>

<script lang="ts" setup>
import { ref } from 'vue';

const route = useRoute()
const selectedKeys = ref<string[]>(['2']);
</script>
