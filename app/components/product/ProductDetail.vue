<template>
  <div class="bg-white p-6 max-w-[1200px] mx-auto">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-10">
      
      <div class="flex flex-col gap-4">
        <div class="relative w-full aspect-[4/3] bg-gray-50 rounded-xl overflow-hidden border border-gray-100 flex items-center justify-center">
          <img 
            :src="product.images[activeImageIndex]" 
            :alt="product.name" 
            class="w-full h-full object-contain mix-blend-multiply transition-all duration-300"
          />
          <div class="absolute bottom-3 right-3 bg-white/80 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium text-gray-700 shadow-sm">
            {{ activeImageIndex + 1 }}/{{ product.images.length }}
          </div>
        </div>

        <div class="relative group">
          <button 
            v-if="product.images.length > 4"
            @click="scrollThumbnails('left')"
            class="absolute left-0 top-1/2 -translate-y-1/2 -ml-3 z-10 w-8 h-8 flex items-center justify-center bg-white rounded-full shadow-md border border-gray-100 text-gray-600 hover:text-blue-500 hover:border-blue-500 opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <Icon name="lucide:chevron-left" class="w-5 h-5" />
          </button>

          <div 
            ref="thumbnailContainer"
            class="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-hide scroll-smooth snap-x"
          >
            <div 
              v-for="(img, index) in product.images" 
              :key="index"
              @click="activeImageIndex = index"
              class="w-20 h-20 flex-shrink-0 rounded-lg border-2 cursor-pointer overflow-hidden bg-gray-50 p-1 transition-all snap-start"
              :class="activeImageIndex === index ? 'border-blue-500' : 'border-transparent hover:border-gray-300'"
            >
              <img :src="img" class="w-full h-full object-contain mix-blend-multiply" />
            </div>
          </div>

          <button 
            v-if="product.images.length > 4"
            @click="scrollThumbnails('right')"
            class="absolute right-0 top-1/2 -translate-y-1/2 -mr-3 z-10 w-8 h-8 flex items-center justify-center bg-white rounded-full shadow-md border border-gray-100 text-gray-600 hover:text-blue-500 hover:border-blue-500 opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <Icon name="lucide:chevron-right" class="w-5 h-5" />
          </button>
        </div>
      </div>

      <div class="flex flex-col">
        <h1 class="text-2xl font-bold text-gray-900 mb-2">{{ product.name }}</h1>
        <div class="text-3xl font-bold text-red-500 mb-6">{{ product.priceDisplay }}</div>

        <div class="flex flex-col gap-3 mb-8 text-sm">
          <div v-if="product.discountAmount" class="flex items-center gap-2 text-red-500">
            <Icon name="lucide:badge-percent" class="w-5 h-5" />
            <span>Mức chiết khấu hiện tại <strong>{{ product.discountAmount }}</strong></span>
          </div>
          <div v-if="product.stockRemaining" class="flex items-center gap-2 text-blue-500">
            <Icon name="lucide:box" class="w-5 h-5" />
            <span>Hàng đặt còn lại <strong>{{ product.stockRemaining }}</strong></span>
          </div>
          <div v-if="product.promoMessage" class="flex items-center gap-2 text-green-600">
            <Icon name="lucide:gift" class="w-5 h-5" />
            <span>{{ product.promoMessage }}</span>
          </div>
        </div>

        <div v-if="product.specifications?.length" class="mb-5">
          <h3 class="text-sm font-semibold text-gray-700 mb-3">Quy cách</h3>
          <div class="flex flex-wrap gap-2">
            <button
              v-for="spec in product.specifications"
              :key="spec.value"
              :disabled="spec.disabled"
              @click="selectedSpec = spec.value"
              class="px-4 py-1.5 rounded-md border text-sm font-medium transition-colors"
              :class="getOptionClass(spec.value, selectedSpec, spec.disabled)"
            >
              {{ spec.label }}
            </button>
          </div>
        </div>

        <div v-if="product.units?.length" class="mb-5">
          <h3 class="text-sm font-semibold text-gray-700 mb-3">Đơn vị tính</h3>
          <div class="flex flex-wrap gap-2">
            <button
              v-for="unit in product.units"
              :key="unit.value"
              :disabled="unit.disabled"
              @click="selectedUnit = unit.value"
              class="px-4 py-1.5 rounded-md border text-sm font-medium transition-colors"
              :class="getOptionClass(unit.value, selectedUnit, unit.disabled)"
            >
              {{ unit.label }}
            </button>
          </div>
        </div>

        <div v-if="product.weights?.length" class="mb-6">
          <h3 class="text-sm font-semibold text-gray-700 mb-3">Trọng lượng</h3>
          <div class="flex flex-wrap gap-2">
            <button
              v-for="weight in product.weights"
              :key="weight.value"
              :disabled="weight.disabled"
              @click="selectedWeight = weight.value"
              class="px-4 py-1.5 rounded-md border text-sm font-medium transition-colors"
              :class="getOptionClass(weight.value, selectedWeight, weight.disabled)"
            >
              {{ weight.label }}
            </button>
          </div>
        </div>

        <div class="flex flex-col sm:flex-row items-start sm:items-center gap-4 mt-auto">
          <div class="flex items-center gap-3">
            <span class="text-sm font-medium text-gray-700">Số lượng</span>
            <input 
              type="number" 
              v-model="quantity" 
              min="1"
              class="w-24 px-3 py-2 border border-gray-300 rounded-lg text-center focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            />
          </div>

          <div class="flex items-center gap-3 w-full sm:w-auto mt-4 sm:mt-0">
            <button 
              @click="handleAddToCart"
              class="flex-1 sm:flex-none px-6 py-2.5 border-2 border-gray-200 text-gray-800 font-semibold rounded-lg hover:border-gray-300 hover:bg-gray-50 transition-all whitespace-nowrap"
            >
              Thêm vào Giỏ hàng
            </button>
            <button 
              @click="handleBuyNow"
              class="flex-1 sm:flex-none px-8 py-2.5 bg-blue-500 text-white font-semibold rounded-lg hover:bg-blue-600 shadow-sm transition-all whitespace-nowrap"
            >
              Mua ngay
            </button>
          </div>
        </div>

      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

