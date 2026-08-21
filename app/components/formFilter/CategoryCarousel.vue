<template>
  <div class="bg-white p-6 rounded-xl shadow-sm w-screen max-w-[1280px] mx-auto">
    <h3 class="text-lg font-bold text-gray-800 mb-5 uppercase">{{ title }}</h3>
     
    <div class="relative flex items-center">
      <button 
        v-show="showLeft" 
        class="absolute -left-5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center z-10 shadow-md transition-transform hover:scale-105 bg-gray-200 text-gray-600"
        @click="scroll('left')"
        aria-label="Previous"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
      </button>

      <div 
        ref="scrollContainer" 
        class="flex gap-4 overflow-x-auto scroll-smooth p-1 hide-scrollbar" 
        @scroll="checkScroll"
      >
        <div 
          v-for="item in categories" 
          :key="item.id" 
          class="flex-none w-[140px] flex flex-col items-center border border-gray-100 rounded-xl py-4 px-2 transition-colors hover:border-gray-300 bg-white cursor-pointer group"
          @click="selectCategory(item)"
        >
          <div class="w-[100px] h-[100px] flex items-center justify-center mb-3">
            <img :src="item.image" :alt="item.label" loading="lazy" class="max-w-full max-h-full object-contain rounded-md group-hover:scale-105 transition-transform" />
          </div>
          <span class="text-sm text-gray-800 text-center font-medium leading-tight">
            {{ item.label }}
          </span>
        </div>
      </div>

      <button 
        v-show="showRight" 
        class="absolute -right-5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center z-10 shadow-md transition-transform hover:scale-105 bg-yellow-400 text-white"
        @click="scroll('right')"
        aria-label="Next"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, nextTick } from 'vue'

interface CategoryItem {
  id: string | number
  label: string
  value: string
  image: string
}

const props = withDefaults(defineProps<{
  categories: CategoryItem[]
  title?: string
}>(), {
  title: 'DANH MỤC'
})

// Emit sự kiện khi người dùng click vào một danh mục (Tùy chọn)
const emit = defineEmits<{
  (e: 'select', category: CategoryItem): void
}>()

const scrollContainer = ref<HTMLElement | null>(null)
const showLeft = ref(false)
const showRight = ref(false)

const checkScroll = () => {
  if (!scrollContainer.value) return
  
  const { scrollLeft, scrollWidth, clientWidth } = scrollContainer.value
  showLeft.value = scrollLeft > 0
  showRight.value = Math.ceil(scrollLeft + clientWidth) < scrollWidth - 1
}

const scroll = (direction: 'left' | 'right') => {
  if (!scrollContainer.value) return
  const scrollAmount = 400 
  
  scrollContainer.value.scrollBy({
    left: direction === 'left' ? -scrollAmount : scrollAmount,
    behavior: 'smooth'
  })
}

// Xử lý khi click vào danh mục
const selectCategory = (item: CategoryItem) => {
  emit('select', item)
}

onMounted(async () => {
  await nextTick()
  checkScroll()
  window.addEventListener('resize', checkScroll)
})

onUnmounted(() => {
  window.removeEventListener('resize', checkScroll)
})
</script>

<style scoped>
.hide-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
.hide-scrollbar::-webkit-scrollbar {
  display: none;
}
</style>