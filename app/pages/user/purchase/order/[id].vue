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
		<div class="w-full gap-4">
			<div class="w-full px-2 text-lg font-bold sm:p-0">Tóm tắt đơn hàng</div>
			<div class="mb-2 flex w-full flex-col gap-1 sm:flex-row sm:gap-2">
				<div class="w-full">
					<div class="mt-2 w-full rounded-xl border border-gray-200 bg-white p-2 shadow-sm">
						<div class="flex w-full justify-between">
							<h2 class="text-black-600 mb-2 text-base font-semibold">Địa chỉ giao hàng</h2>
							<button class="flex items-center gap-2">
								<span class="text-sm font-medium text-blue-500">Sửa</span>
							</button>
						</div>

						<div class="w-full">
							<div class="">
								<p class="text-[16px] font-semibold">Công Ty TNHH Dây Sợi Rồng Á Châu</p>
								<p class="font-inter text-base font-normal">(+84) 939 123 456</p>
								<span class="font-inter mt-1 text-base font-normal"
									>9C Đường Số 8, Tân Tạo A, Bình Tân, Hồ Chí Minh, Việt Nam</span
								>
							</div>
						</div>
					</div>
				</div>
				<div class="w-full">
					<div class="mt-2 w-full rounded-xl border border-gray-200 bg-white p-2 shadow-sm">
						<div class="flex w-full justify-between">
							<h2 class="text-black-600 mb-2 text-base font-semibold">Địa chỉ giao hàng</h2>
							<button class="flex items-center gap-2">
								<span class="text-sm font-medium text-blue-500">Sửa</span>
							</button>
						</div>

						<div class="w-full">
							<div class="">
								<p class="text-[16px] font-semibold">Công Ty TNHH Dây Sợi Rồng Á Châu</p>
								<p class="font-inter text-base font-normal">(+84) 939 123 456</p>
								<span class="font-inter mt-1 text-base font-normal"
									>9C Đường Số 8, Tân Tạo A, Bình Tân, Hồ Chí Minh, Việt Nam</span
								>
							</div>
						</div>
					</div>
				</div>
				<div class="w-full">
					<div class="mt-2 w-full rounded-xl border border-gray-200 bg-white p-2 shadow-sm">
						<div class="flex w-full justify-between">
							<h2 class="text-black-600 mb-2 text-base font-semibold">Địa chỉ giao hàng</h2>
							<button class="flex items-center gap-2">
								<span class="text-sm font-medium text-blue-500">Sửa</span>
							</button>
						</div>

						<div class="w-full">
							<div class="">
								<p class="text-[16px] font-semibold">Công Ty TNHH Dây Sợi Rồng Á Châu</p>
								<p class="font-inter text-base font-normal">(+84) 939 123 456</p>
								<span class="font-inter mt-1 text-base font-normal"
									>9C Đường Số 8, Tân Tạo A, Bình Tân, Hồ Chí Minh, Việt Nam</span
								>
							</div>
						</div>
					</div>
				</div>
			</div>
			<div class="w-full rounded-xl border border-gray-200 bg-white">
				<div
					v-for="cartItem in cartStore.items"
					:key="cartItem.productId"
					class="flex w-full flex-col items-center justify-between border-b border-gray-100 p-3 last:border-b-0 sm:flex-row"
				>
					<div
						class="flex w-full flex-1 flex-col gap-1 pr-6 sm:w-4/5 sm:flex-row sm:items-center sm:gap-5"
					>
						<img
							:src="cartItem.images[0]"
							:alt="cartItem.name"
							class="h-20 w-20 shrink-0 object-contain"
						/>

						<div class="">
							<span class="text-base font-medium text-gray-900">
								{{
									cartItem.name + ' ' + 'Quy cách ' + cartItem.unit + ' ' + cartItem.weight + ' kg'
								}}
							</span>
						</div>
					</div>

					<div
						class="flex w-full shrink-0 items-center gap-6 sm:w-1/5 sm:justify-between sm:gap-12"
					>
						<div class="text-right text-sm text-gray-500">x{{ cartItem.quantity }}</div>

						<div class="text-right text-base font-bold text-gray-900">
							{{ formatPrice(cartItem.price) }}
						</div>
					</div>
				</div>
			</div>
			<div class="mt-2 w-full rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
				<h2 class="mb-5 text-base font-bold text-gray-900">Thông tin đơn hàng</h2>

				<div class="mb-4 space-y-3 text-sm">
					<div class="flex justify-between">
						<span class="text-gray-500">Tổng tiền hàng</span>
						<span class="font-medium text-gray-900">{{ formatPrice(summaryPrice.total) }}</span>
					</div>
					<div class="flex justify-between">
						<span class="text-gray-500">Voucher giảm giá</span>
						<span class="font-medium text-[#ef4444]"
							>-{{ formatPrice(summaryPrice.voucherDiscount) }}</span
						>
					</div>
					<div class="flex justify-between">
						<span class="text-gray-500">Giảm giá sản phẩm</span>
						<span class="font-medium text-[#ef4444]"
							>-{{ formatPrice(summaryPrice.productDiscount) }}</span
						>
					</div>
					<div class="flex justify-between">
						<span class="text-gray-500">Phí vận chuyển</span>
						<span class="font-medium text-gray-900">{{
							formatPrice(summaryPrice.shippingFee)
						}}</span>
					</div>
				</div>

				<hr class="my-4 border-gray-200" />

				<div class="mb-6 flex justify-between text-base">
					<span class="font-bold text-gray-900">Tổng số tiền</span>
					<span class="font-bold text-gray-900">{{ formatPrice(finalTotal) }} </span>
				</div>

				<div class="space-y-3 flex gap-2 ">
                    <button
						type="button"
						class=" w-full sm:w-fit  rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-medium text-gray-800 transition-colors hover:bg-gray-50"
					>
						Tiếp tục mua sắm
					</button>
					<button
						type="button"
						class="w-full sm:w-fit rounded-lg bg-[#3b82f6] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-600"
						@click="handleCheckout"
					>
						Đặt hàng
					</button>

					
				</div>
			</div>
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
