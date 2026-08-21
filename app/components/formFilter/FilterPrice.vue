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
        
        <div class="mb-4">
          <div class="flex flex-col gap-2">
            <div>
              <label class="text-sm text-gray-600 mb-1 block">Từ</label>
              <input
                type="text"
                v-model="displayMin"
                @input="handleInput('min', $event)"
                @blur="emitUpdate"
                placeholder="0đ"
                class="w-full px-3 py-1.5 text-sm border border-gray-300 rounded focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              />
            </div>
            <div>
              <label class="text-sm text-gray-600 mb-1 block">Đến</label>
              <input
                type="text"
                v-model="displayMax"
                @input="handleInput('max', $event)"
                @blur="emitUpdate"
                placeholder="0đ"
                class="w-full px-3 py-1.5 text-sm border border-gray-300 rounded focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>

        <div class="flex flex-col gap-3 py-1">
          <label
            v-for="option in predefinedRanges"
            :key="option.id"
            class="flex items-center gap-3 cursor-pointer group"
          >
            <input
              type="checkbox"
              :value="option.id"
              v-model="selectedRanges"
              @change="emitUpdate"
              class="w-4 h-4 border-gray-300 rounded text-blue-600 focus:ring-blue-500 cursor-pointer"
            />
            <span class="text-gray-700 text-sm group-hover:text-gray-900">
              {{ option.label }}
            </span>
          </label>
        </div>

      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'

import { formatCurrency } from '~/utils/utils';


export interface PriceRangeOption {
  id: string
  label: string
}

export interface PriceFilterState {
  min: number | null
  max: number | null
  ranges: string[]
}

const props = withDefaults(defineProps<{
  title?: string
  modelValue: PriceFilterState
  predefinedRanges: PriceRangeOption[]
  defaultExpanded?: boolean
}>(), {
  title: 'Khoảng giá',
  defaultExpanded: true
})

const emit = defineEmits(['update:modelValue'])

// Trạng thái Accordion
const isExpanded = ref(props.defaultExpanded)

// State quản lý giá trị thật (number) và giá trị hiển thị (string có dấu phẩy)
const rawMin = ref<number | null>(props.modelValue.min)
const rawMax = ref<number | null>(props.modelValue.max)
const displayMin = ref(formatCurrency(props.modelValue.min))
const displayMax = ref(formatCurrency(props.modelValue.max))

// State quản lý checkbox
const selectedRanges = ref<string[]>(props.modelValue.ranges)



// Xử lý khi user gõ vào ô input
const handleInput = (type: 'min' | 'max', event: Event) => {
  const target = event.target as HTMLInputElement
  const rawValue = target.value.replace(/\D/g, '') // Xóa hết chữ và ký tự đặc biệt
  const numericValue = rawValue ? parseInt(rawValue, 10) : null

  if (type === 'min') {
    rawMin.value = numericValue
    displayMin.value = formatCurrency(numericValue)
    // Cập nhật lại vị trí con trỏ (tránh bị nhảy về cuối ô khi gõ)
  } else {
    rawMax.value = numericValue
    displayMax.value = formatCurrency(numericValue)
  }
}

// Bắn dữ liệu tổng hợp lên component cha
const emitUpdate = () => {
  emit('update:modelValue', {
    min: rawMin.value,
    max: rawMax.value,
    ranges: selectedRanges.value
  })
}

// Đồng bộ từ props (nếu parent reset filter)
watch(() => props.modelValue, (newVal) => {
  rawMin.value = newVal.min
  rawMax.value = newVal.max
  displayMin.value = formatCurrency(newVal.min)
  displayMax.value = formatCurrency(newVal.max)
  selectedRanges.value = newVal.ranges
}, { deep: true })
</script>