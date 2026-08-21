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
		<div class="grid w-full grid-cols-9 gap-4">
			<div class="col-span-9 w-full px-2 text-lg font-bold sm:p-0">Thanh toán</div>
			<div class="col-span-9 sm:col-span-6">
				<article
					v-for="cartItem in cartStore.items"
					:key="cartItem.productId"
					class="mb-3 flex flex-col sm:flex-row gap-4 rounded-lg border border-gray-200 bg-white p-4"
				>
					<div class="flex flex-col justify-between gap-4 sm:flex-row">
						<div class="flex flex-1 gap-4">
							<img
								:src="cartItem.images[0]"
								:alt="cartItem.name"
								class="flex h-20 w-20 shrink-0 items-center justify-center rounded bg-gray-200 object-cover text-xs text-gray-400 sm:h-24 sm:w-24"
							/>

							<div class="flex max-w-[330px] flex-1 flex-col justify-between">
								<div>
									<div class="mb-2 h-4 w-full text-base font-bold">
										{{
											cartItem.name +
											' ' +
											'Quy cách ' +
											cartItem.unit +
											' ' +
											cartItem.weight +
											' kg'
										}}
									</div>
								</div>
								<!-- <div class="mt-2 flex gap-4">
									<button
										class="flex items-center gap-1.5 text-gray-600 transition-colors hover:text-gray-800"
									>
										<i class="fa-regular fa-heart text-lg"></i>
										<span class="text-sm font-medium">Yêu thích</span>
									</button>

									<button
										class="flex items-center gap-1.5 text-red-500 transition-colors hover:text-red-600"
									>
										<i class="fa-regular fa-trash-can text-lg"></i>
										<span class="text-sm font-medium">Xóa</span>
									</button>
								</div> -->
							</div>
						</div>

						<div
							class="mt-2 flex flex-row items-center justify-between gap-6 border-t border-gray-100 pt-4 sm:mt-0 sm:w-auto sm:justify-end sm:border-0 sm:pt-0"
						>
							<div class="text-base font-medium">X{{ cartItem.quantity }}</div>
							<div class="text-[16px] font-bold">
								{{ formatPrice(cartItem.price) + '/' + cartItem.unit }}
							</div>
						</div>
					</div>

					<!-- <div class="flex flex-col gap-2 border-t border-gray-100 pt-4">
						<div class="flex items-center gap-2">
							<i class="fa-light fa-badge-percent text-red-600"></i>
							<span class="text-sm">{{ cartItem.promoMessage }}</span>
						</div>
						<div class="flex items-center gap-2">
							<i class="fa-light fa-boxes-stacked text-blue-600"></i>
							<span class="text-sm"> Hàng đặt còn lại {{ cartItem.stockRemaining }}</span>
						</div>
					</div> -->
				</article>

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

					<div class="space-y-3">
						<button
							type="button"
							class="w-full rounded-lg bg-[#3b82f6] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-600"
						>
							Tiến hành đặt hàng
						</button>
					</div>
				</div>
			</div>
			<div class="col-span-9 gap-2 sm:col-span-3">
				<!-- Notice warning -->
				<div class="mb-2 w-full rounded-xl border border-[#F59E0B] bg-[#FFFBEB] p-3">
					<div class="flex items-center gap-2">
						<i class="fa-solid fa-circle-exclamation text-[#F59E0B]"></i>
						<span class="text-sm font-medium">Công nợ của bạn bị quá hạn 3 ngày!!!</span>
					</div>
				</div>

				<!-- address -->
				<div class="mb-2 flex w-full rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
					<div class="">
						<i class="fa-solid fa-location-dot text-blue-500"></i>
					</div>
					<div class="ml-1">
						<p class="text-[16px] font-semibold">Công Ty TNHH Dây Sợi Rồng Á Châu</p>
						<p class="font-inter text-base font-normal">(+84) 939 123 456</p>
						<span class="font-inter mt-1 text-base font-normal"
							>9C Đường Số 8, Tân Tạo A, Bình Tân, Hồ Chí Minh, Việt Nam</span
						>
					</div>
					<button class="flex items-center p-1 hover:bg-gray-100 hover:text-blue-500">
						<i class="fa-light fa-angle-right"></i>
					</button>
				</div>

				<!-- Loi nhan cho kinh doanh -->
				<div
					class="flex h-[552px] w-[416px] flex-col gap-4 rounded-xl border border-[#E5E5E5] bg-white p-4"
				>
					<div class="flex flex-[2] flex-col gap-1">
						<label class="text-base font-semibold text-gray-900"> Lời nhắn cho kinh doanh </label>
						<textarea
							placeholder="Nhập lời nhắn"
							class="h-full w-full resize-none rounded-lg border border-gray-300 p-3.5 text-sm text-gray-700 placeholder-gray-400 transition-all outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
						></textarea>
					</div>

					<div class="flex flex-[3] flex-col gap-1">
						<label class="text-base font-semibold text-gray-900"> Thông tin hóa đơn </label>
						<textarea
							placeholder="Nhập thông tin hóa đơn"
							class="h-full w-full resize-none rounded-lg border border-gray-300 p-3.5 text-sm text-gray-700 placeholder-gray-400 transition-all outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
						></textarea>
					</div>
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
