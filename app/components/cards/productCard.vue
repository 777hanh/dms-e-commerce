<template>
  <NuxtLink 
    :to="`/products/${product.id}`" 
    class="card text-[14] group flex flex-col bg-white border border-gray-200 rounded-xl p-2 relative hover:shadow-md transition-all duration-300"
  >
    <div 
      v-if="product.isNew" 
      class="absolute top-0 left-0 bg-[#FFD700] text-black font-bold text-xs px-3 py-1.5 rounded-tl-xl z-10"
      style="clip-path: polygon(0 0, 100% 0, 75% 100%, 0% 100%);"
    >
      Mới
    </div>

    <div class="aspect-square w-full mb-3 overflow-hidden rounded-lg relative flex items-center justify-center bg-white pt-4">
      <img 
        :src="product.image" 
        :alt="product.name" 
        class="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
      />
    </div>

    <div class="flex flex-col flex-1">
      <h3 
        class=" font-normal text-gray-800 line-clamp-2 min-h-[40px] leading-snug mb-1"
        :title="product.name"
      >
        {{ product.name }}
      </h3>
      
      <div class="text-red-500 font-semibold text-sm sm:text-base mb-2">
        {{ product.price }}
      </div>

      <div class="flex items-center gap-2 mt-auto">
        <div class="flex items-center gap-1 bg-[#FFF4D2] text-[#B45309] px-1.5 py-0.5 rounded text-xs font-bold">
          <Icon name="lucide:star" class="w-3.5 h-3.5 fill-current" />
          <span>{{ product.rating.toFixed(1) }}</span>
        </div>
        
        <span class="text-xs text-gray-500">{{ product.sold }} đã bán</span>
      </div>
    </div>
  </NuxtLink>
</template>

<script setup lang="ts">


// Định nghĩa cấu trúc dữ liệu của 1 sản phẩm
export interface Product {
  id: string | number
  name: string
  image: string
  price: string // Dạng chuỗi vì có thể là khoảng giá "80,000đ - 200,000đ"
  rating: number
  sold: number | string
  isNew?: boolean
}

// Nhận dữ liệu từ component cha truyền vào
defineProps<{
  product: Product
}>()
</script>

<style scoped>
.card {
    transition: all 0.3s ease;
    overflow: hidden;
    background-color: #ffffff;
    max-width: 200px;
}

.card:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 24px rgba(0,0,0,0.15);
    border-color: #e2e8f0;
}

.card:hover .group-hover\:scale-105 {
    transform: scale(1.05);
}

.card:hover img {
    opacity: 0.9;
}

.card:hover .group-hover\:text-gray-900 {
    color: #111827;
}

/* Hình ảnh sẽ tự động scale up đẹp hơn */
.card img {
    transition: transform 0.5s ease;
}
</style>