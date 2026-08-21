<template>
  <div class="py-4 border-b border-gray-100 last:border-0">
    <div
      class="flex items-center justify-between cursor-pointer mb-3 select-none"
      @click="isExpanded = !isExpanded"
    >
      <h3 class="font-semibold text-gray-900 text-base">{{ title }}</h3>
      <Icon
        name="lucide:chevron-up"
        class="w-5 h-5 text-gray-600 transition-transform duration-300"
        :class="{ 'rotate-180': !isExpanded }"
      />
    </div>

    <div 
      class="grid transition-all duration-300 ease-in-out"
      :class="isExpanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'"
    >
      <div class="overflow-hidden">
        <div class="flex flex-col gap-3 py-1">
          <label
            v-for="option in displayedOptions"
            :key="option.value"
            class="flex items-center gap-3 cursor-pointer group"
          >
            <input
              type="checkbox"
              :value="option.value"
              v-model="selectedValues"
              class="w-4 h-4 border-gray-300 rounded text-blue-600 focus:ring-blue-500 cursor-pointer"
            />
            <span class="text-gray-700 group-hover:text-gray-900">{{ option.label }}</span>
          </label>
        </div>

        <button
          v-if="options.length > limit"
          @click="showAll = !showAll"
          class="mt-3 text-blue-500 hover:text-blue-600 font-medium text-sm flex items-center gap-1"
        >
          {{ showAll ? 'Thu gọn' : 'Xem tất cả' }}
          <Icon 
            :name="showAll ? 'lucide:arrow-up' : 'lucide:arrow-right'" 
            class="w-4 h-4" 
          />
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
// Định nghĩa kiểu dữ liệu cho option
export interface FilterOption {
  label: string
  value: string | number
}

const props = withDefaults(defineProps<{
  title: string
  options: FilterOption[]
  modelValue: (string | number)[]
  defaultExpanded?: boolean
  limit?: number // Số lượng item hiện ban đầu
}>(), {
  defaultExpanded: true,
  limit: 6 // Khớp với khoảng 6 item như trong ảnh của bạn
})

const emit = defineEmits(['update:modelValue'])

// State quản lý UI
const isExpanded = ref(props.defaultExpanded)
const showAll = ref(false)

// Đồng bộ v-model với component cha
const selectedValues = computed({
  get: () => props.modelValue,
  set: (val) => emit('update:modelValue', val)
})

// Tính toán list hiển thị dựa trên nút "Xem tất cả"
const displayedOptions = computed(() => {
  if (showAll.value || props.options.length <= props.limit) {
    return props.options
  }
  return props.options.slice(0, props.limit)
})
</script>