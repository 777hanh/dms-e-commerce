<template>
  <a-layout-footer class="p-2 sm:p-5 bg-white! mt-10 border-t border-gray-200 p-0">
    <div class="bg-white"></div>
    <div class=" max-w-[1280px] mx-auto px-0 sm:px-4 py-10">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10">
        
        <div>
          <h4 class="text-sm font-bold uppercase mb-4 text-gray-800">Giới thiệu</h4>
          <ul>
            <li class="mb-3"><a href="#" class="text-[13px] text-gray-500 hover:text-[#1a73e8] transition-colors duration-200">Lịch sử hình thành</a></li>
            <li class="mb-3"><a href="#" class="text-[13px] text-gray-500 hover:text-[#1a73e8] transition-colors duration-200">Triết lý kinh doanh</a></li>
            <li class="mb-3"><a href="#" class="text-[13px] text-gray-500 hover:text-[#1a73e8] transition-colors duration-200">Tầm nhìn - Sứ mệnh</a></li>
            <li class="mb-3"><a href="#" class="text-[13px] text-gray-500 hover:text-[#1a73e8] transition-colors duration-200">Chiến lược phát triển</a></li>
            <li class="mb-3"><a href="#" class="text-[13px] text-gray-500 hover:text-[#1a73e8] transition-colors duration-200">Cam kết chất lượng</a></li>
          </ul>
        </div>

        <div>
          <h4 class="text-sm font-bold uppercase mb-4 text-gray-800">Sản phẩm</h4>
          <ul>
            <li class="mb-3"><a href="#" class="text-[13px] text-gray-500 hover:text-[#1a73e8] transition-colors duration-200">Que hàn</a></li>
            <li class="mb-3"><a href="#" class="text-[13px] text-gray-500 hover:text-[#1a73e8] transition-colors duration-200">Dây hàn</a></li>
            <li class="mb-3"><a href="#" class="text-[13px] text-gray-500 hover:text-[#1a73e8] transition-colors duration-200">Cáp hàn</a></li>
            <li class="mb-3"><a href="#" class="text-[13px] text-gray-500 hover:text-[#1a73e8] transition-colors duration-200">Vật liệu kim loại</a></li>
            <li class="mb-3"><a href="#" class="text-[13px] text-gray-500 hover:text-[#1a73e8] transition-colors duration-200">Máy móc thiết bị</a></li>
          </ul>
        </div>

        <div>
          <h4 class="text-sm font-bold uppercase mb-4 text-gray-800">Hỗ trợ khách hàng</h4>
          <ul>
            <li class="mb-3"><a href="#" class="text-[13px] text-gray-500 hover:text-[#1a73e8] transition-colors duration-200">Chính sách thanh toán</a></li>
            <li class="mb-3"><a href="#" class="text-[13px] text-gray-500 hover:text-[#1a73e8] transition-colors duration-200">Phương thức vận chuyển</a></li>
            <li class="mb-3"><a href="#" class="text-[13px] text-gray-500 hover:text-[#1a73e8] transition-colors duration-200">Chính sách đổi trả</a></li>
            <li class="mb-3"><a href="#" class="text-[13px] text-gray-500 hover:text-[#1a73e8] transition-colors duration-200">Chính sách bảo mật</a></li>
          </ul>
        </div>

        <div class="lg:col-span-2">
          <h4 class="text-sm font-bold uppercase mb-4 text-gray-800">Hãy để chúng tôi liên lạc với bạn</h4>
          <div class="flex mb-3">
            <input 
              type="email" 
              placeholder="Nhập email của bạn..." 
              class="flex-1 px-3 py-2 border border-gray-300 rounded-l focus:outline-none focus:border-[#1a73e8]"
            >
            <button class="bg-[#1a73e8] text-white px-4 py-2 rounded-r font-medium hover:bg-blue-700 transition">
              Đăng ký
            </button>
          </div>
          <p class="text-xs text-gray-500 mb-4 leading-relaxed">
            Đăng ký nhận email của chúng tôi để nhận được ưu đãi lớn nhất, cập nhật và các sự kiện mới.
          </p>
          <div class="flex gap-4 text-xl text-gray-600">
            <div class="w-[42px] h-[42px] bg-gray-100 rounded-2xl flex justify-center items-center">
              <i class="fab fa-facebook cursor-pointer hover:text-[#1a73e8] transition"></i>
            </div>
            <div class="w-[42px] h-[42px] bg-gray-100 rounded-2xl flex justify-center items-center">
              <i class="fab fa-instagram cursor-pointer hover:text-[#e1306c] transition"></i>
            </div>
            <div class="w-[42px] h-[42px] bg-gray-100 rounded-2xl flex justify-center items-center">
              <i class="fab fa-youtube cursor-pointer hover:text-[#ff0000] transition"></i>
            </div>
          </div>
        </div>

        <div>
          <h4 class="text-sm font-bold uppercase mb-4 text-gray-800">Tải ứng dụng</h4>
          <div class="flex flex-col gap-3">
            <div class="border border-gray-300 px-3 py-2 rounded-xl! flex items-center gap-3 cursor-pointer hover:border-[#1a73e8] transition w-full justify-center">
              <img src="/assets/svg/apple.svg" alt="Apple Icon" class="w-6 h-6 object-contain" />
              <div class="leading-tight">
                <div class="text-[10px] text-gray-500">Tải ứng dụng trên</div>
                <strong class="text-sm text-gray-800">App Store</strong>
              </div>
            </div>
            <div class="border border-gray-300 px-3 py-2 rounded-xl! flex items-center gap-3 cursor-pointer hover:border-[#1a73e8] transition w-full justify-center">
              <img src="/assets/svg/google-play-1.svg" alt="Google Play Icon" class="w-6 h-6 object-contain" />
              <div class="leading-tight">
                <div class="text-[10px] text-gray-500">Tải ứng dụng trên</div>
                <strong class="text-sm text-gray-800">Google Play</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="relative left-1/2 right-1/2 -translate-x-1/2 w-screen bg-[#F5F5F5] border-y border-gray-200 py-20">
      <div class="max-w-[1200px] mx-auto px-4">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div class="flex items-center gap-4">
            <i class="fas fa-truck text-3xl text-gray-500"></i>
            <div>
              <h5 class="text-sm font-bold">Giao hàng nhanh và miễn phí</h5>
              <p class="text-xs text-gray-500 mt-1">Miễn phí vận chuyển trong nội thành</p>
            </div>
          </div>
          <div class="flex items-center gap-4">
            <i class="fas fa-headset text-3xl "></i>
            <div>
              <h5 class="text-sm font-bold text-gray-800">Hỗ trợ khách hàng 24/7</h5>
              <p class="text-xs text-gray-500 mt-1">Hỗ trợ khách hàng nhiệt tình 24/7</p>
            </div>
          </div>
          <div class="flex items-center gap-4">
            <i class="far fa-credit-card text-3xl text-gray-500"></i>
            <div>
              <h5 class="text-sm font-bold text-gray-800">Thanh toán dễ dàng</h5>
              <p class="text-xs text-gray-500 mt-1">Đa dạng phương thức thanh toán</p>
            </div>
          </div>
          <div class="flex items-center gap-4">
            <i class="fas fa-store text-3xl text-gray-500"></i>
            <div>
              <h5 class="text-sm font-bold text-gray-800">Hệ thống cửa hàng toàn quốc</h5>
              <p class="text-xs text-gray-500 mt-1">Hệ thống rộng khắp trên cả nước</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="bg-white text-center py-8 text-xs text-gray-500 leading-loose">
      <div class="max-w-[1200px] mx-auto px-4">
        <div class="text-2xl font-bold text-black mb-2 inline-flex items-center gap-2">
          <i class="fas fa-box-open text-[#facc15]"></i> Kim<span class="text-[#facc15]">Tin</span>
        </div>
        <strong class="block text-sm text-gray-800 mb-1">CÔNG TY CỔ PHẦN TẬP ĐOÀN KIM TÍN (KIM TIN GROUP)</strong>
        <p>Địa chỉ: 55-59 Đường Nguyễn Thị Định, Phường Thạnh Mỹ Lợi, TP Thủ Đức, Thành phố Hồ Chí Minh, Việt Nam</p>
        <p>Điện thoại: (028) 3950 6818 - Fax: (028) 3950 6817</p>
        <p>Mã số doanh nghiệp: 0303788780, đăng ký lần đầu ngày 06/05/2005</p>
        <p class="mt-2">© 2026 Bản quyền thuộc về Công ty Cổ phần Tập đoàn Kim Tín.</p>
      </div>
    </div>
  </a-layout-footer>
</template>

<script setup>
import apple from '@/assets/svg/apple.svg';
import google_play from '@/assets/svg/google-play-1.svg';
// Bạn có thể khai báo logic cho form đăng ký email ở đây trong tương lai
</script>

<style>
@media (max-width: 768px) {
  .ant-layout-footer {
    padding: 0.5rem 10px !important;
  }
}
</style>
