<template>
  <footer class="bg-white mt-10 border-t border-gray-200">
    
    <div class="max-w-[1200px] mx-auto px-4 py-10">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
        
        <div>
          <h4 class="text-sm font-bold uppercase mb-4 text-gray-800">Giới thiệu</h4>
          <ul class="footer-links">
            <li><a href="#">Lịch sử hình thành</a></li>
            <li><a href="#">Triết lý kinh doanh</a></li>
            <li><a href="#">Tầm nhìn - Sứ mệnh</a></li>
            <li><a href="#">Chiến lược phát triển</a></li>
            <li><a href="#">Cam kết chất lượng</a></li>
          </ul>
        </div>

        <div>
          <h4 class="text-sm font-bold uppercase mb-4 text-gray-800">Sản phẩm</h4>
          <ul class="footer-links">
            <li><a href="#">Que hàn</a></li>
            <li><a href="#">Dây hàn</a></li>
            <li><a href="#">Cáp hàn</a></li>
            <li><a href="#">Vật liệu kim loại</a></li>
            <li><a href="#">Máy móc thiết bị</a></li>
          </ul>
        </div>

        <div>
          <h4 class="text-sm font-bold uppercase mb-4 text-gray-800">Hỗ trợ khách hàng</h4>
          <ul class="footer-links">
            <li><a href="#">Chính sách thanh toán</a></li>
            <li><a href="#">Phương thức vận chuyển</a></li>
            <li><a href="#">Chính sách đổi trả</a></li>
            <li><a href="#">Chính sách bảo mật</a></li>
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
            <i class="fab fa-facebook cursor-pointer hover:text-[#1a73e8] transition"></i>
            <i class="fab fa-instagram cursor-pointer hover:text-[#e1306c] transition"></i>
            <i class="fab fa-youtube cursor-pointer hover:text-[#ff0000] transition"></i>
          </div>
        </div>

        <div>
          <h4 class="text-sm font-bold uppercase mb-4 text-gray-800">Tải ứng dụng</h4>
          <div class="flex flex-col gap-3">
            <div class="app-btn">
              <i class="fab fa-apple text-2xl"></i>
              <div class="leading-tight">
                <div class="text-[10px] text-gray-500">Tải ứng dụng trên</div>
                <strong class="text-sm text-gray-800">App Store</strong>
              </div>
            </div>
            <div class="app-btn">
              <i class="fab fa-google-play text-2xl"></i>
              <div class="leading-tight">
                <div class="text-[10px] text-gray-500">Tải ứng dụng trên</div>
                <strong class="text-sm text-gray-800">Google Play</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="border-y border-gray-200 py-6">
      <div class="max-w-[1200px] mx-auto px-4">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div class="flex items-center gap-4">
            <i class="fas fa-truck text-3xl text-gray-500"></i>
            <div>
              <h5 class="text-sm font-bold text-gray-800">Giao hàng nhanh và miễn phí eheh</h5>
              <p class="text-xs mt-1">Miễn phí vận chuyển trong nội thành</p>
            </div>
          </div>
          <div class="flex items-center gap-4">
            <i class="fas fa-headset text-3xl text-gray-500"></i>
            <div>
              <h5 class="text-sm font-bold text-gray-800">Hỗ trợ khách hàng 24/7</h5>
              <p class="text-xs mt-1">Hỗ trợ khách hàng nhiệt tình 24/7</p>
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

    <div class="text-center py-8 text-xs text-gray-500 leading-loose">
      <div class="max-w-[1200px] mx-auto px-4">
        <div class="text-2xl font-bold text-black mb-2 inline-flex items-center gap-2">
          <i class="fas fa-box-open text-[#facc15]"></i> Kim<span class="text-[#facc15]">Tin</span>
        </div>
        <strong class="block text-sm text-gray-800 mb-1">CÔNG TY CỔ PHẦN TẬP ĐOÀN KIM TÍN (KIM TIN GROUP)</strong>
        <p>Địa chỉ: 55-59 Đường Nguyễn Thị Định, Phường Thạnh Mỹ Lợi, TP Thủ Đức, Thành phố Hồ Chí Minh, Việt Nam</p>
        <p>Điện thoại: (028) 3950 6818 - Fax: (028) 3950 6817</p>
        <p>Mã số doanh nghiệp: 0303788780, đăng ký lần đầu ngày 06/05/2005, đăng ký thay đổi lần thứ 21 ngày 28/08/2021</p>
        <p class="mt-2">© 2026 Bản quyền thuộc về Công ty Cổ phần Tập đoàn Kim Tín.</p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
/* Kết hợp CSS cho các liên kết và nút bấm lặp lại */
.footer-links li {
  @apply mb-3;
}
.footer-links a {
  @apply text-[13px] text-gray-500 hover:text-[#1a73e8] transition-colors duration-200;
}
.app-btn {
  @apply border border-gray-300 px-3 py-2 rounded flex items-center gap-3 cursor-pointer hover:border-[#1a73e8] transition w-fit;
}
</style>