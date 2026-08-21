<template>
	<div class="w-full rounded-xl border border-gray-200 bg-white shadow-sm">
		<div
			class="flex flex-col gap-2 border-b border-gray-200 p-4 sm:flex-row sm:items-center sm:justify-between"
		>
			<div class="w-full sm:w-1/3">
				<input
					v-model="searchQuery"
					type="text"
					placeholder="Tìm kiếm đơn hàng"
					class="w-full rounded-lg border border-gray-300 bg-gray-50 px-4 py-2 text-sm text-gray-800 placeholder-gray-400 transition-colors outline-none focus:border-blue-500 focus:bg-white focus:ring-1 focus:ring-blue-500"
				/>
			</div>
			<div class="relative w-full sm:w-fit">
				<button
					@click="isOpen = !isOpen"
					type="button"
					class="flex w-full items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition-colors outline-none hover:bg-gray-50 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
				>
					<span>{{ selectedText }}</span>
					<i
						class="fa-solid fa-chevron-down text-xs transition-transform duration-200"
						:class="{ 'rotate-180': isOpen }"
					></i>
				</button>

				<div
					v-if="isOpen"
					class="absolute top-full left-0 z-10 mt-1 w-full overflow-hidden rounded-lg border border-gray-200 bg-white shadow-lg"
				>
					<div
						v-for="option in options"
						:key="option.value"
						@click="selectOption(option.value)"
						class="cursor-pointer px-4 py-2 text-center text-sm transition-colors hover:bg-blue-50 hover:text-blue-600"
					>
						{{ option.label }}
					</div>
				</div>
			</div>
		</div>

		<div
			class="flex flex-wrap items-center gap-6 border-b border-gray-200 p-4 text-sm font-medium text-gray-700"
		>
			<span class="w-full font-bold text-black sm:w-fit">Xem</span>
			<label
				v-for="status in statuses"
				:key="status"
				class="flex cursor-pointer items-center gap-2"
			>
				<input
					type="radio"
					name="orderStatus"
					:value="status"
					v-model="selectedStatus"
					class="h-4 w-4 cursor-pointer text-blue-500 focus:ring-blue-500"
				/>
				<span>{{ status }}</span>
			</label>
		</div>

		<div class="w-full overflow-x-auto">
			<table class="w-full text-left text-sm text-gray-700">
				<thead class="bg-gray-50 text-gray-500">
					<tr>
						<th class="border-b border-gray-200 px-6 py-4 font-medium">Trạng thái</th>
						<th class="border-b border-l border-gray-200 px-6 py-4 font-medium">Mã đơn hàng</th>
						<th class="border-b border-l border-gray-200 px-6 py-4 font-medium">Ngày đơn hàng</th>
						<th class="border-b border-l border-gray-200 px-6 py-4 font-medium">Tổng số tiền</th>
					</tr>
				</thead>
				<tbody>
					<tr
						v-for="order in paginatedOrders"
						:key="order.id"
						class="border-b border-gray-100 last:border-b-0 hover:bg-gray-50"
					>
						<td class="px-6 py-4">
							<span
								:class="[
									'inline-flex rounded-md px-2.5 py-1 text-xs font-semibold',
									getStatusClass(order.status),
								]"
							>
								{{ order.status }}
							</span>
						</td>
						<td class="border-l border-gray-100 px-6 py-4">{{ order.orderCode }}</td>
						<td class="border-l border-gray-100 px-6 py-4">{{ order.date }}</td>
						<td class="border-l border-gray-100 px-6 py-4">
							{{ formatPrice(order.totalAmount) }}đ
						</td>
					</tr>

					<tr v-if="paginatedOrders.length === 0">
						<td colspan="4" class="px-6 py-8 text-center text-gray-500">
							Không tìm thấy đơn hàng nào phù hợp.
						</td>
					</tr>
				</tbody>
			</table>
		</div>

		<div class="flex items-center justify-end border-t border-gray-200 p-4">
			<div
				class="flex items-center gap-1 rounded-md border border-gray-300 bg-white px-1 py-1 text-sm"
			>
				<button
					@click="prevPage"
					:disabled="currentPage === 1"
					class="flex h-8 w-8 items-center justify-center rounded px-2 hover:bg-gray-100 disabled:opacity-50"
				>
					&larr;
				</button>

				<button
					v-for="page in visiblePages"
					:key="page"
					@click="typeof page === 'number' ? (currentPage = page) : null"
					:class="[
						'flex h-8 w-8 items-center justify-center rounded',
						currentPage === page
							? 'bg-gray-200 font-bold text-black'
							: 'text-gray-600 hover:bg-gray-100',
						typeof page !== 'number' ? 'cursor-default' : '',
					]"
				>
					{{ page }}
				</button>

				<button
					@click="nextPage"
					:disabled="currentPage === totalPages"
					class="flex h-8 w-8 items-center justify-center rounded px-2 hover:bg-gray-100 disabled:opacity-50"
				>
					&rarr;
				</button>
			</div>
		</div>
	</div>
