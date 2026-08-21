import { ref, reactive, watch } from 'vue'

// ==========================================
// 1. MOCK DATA (DỮ LIỆU TĨNH)
// ==========================================
const categoryOptions = [
  { id: 1, label: 'Que hàn', value: 'que-han', image: 'https://placehold.co/100x100?text=que-han' },
  { id: 2, label: 'Dây hàn', value: 'day-han', image: 'https://placehold.co/100x100?text=day-han' },
  { id: 3, label: 'Cáp hàn', value: 'cap-han', image: 'https://placehold.co/100x100?text=cap-han' },
  { id: 4, label: 'Vật liệu hàn', value: 'vl-han', image: 'https://placehold.co/100x100?text=vl-han' },
  { id: 5, label: 'Vật liệu kim loại màu', value: 'vl-kl-mau', image: 'https://placehold.co/100x100?text=vl-kl-mau' },
  { id: 6, label: 'Vật liệu kim khí', value: 'vl-kim-khi', image: 'https://placehold.co/100x100?text=vl-kim-khi' },
  { id: 7, label: 'Kìm hàn', value: 'kim-han', image: 'https://placehold.co/100x100?text=kim-han' },
  { id: 8, label: 'Thuốc hàn', value: 'thuoc-han', image: 'https://placehold.co/100x100?text=thuoc-han' },
  { id: 9, label: 'Thau hàn', value: 'thau-han', image: 'https://placehold.co/100x100?text=thau-han' },
  { id: 10, label: 'Máy móc thiết bị', value: 'may-moc', image: 'https://placehold.co/100x100?text=may-moc' }
]

const brandOptions = [
  { label: 'Bohler', value: 'bohler' },
  { label: 'Kobelco', value: 'kobelco' },
  { label: 'Hyundai', value: 'hyundai' }
]

const priceOptions = [
  { id: 'under-100k', label: 'Dưới 100,000đ' },
  { id: '100k-500k', label: '100,000đ đến 500,000đ' },
  { id: '500k-1m', label: '500,000đ đến 1,000,000đ' },
  { id: '1m-5m', label: '1,000,000đ đến 5,000,000đ' },
  { id: 'over-5m', label: 'Trên 5,000,000đ' }
]

const defaultMockProducts = [
  { id: 1, name: 'Que hàn điện KT-421', image: 'https://placehold.co/400x400/white/cccccc?text=KT-421', price: '80,000đ - 200,000đ', rating: 5.0, sold: 999, isNew: true },
  { id: 2, name: 'Máy cưa đĩa CT15188-185 CROWN', image: 'https://placehold.co/400x400/white/cccccc?text=CROWN+CT15188', price: '1,000,000đ - 2,000,000đ', rating: 5.0, sold: 999, isNew: true },
  { id: 3, name: 'Que hàn thép carbon thấp GL-52', image: 'https://placehold.co/400x400/white/cccccc?text=GL-52', price: '195,120đ - 200,000đ', rating: 5.0, sold: 999, isNew: false },
  { id: 4, name: 'Máy xịt rửa CT42020 CROWN', image: 'https://placehold.co/400x400/white/cccccc?text=CT42020', price: '1,747,408đ - 2,500,000đ', rating: 5.0, sold: 999, isNew: false },
  { id: 5, name: 'Máy xịt rửa CT42020 CROWN (Demo 5)', image: 'https://placehold.co/400x400/white/cccccc?text=CT42020', price: '1,747,408đ - 2,500,000đ', rating: 5.0, sold: 999, isNew: false },
  { id: 6, name: 'Máy xịt rửa CT42020 CROWN (Demo 6)', image: 'https://placehold.co/400x400/white/cccccc?text=CT42020', price: '1,747,408đ - 2,500,000đ', rating: 5.0, sold: 999, isNew: false },
  { id: 7, name: 'Máy xịt rửa CT42020 CROWN (Demo 7)', image: 'https://placehold.co/400x400/white/cccccc?text=CT42020', price: '1,747,408đ - 2,500,000đ', rating: 5.0, sold: 999, isNew: false },
  { id: 8, name: 'Máy xịt rửa CT42020 CROWN (Demo 8)', image: 'https://placehold.co/400x400/white/cccccc?text=CT42020', price: '1,747,408đ - 2,500,000đ', rating: 5.0, sold: 999, isNew: false },
  { id: 9, name: 'Máy xịt rửa CT42020 CROWN (Demo 9)', image: 'https://placehold.co/400x400/white/cccccc?text=CT42020', price: '1,747,408đ - 2,500,000đ', rating: 5.0, sold: 999, isNew: false },
  { id: 10, name: 'Máy xịt rửa CT42020 CROWN (Demo 10)', image: 'https://placehold.co/400x400/white/cccccc?text=CT42020', price: '1,747,408đ - 2,500,000đ', rating: 5.0, sold: 999, isNew: false }
]

// ==========================================
// 2. COMPOSABLE CHÍNH
// ==========================================
export const useProducts = () => {
  // State quản lý UI
  const products = ref<any[]>([])
  const pending = ref(false)

  // Gom toàn bộ State của Filter vào 1 Object Reactive cho dễ quản lý
  const filters = reactive({
    categories: [] as string[],
    brands: [] as string[],
    price: { min: null as number | null, max: null as number | null, ranges: [] as string[] },
    stars: [] as number[]
  })

  // Hàm gọi API (Giả lập)
  const fetchProducts = async () => {
    pending.value = true
    try {
      // Giả lập thời gian chờ của server thật (800ms)
      await new Promise(resolve => setTimeout(resolve, 800))
      
      console.log('Đang gọi API với bộ lọc hiện tại:', JSON.stringify(filters))
      
      // Gán data mock
      products.value = defaultMockProducts
    } catch (error) {
      console.error('Lỗi khi tải sản phẩm', error)
    } finally {
      pending.value = false
    }
  }

  // Tự động gọi API lần đầu khi component được mount
  fetchProducts()

  // Lắng nghe sự thay đổi của bộ lọc để tự động gọi lại API
  watch(filters, () => {
    fetchProducts()
  }, { deep: true })

  return {
    // Trả về Dữ liệu tĩnh cho UI render Checkbox
    categoryOptions,
    brandOptions,
    priceOptions,
    
    // Trả về State và Hàm tương tác
    filters,
    products,
    pending,
    fetchProducts
  }
}