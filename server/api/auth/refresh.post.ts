export default defineEventHandler(async (event) => {
  // 1. Lấy refresh_token từ Cookie (Trình duyệt tự động gửi lên)
  const refreshToken = getCookie(event, 'refresh_token')
  const config = useRuntimeConfig(event)

  if (!refreshToken) {
    throw createError({
      statusCode: 401,
      statusMessage: 'Không tìm thấy Refresh Token, vui lòng đăng nhập lại.',
    })
  }

  try {
    // 2. Mang refresh_token xuống Backend thật để đổi lấy access_token mới
    const response = await $fetch(`${config.public.apiBase}/v1/auth/refresh`, {
      method: 'POST',
      body: {
        refresh_token: refreshToken
      }
    })

    const { access_token, refresh_token: new_refresh_token } = response

    // 3. Cập nhật lại Access Token mới vào Cookie
    setCookie(event, 'access_token', access_token, {
      httpOnly: true,
      secure: import.meta.env.PROD,
      sameSite: 'strict',
      maxAge: 15 * 60 // 15 phút
    })

    // (Tùy chọn) Nếu Backend thật trả về cả Refresh Token mới, thì cập nhật luôn
    if (new_refresh_token) {
      setCookie(event, 'refresh_token', new_refresh_token, {
        httpOnly: true,
        secure: import.meta.env.PROD,
        sameSite: 'strict',
        maxAge: 7 * 24 * 60 * 60 // 7 ngày
      })
    }

    return { success: true }

  } catch (error) {
    // 4. Nếu Refresh Token cũng hết hạn hoặc bị lỗi -> Xóa hết Cookie để dọn rác
    deleteCookie(event, 'access_token')
    deleteCookie(event, 'refresh_token')
    
    throw createError({
      statusCode: 401,
      statusMessage: 'Phiên đăng nhập đã hết hạn hoàn toàn.',
    })
  }
})