</template>

<script setup>
import { ref, computed } from 'vue';

// --- State ---
const searchQuery = ref('');
const selectedDate = ref('7');
const selectedStatus = ref('Tất cả');
const currentPage = ref(1);
const itemsPerPage = 5;

// Danh sách các trạng thái
const statuses = ['Tất cả', 'Chờ xác nhận', 'Chờ điều phối', 'Đang giao', 'Đã giao'];

// --- Mock Data ---
// Tạo 25 đơn hàng giả với nhiều trạng thái khác nhau
const mockOrders = Array.from({ length: 25 }, (_, i) => {
	const statusOptions = ['Chờ xác nhận', 'Chờ điều phối', 'Đang giao', 'Đã giao'];
	const randomStatus = statusOptions[Math.floor(Math.random() * statusOptions.length)];

	return {
		id: i + 1,
		orderCode: `DH/2025/10/${(14 + i).toString().padStart(2, '0')}`,
		date: '15/09/2025',
		status: randomStatus,
		totalAmount: Math.floor(Math.random() * 15000000) + 1000000, // Giá ngẫu nhiên 1tr - 16tr
	};
});

// --- Logic Format ---
const formatPrice = (price) => {
	return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
};

const getStatusClass = (status) => {
	switch (status) {
		case 'Chờ xác nhận':
			return 'bg-gray-100 text-gray-700';
		case 'Chờ điều phối':
			return 'bg-yellow-100 text-yellow-700';
		case 'Đang giao':
			return 'bg-blue-100 text-blue-700';
		case 'Đã giao':
			return 'bg-green-100 text-green-700';
		default:
			return 'bg-gray-100 text-gray-700';
	}
};

// --- Logic Lọc & Phân trang ---

// 1. Lọc dữ liệu theo search và status
const filteredOrders = computed(() => {
	let result = mockOrders;

	// Lọc theo trạng thái
	if (selectedStatus.value !== 'Tất cả') {
		result = result.filter((order) => order.status === selectedStatus.value);
	}

	// Lọc theo mã đơn hàng (Search)
	if (searchQuery.value) {
		const query = searchQuery.value.toLowerCase();
		result = result.filter((order) => order.orderCode.toLowerCase().includes(query));
	}

	// Reset về trang 1 mỗi khi đổi bộ lọc
	currentPage.value = 1;

	return result;
});

// 2. Cắt dữ liệu cho trang hiện tại
const paginatedOrders = computed(() => {
	const start = (currentPage.value - 1) * itemsPerPage;
	const end = start + itemsPerPage;
	return filteredOrders.value.slice(start, end);
});

const totalPages = computed(() => Math.ceil(filteredOrders.value.length / itemsPerPage));

// 3. Xử lý hiển thị nút bấm phân trang (hiển thị 1, 2, 3 ... trang cuối)
const visiblePages = computed(() => {
	const pages = [];
	if (totalPages.value <= 5) {
		for (let i = 1; i <= totalPages.value; i++) pages.push(i);
	} else {
		if (currentPage.value <= 3) {
			pages.push(1, 2, 3, '...', totalPages.value);
		} else if (currentPage.value >= totalPages.value - 2) {
			pages.push(1, '...', totalPages.value - 2, totalPages.value - 1, totalPages.value);
		} else {
			pages.push(1, '...', currentPage.value, '...', totalPages.value);
		}
	}
	return pages;
});

// Chuyển trang
const prevPage = () => {
	if (currentPage.value > 1) currentPage.value--;
};
const nextPage = () => {
	if (currentPage.value < totalPages.value) currentPage.value++;
};

const isOpen = ref(false);

// Danh sách các lựa chọn
const options = [
	{ value: '7', label: '7 Ngày' },
	{ value: '15', label: '15 Ngày' },
	{ value: '30', label: '30 Ngày' },
];

// Tính toán text hiển thị dựa trên giá trị đang chọn
const selectedText = computed(() => {
	return options.find((opt) => opt.value === selectedDate.value)?.label || 'Chọn thời gian';
});

// Xử lý khi người dùng chọn một mục
const selectOption = (value) => {
	selectedDate.value = value;
	isOpen.value = false; // Đóng dropdown sau khi chọn
};
</script>
