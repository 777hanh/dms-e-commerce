<script setup>
import { ref, computed } from 'vue';
import QuantityInput from '@/components/input/QuantityInput.vue';
import { formatPrice } from '@/utils/utils';

//import cart store
import { useCartStore } from '@/stores/useCartStore';

const cartStore = useCartStore();
console.log(cartStore.items[0]);

const updateValueProductCart = (quantity, productId, spec) => {
	console.log('quantity', quantity);
	console.log('productId', productId);
	cartStore.updateQuantity(productId, spec, quantity);
};
// Dữ liệu mẫu y hệt hình ảnh
const cartItems = ref([
	{
		id: 1,
		name: 'Que hàn KT-421 Quy cách Ø 2.0, Hộp, Trọng lượng 2.5 Kg',
		image: 'https://dummyimage.com/100x100/f3f4f6/6b7280.png&text=Que+Han',
		price: 80000,
		unit: 'Hộp',
		quantity: 100,
		promoText: 'Mua 1000 Kg được giảm 500đ/Kg',
		stockText: 'Hàng đặt còn lại 800Kg',
	},
	{
		id: 2,
		name: 'Máy xịt rửa CT42020 CROWN',
		sku: '101601052000000',
		image: 'https://dummyimage.com/100x100/f3f4f6/6b7280.png&text=May+Rua',
		price: 1747408,
		unit: 'Cái',
		quantity: 1,
	},
	{
		id: 3,
		name: 'Máy cưa đĩa CT15188-185 CROWN',
		sku: '101601052000000',
		image: 'https://dummyimage.com/100x100/f3f4f6/6b7280.png&text=May+Cua',
		price: 1398360,
		unit: 'Cái',
		quantity: 1,
	},
	{
		id: 4,
		name: 'Máy cưa đĩa CT15188-185 CROWN',
		sku: '101601052000000',
		image: 'https://dummyimage.com/100x100/f3f4f6/6b7280.png&text=May+Cua',
		price: 1398360,
		unit: 'Cái',
		quantity: 1,
	},
]);

const summary = ref({
	subTotal: 11221568,
	voucherDiscount: 200000,
	productDiscount: 300000,
	shippingFee: 50000,
});
const summaryPrice = computed(() => {
	let total = 0;
	let productDiscount = 0;
	let shippingFee = 50000;
	let voucherDiscount = 0;
	cartStore.items.forEach((item) => {
		total += item.price * item.quantity;
	});
	return { total, productDiscount, shippingFee, voucherDiscount };
});

const finalTotal = computed(() => {
	return (
		summaryPrice.value.total -
		summaryPrice.value.voucherDiscount -
		summaryPrice.value.productDiscount +
		summaryPrice.value.shippingFee
	);
});

const formatMoney = (value) => {
	return new Intl.NumberFormat('vi-VN').format(value) + 'đ';
};
</script>

<template>
	<div class="mt-4 flex w-full">
		<div class=" w-full gap-4">
			<div class="w-full px-2 text-lg font-bold sm:p-0">Tóm tắt đơn hàng</div>
			<BaseOrderList />
		</div>
		<!-- <div class="col-span-2 rounded-xl bg-white p-4"></div> -->
	</div>
</template>

<style scoped>
.hide-arrows::-webkit-inner-spin-button,
.hide-arrows::-webkit-outer-spin-button {
	-webkit-appearance: none;
	margin: 0;
}
.hide-arrows {
	-moz-appearance: textfield;
}
</style>
