<template>
	<div>
		<div class="relative right-1/2 left-1/2 min-h-screen w-screen -translate-x-1/2 px-4 py-8">
			<div v-if="pending">Đang tải thông tin sản phẩm...</div>

			<ProductDetail
				v-else-if="productData"
				:product="productData"
				@add-to-cart="onAddToCart"
				@buy-now="onBuyNow"
			/>
		</div>
		<div
			class="relative right-1/2 left-1/2 min-h-20 min-h-[200] w-screen -translate-x-1/2 bg-gray-100"
		>
			<div class="container mx-auto max-w-[1280px] py-5">
				<section>
					<div class="mb-4 flex items-center justify-between">
						<h2 class="font-bold text-[18] text-gray-800 uppercase">Dành cho bạn</h2>
						<a href="#" class="text-sm text-blue-500 hover:underline">Xem tất cả &rarr;</a>
					</div>

					<div class="grid grid-cols-2 gap-4 md:grid-cols-4 lg:grid-cols-5">
						<ProductCard v-for="item in products" :key="item.id" :product="item" />
					</div>
				</section>
			</div>
		</div>
	</div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import ProductCard from '~/components/cards/productCard.vue';
import { useCartStore } from '~/stores/useCartStore';
import { formatCurrency, parsePrice } from '~/utils/utils';

// Khởi tạo store
const cartStore = useCartStore();

const { products } = useProducts();
definePageMeta({
	bgClass: 'bg-white',
});

// Dữ liệu giả lập lấy từ API Server của bạn
const productData = ref({
	id: 'P123',
	name: 'Que hàn KT-421',
	priceDisplay: '80,000đ - 100,000đ',
	images: [
		'https://placehold.co/800x600/ffffff/cccccc?text=Image+1',
		'https://placehold.co/800x600/ffffff/cccccc?text=Image+2',
		'https://placehold.co/800x600/ffffff/cccccc?text=Image+3',
		'https://placehold.co/800x600/ffffff/cccccc?text=Image+4',
		'https://placehold.co/800x600/ffffff/cccccc?text=Image+5',
		'https://placehold.co/800x600/ffffff/cccccc?text=Image+6',
		'https://placehold.co/800x600/ffffff/cccccc?text=Image+7',
		'https://placehold.co/800x600/ffffff/cccccc?text=Image+8',
		'https://placehold.co/800x600/ffffff/cccccc?text=Image+9',
		'https://placehold.co/800x600/ffffff/cccccc?text=Image+10',
	],
	discountAmount: '2,000đ',
	stockRemaining: '600 KG',
	promoMessage: 'Mua tối thiểu ₫300K để nhận chiết khấu',
	specifications: [
		{ label: 'Ø 2.0', value: '2.0', disabled: false },
		{ label: 'Ø 2.5', value: '2.5', disabled: false },
		{ label: 'Ø 4.0', value: '4.0', disabled: true },
	],
	units: [
		{ label: 'Hộp', value: 'hop', disabled: false },
		{ label: 'Kg', value: 'kg', disabled: false },
		{ label: 'Thùng', value: 'thung', disabled: true },
	],
	weights: [
		{ label: '2.5 KG', value: '2.5', disabled: false },
		{ label: '10 Kg', value: '10', disabled: true },
	],
	price: 100000,

});

const pending = ref(false);

interface CartItem {
	productId: string;
	name: string;
	images: string;
	spec: string;
	unit: string;
	price: number;
	quantity: number;
	weight: string;
	discountAmount: string;
	stockRemaining: string;
	promoMessage: string;
}

// Bắt sự kiện emit từ component con
const onAddToCart = (payload: any) => {
	console.log('Call API thêm vào giỏ hàng:', payload);

	// Xử lý dữ liệu đầu vào cho chuẩn
	const cartItem: CartItem = {
		productId: payload.productId, // string (dựa trên database)
		name: payload.name, // string
		images: payload.images, // string (URL)
		spec: payload.spec, // string (ví dụ: "2.0")
		unit: payload.unit, // string (ví dụ: "hop")
		weight: payload.weight, // string (ví dụ: "2.5")
		// --- Xử lý giá (Quan trọng nhất) ---
		// Hàm parsePrice lấy giá từ chuỗi "80,000đ" ra số "80000"
		price: parsePrice(payload.price),

		// --- Xử lý số lượng (Quan trọng) ---
		// Đảm bảo quantity là số, nếu không có hoặc lỗi thì mặc định là 1
		quantity: parseInt(payload.quantity, 10) || 1,
		discountAmount: payload.discountAmount,
		stockRemaining: payload.stockRemaining,
		promoMessage: payload.promoMessage,
	};

	// Gọi action addToCart đã định nghĩa ở trên
	cartStore.addToCart(cartItem);

	console.log('Đã thêm vào giỏ hàng thành công!', cartStore.items);
	// Payload nhận được: { productId: "P123", quantity: 100, spec: "2.0", unit: "hop", weight: "2.5" }
};

const onBuyNow = (payload: any) => {
	console.log('Chuyển hướng sang trang Thanh toán với:', payload);
};
</script>

<style scoped>
.main-background {
	background-color: #ffffff;
}
</style>
