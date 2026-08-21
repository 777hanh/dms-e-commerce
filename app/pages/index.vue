<script setup lang="ts">
import CheckboxFilter from '~/components/formFilter/CheckboxFilter.vue'
import FilterPrice from '~/components/formFilter/FilterPrice.vue'
import FilterRating from '~/components/formFilter/FilterRating.vue'
import ProductCard from '~/components/cards/productCard.vue'
import CategoryCarousel from '~/components/formFilter/CategoryCarousel.vue'

// Gọi composable (Nuxt tự động import)
const { 
  categoryOptions, 
  priceOptions, 
  filters, 
  products, 
  pending 
} = useProducts()

const handleCategorySelect = (category: any) => {
  console.log(category)
}

const handleSectionFilter = (filterPayload: { categoryId: string, sortType: string }) => {
  console.log('User vừa đổi bộ lọc Section:', filterPayload)
  // Thực hiện gọi hàm fetchProducts() trong composable với tham số mới ở đây
}

</script>
<template>
  <div class="max-w-[1440px] mx-auto md:px-4 py-0 flex gap-6 items-start bg-[#f8f9fa] min-h-screen">
    
    <!-- <aside class="w-[200px] flex-shrink-0 sticky top-4">
      <div class="border border-[#E5E5E5] bg-white rounded-xl p-4 flex flex-col shadow-sm">
        
        <CheckboxFilter 
          title="Danh mục" 
          :options="categoryOptions" 
          v-model="filters.categories" 
          :limit="6" 
        />
        
        <FilterPrice 
          v-model="filters.price" 
          :predefinedRanges="priceOptions" 
          class="mt-4" 
        />
        
        <FilterRating
          title="Đánh giá"
          v-model="filters.stars"
          class="mt-4"
        />
        
      </div>
    </aside> -->

    <main class="flex-1 flex flex-col gap-10">
      
      <section>
         <div class="flex flex-col py-4">


          <div class="flex w-full">
            <CategoryCarousel :categories="categoryOptions" title="Danh Mục" @select="handleCategorySelect" />
          </div>
        </div>

        
       
      
        <ProductSection 
      :products="products"
      @filter-changed="handleSectionFilter"
    />

     <div class="flex flex-col bg-white rounded-xl p-4 mt-4">
            <div class="flex items-center justify-between mb-4">
            <h2 class="text-[18] font-bold text-gray-800 uppercase">
              Sản phẩm đã xem
            </h2>
            <a href="#" class="text-sm text-blue-500 hover:underline">Xem tất cả &rarr;</a>
          </div>

          <div class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
            <ProductCard 
              v-for="item in products" 
              :key="item.id" 
              :product="item" 
            />
          </div>
        </div>
      </section>

    </main>

  </div>
</template>