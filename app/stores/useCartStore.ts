import { defineStore } from 'pinia'
import { computed } from 'vue'


export interface CartItem {
//   sku: string
  productId: string | number
  name: string
  price: number
  images: string
  quantity: number
  spec?: string
  unit?: string
  discountAmount?: string;
  stockRemaining?: string;
  promoMessage?: string;
}

export const useCartStore = defineStore('cart', () => {
  const items = useCookie<CartItem[]>('dms_ecommerce_cart', {
    default: () => [],
    maxAge: 60 * 60 * 24 * 7,
    watch: true
  })

  // 2. GETTERS: Các giá trị tính toán tự động
  const totalItems = computed(() => {
    // console.log('items.value',items.value)
    return items.value.length
  })

  const totalPrice = computed(() => {
    return items.value.reduce((total: number, item: CartItem) => total + (item.price * item.quantity), 0)
  })

  // 3. ACTIONS (UTILITIES): Các hàm thao tác với giỏ hàng
  
  // Hàm Add To Cart chính
  const addToCart = (product: CartItem) => {
    // Kiểm tra xem sản phẩm (trùng ID VÀ trùng cả biến thể/quy cách) đã có trong giỏ chưa
    console.log('product',product)
    const existingItem = items.value.find(
      (item: any) => item.productId === product.productId && item.spec === product.spec
    )

    if (existingItem) {
      // Nếu có rồi thì cộng dồn số lượng
      existingItem.quantity += product.quantity
      existingItem.price = product.price
    } else {
      // Nếu chưa có thì đẩy nguyên object sản phẩm mới vào mảng
      items.value.push(product)
    }

    // Ở đây bạn có thể trigger thêm thư viện Toast Notification
    // ví dụ: toast.success('Đã thêm vào giỏ hàng!')
  }

  // Hàm cập nhật số lượng trực tiếp (dùng cho trang Giỏ hàng)
  const updateQuantity = (productId: string | number, spec: string | undefined, newQuantity: number) => {
    const item = items.value.find((i: any) => i.productId === productId && i.spec === spec)
    if (item && newQuantity > 0) {
      item.quantity = newQuantity
    }
  }

  // Hàm xóa 1 sản phẩm
  const removeFromCart = (productId: string | number, spec?: string) => {
    items.value = items.value.filter(
      (item: any) => !(item.productId === productId && item.spec === spec)
    )
  }

  // Hàm xóa toàn bộ giỏ (sau khi thanh toán thành công)
  const clearCart = () => {
    items.value = []
  }

  const getNumberProductInCart = computed(() => {
    return items.value.length || 0
  })

  return {
    items,
    totalItems,
    totalPrice,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    getNumberProductInCart
  }
})