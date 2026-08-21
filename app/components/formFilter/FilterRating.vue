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
            v-for="rating in ratingOptions"
            :key="rating.value"
            class="flex items-center gap-3 cursor-pointer group"
          >
            <input
              type="checkbox"
              :value="rating.value"
              v-model="selectedRatings"
              class="w-4 h-4 border-gray-300 rounded text-blue-600 focus:ring-blue-500 cursor-pointer"
            />
            
            <div class="flex items-center gap-1">
              <Icon
                v-for="star in 5"
                :key="star"
                name="lucide:star"
                class="w-4 h-4 transition-colors duration-200"
                :class="star <= rating.value 
                  ? 'text-yellow-400 fill-yellow-400' 
                  : 'text-gray-300 fill-gray-300'"
              />
            </div>
            
            </label>
        </div>

        <button
          @click="showAll = !showAll"
          class="mt-4 text-blue-500 hover:text-blue-600 font-medium text-sm flex items-center gap-1"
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

const props = withDefaults(defineProps<{
  title?: string
  modelValue: number[]
  defaultExpanded?: boolean
}>(), {
  title: 'Đánh giá',
  defaultExpanded: true
})

const emit = defineEmits(['update:modelValue'])

const isExpanded = ref(props.defaultExpanded)
const showAll = ref(false)

// Khởi tạo 5 mốc đánh giá từ 5 sao xuống 1 sao
const ratingOptions = [
  { value: 5 },
  { value: 4 },
  { value: 3 },
  { value: 2 },
  { value: 1 }
]

// Đồng bộ v-model với component cha
const selectedRatings = computed({
  get: () => props.modelValue,
  set: (val) => emit('update:modelValue', val)
})
</script>