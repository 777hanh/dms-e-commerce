<script setup>
import { ref } from 'vue';

// Nếu bạn dùng trong component giỏ hàng thật, hãy truyền bằng props.
// Ở đây mình dùng ref để khởi tạo giá trị mẫu.
//define emit
const emit = defineEmits(['updateValue'])
const props = defineProps({
	productId: {
		type: String,
		default: '',
	},
	quantity: {
		type: Number,
		default: 1,
	},
	spec: {
		type: String,
		default: '',
	},
});
const quantity = ref(props.quantity);

// Hàm giảm số lượng (tối thiểu là 1)
const decrease = () => {
	if (quantity.value > 1) {
		quantity.value--;
	}
};

// Hàm tăng số lượng
const increase = () => {
	quantity.value++;
};

watch(quantity, (newVal, oldVal) => {
	emit('updateValue', newVal, props.productId, props.spec);
});
</script>

<template>
	<div
		class="bg-gray inline-flex h-8 items-center overflow-hidden rounded-md border border-gray-200"
	>
		<button
			@click="decrease"
			:disabled="quantity <= 1"
			class="flex h-full w-8 items-center justify-center text-gray-500 transition hover:bg-gray-100 hover:text-gray-800 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
		>
			<svg class="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
				<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 12H4" />
			</svg>
		</button>

		<input
			type="number"
			v-model.number="quantity"
			min="1"
			class="hide-arrows w-12 bg-transparent text-center text-[13px] font-medium text-gray-700 focus:outline-none"
		/>

		<button
			@click="increase"
			class="flex h-full w-8 items-center justify-center text-gray-500 transition hover:bg-gray-100 hover:text-gray-800 focus:outline-none"
		>
			<svg class="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
				<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
			</svg>
		</button>
	</div>
</template>

<style scoped>
/* CSS thuần để ẩn cái mũi tên tăng/giảm mặc định xấu xí của trình duyệt */
.hide-arrows::-webkit-inner-spin-button,
.hide-arrows::-webkit-outer-spin-button {
	-webkit-appearance: none;
	margin: 0;
}
.hide-arrows {
	-moz-appearance: textfield;
}
</style>
