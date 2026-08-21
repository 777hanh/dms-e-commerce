<template>
  <section class="bg-white rounded-xl shadow-sm border border-gray-100 p-4 w-screen md:w-full">
    
    <div class="flex flex-col xl:flex-row items-start xl:items-center justify-between border-b border-gray-100 pb-0 mb-4 gap-4 xl:gap-0">
      
      <div 
        ref="dropdownRef"
        class="relative group pb-2 xl:pb-0"
      >
        <button 
          @click="isCategoryPopupOpen = !isCategoryPopupOpen"
          class="flex items-center gap-1 text-base font-bold text-gray-800 uppercase hover:text-blue-600 transition-colors"
        >
          {{ currentCategory?.label }}
          <Icon 
            name="lucide:chevron-right" 
            class="w-5 h-5 transition-transform duration-200"
            :class="{ 'rotate-90': isCategoryPopupOpen }"
          />
        </button>

        <transition
          enter-active-class="transition ease-out duration-200"
          enter-from-class="opacity-0 translate-y-1"
          enter-to-class="opacity-100 translate-y-0"
          leave-active-class="transition ease-in duration-150"
          leave-from-class="opacity-100 translate-y-0"
          leave-to-class="opacity-0 translate-y-1"
        >
          <div 
            v-show="isCategoryPopupOpen"
            class="absolute top-full left-0 mt-2 w-56 bg-white border border-gray-100 rounded-lg shadow-lg z-20 py-2 max-h-64 overflow-y-auto custom-scrollbar"
          >
            <button
              v-for="cat in categoryOptions"
              :key="cat.value"
              @click="selectCategory(cat)"
              class="w-full text-left px-4 py-2 text-sm transition-colors hover:bg-gray-50"
              :class="currentCategory?.value === cat.value ? 'text-blue-600 font-semibold bg-blue-50/50' : 'text-gray-700'"
            >
              {{ cat.label }}
            </button>
          </div>
        </transition>
      </div>

      <div class="flex items-center gap-6 overflow-x-auto w-full md:w-auto sm:max-w-full scrollbar-hide">
        <button
          v-for="tab in sortTabs"
          :key="tab.id"
          @click="activeTab = tab.id"
          class="text-sm font-medium whitespace-nowrap pb-3 border-b-2 transition-colors relative top-[1px]"
          :class="[
            activeTab === tab.id 
              ? 'text-blue-500 border-blue-500' 
              : 'text-gray-500 border-transparent hover:text-gray-800'
          ]"
        >
          {{ tab.label }}
        </button>
      </div>
    </div>

    <div class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-1 md:gap-3">
      <ProductCard 
        v-for="item in products" 
        :key="item.id" 
        :product="item" 
      />
    </div>

  </section>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { onClickOutside } from '@vueuse/core'
import ProductCard from '~/components/cards/productCard.vue'
import { useProducts } from '@/composables/useProducts'

// Tự động lấy danh sách Category từ Composable
const { categoryOptions } = useProducts()

// ==========================================
// 1. LOGIC DANH MỤC (POPUP)
// ==========================================
// Mặc định chọn thằng đầu tiên trong list (Que hàn)
const currentCategory = ref(categoryOptions[0])
const isCategoryPopupOpen = ref(false)
const dropdownRef = ref<HTMLElement | null>(null)

onClickOutside(dropdownRef, () => {
  isCategoryPopupOpen.value = false
})

const selectCategory = (cat: typeof categoryOptions[0]) => {
  currentCategory.value = cat
  isCategoryPopupOpen.value = false
}

export interface Product {
  id: string | number
  name: string
  image: string
  price: string // Dạng chuỗi vì có thể là khoảng giá "80,000đ - 200,000đ"
  rating: number
  sold: number | string
  isNew?: boolean
}
// ==========================================
// 2. DATA & LOGIC TABS BỘ LỌC
// ==========================================
const sortTabs : Array<{ id: string, label: string }> = [
  { id: 'newest', label: 'Mới nhất' },
  { id: 'best-selling', label: 'Bán chạy' },
  { id: 'most-viewed', label: 'Xem nhiều' },
  { id: 'price-asc', label: 'Giá từ Thấp - Cao' },
  { id: 'price-desc', label: 'Giá từ Cao - Thấp' },
]

const activeTab = ref(sortTabs[0]?.id)

// ==========================================
// 3. PROPS & EMITS
// ==========================================
const props = defineProps<{
  products: Product[]
}>()

const emit = defineEmits(['filter-changed'])

// Truyền value (ví dụ: 'que-han') thay vì id để đồng nhất với Checkbox Filter
watch([currentCategory, activeTab], ([newCat, newTab]) => {
  emit('filter-changed', {
    categoryValue: newCat?.value, 
    sortType: newTab
  })
})
</script>

<style scoped>
/* Ẩn thanh cuộn cho dải tab trên mobile */
.scrollbar-hide::-webkit-scrollbar {
  display: none;
}
.scrollbar-hide {
  -ms-overflow-style: none;
  scrollbar-width: none;
}

/* Tùy chỉnh thanh cuộn cho dropdown popup mỏng, đẹp hơn */
.custom-scrollbar::-webkit-scrollbar {
  width: 4px;
}
.custom-scrollbar::-webkit-scrollbar-track {
  background: transparent;
}
.custom-scrollbar::-webkit-scrollbar-thumb {
  background-color: #e5e7eb;
  border-radius: 20px;
}
</style>