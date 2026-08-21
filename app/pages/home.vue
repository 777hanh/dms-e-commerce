<script setup lang="ts">
const count = ref<number>(0);

onMounted(() => {
	console.log('onMounted', count.value);
});

const increment = () => {
	count.value++;
};
</script>

<template>
	<div>
		<h1 class="bg-red-500 text-3xl font-bold underline">Hello wor ld!</h1>
		<button @click="increment">Increment</button>

		<ClientOnly>
			<i class="fa-duotone fa-solid fa-bee"></i>
			<i class="fa-sharp-duotone fa-regular fa-beer-mug"></i>
			<i class="fa-duotone fa-solid fa-anchor-circle-exclamation"></i>
			<i class="fa-sharp-duotone fa-regular fa-alien"></i>
			<i class="fa-sharp-duotone fa-regular fa-alien-8bit"></i>
			<i class="fa-sharp-duotone fa-thin fa-alicorn"></i>
		</ClientOnly>
	</div>
</template>