import { useCartStore } from '~/stores/useCartStore'

// Khởi tạo store
const cartStore = useCartStore()

// ==========================================
// 1. ĐỊNH NGHĨA KIỂU DỮ LIỆU
// ==========================================
export interface ProductVariant {
  label: string
  value: string | number
  disabled?: boolean
}

export interface ProductDetailData {
  id: string | number
  name: string
  priceDisplay: string
  images: string[]
  discountAmount?: string
  stockRemaining?: string
  promoMessage?: string
  specifications?: ProductVariant[]
  units?: ProductVariant[]
  weights?: ProductVariant[]
  price: number
}

// ==========================================
// 2. PROPS & EMITS
// ==========================================
const props = defineProps<{
  product: ProductDetailData
}>()

const emit = defineEmits(['add-to-cart', 'buy-now'])

// ==========================================
// 3. STATE & LOGIC THƯ VIỆN ẢNH
// ==========================================
const activeImageIndex = ref(0)
const thumbnailContainer = ref<HTMLElement | null>(null)

// Xử lý cuộn khi click mũi tên Trái/Phải
const scrollThumbnails = (direction: 'left' | 'right') => {
  if (!thumbnailContainer.value) return
  const scrollAmount = 184 // Khoảng cách cuộn mỗi lần click (khoảng 2 ảnh)
  thumbnailContainer.value.scrollBy({
    left: direction === 'left' ? -scrollAmount : scrollAmount,
    behavior: 'smooth'
  })
}

// ==========================================
// 4. STATE & LOGIC LỰA CHỌN BIẾN THỂ
// ==========================================
const quantity = ref(100) // Mặc định hiển thị như trong bản thiết kế

// Hàm tự động tìm option đầu tiên đang "còn hàng" để chọn mặc định
const getFirstEnabled = (options?: ProductVariant[]) => {
  if (!options) return ''
  return options.find(opt => !opt.disabled)?.value || ''
}

// Gán giá trị mặc định cho các lựa chọn
const selectedSpec = ref(getFirstEnabled(props.product.specifications))
const selectedUnit = ref(getFirstEnabled(props.product.units))
const selectedWeight = ref(getFirstEnabled(props.product.weights))

// Tính toán CSS class cho từng trạng thái của nút Option
const getOptionClass = (value: string | number, selectedValue: string | number, disabled?: boolean) => {
  if (disabled) return 'border-gray-200 text-gray-300 bg-gray-50 cursor-not-allowed opacity-60'
  if (value === selectedValue) return 'border-blue-500 text-blue-500 bg-blue-50'
  return 'border-gray-300 text-gray-700 hover:border-blue-400'
}

// ==========================================
// 5. XỬ LÝ SỰ KIỆN MUA HÀNG
// ==========================================
// Gom dữ liệu đang chọn thành 1 object payload
const getPayload = () => {
  return {
    name: props.product.name,
    productId: props.product.id,
    quantity: quantity.value,
    spec: selectedSpec.value,
    unit: selectedUnit.value,
    weight: selectedWeight.value,
    price: props.product.price,
    images: props.product.images,
    discountAmount: props.product.discountAmount,
    stockRemaining: props.product.stockRemaining,
    promoMessage: props.product.promoMessage,
  }
}

// Bắn sự kiện lên Page cha
const handleAddToCart = () => emit('add-to-cart', getPayload())
const handleBuyNow = () => emit('buy-now', getPayload())

</script>

<style scoped>
/* Ẩn thanh cuộn mặc định của trình duyệt cho dải ảnh con */
.scrollbar-hide::-webkit-scrollbar {
  display: none;
}
.scrollbar-hide {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
</style>