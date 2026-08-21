export default defineEventHandler(async (event) => {
  // 1. Đọc body từ Client gửi lên (email, password)
  const body = await readBody(event)
  const config = useRuntimeConfig(event)

  try {
    // 2. Gọi thẳng đến API Backend thật để xác thực
    const response = await $fetch(`${config.public.apiBase}/v1/auth/login`, {
      method: 'POST',
      body: {
        email: body.email,
        password: body.password
      }
    })

    // Giả sử API trả về: { access_token: "abc", refresh_token: "xyz", user: {...} }
    const { access_token, refresh_token, user } = response

    // 3. LƯU TOKEN VÀO COOKIE (BẢO MẬT HTTP-ONLY)
    // - httpOnly: true -> JavaScript trên trình duyệt không thể đọc được (Chống XSS)
    // - secure: true -> Chỉ hoạt động trên HTTPS (Bật khi deploy thật)
    // - sameSite: 'strict' -> Chống tấn công CSRF
    
    // Lưu Access Token (Ví dụ sống được 15 phút)
    setCookie(event, 'access_token', access_token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 15 * 60 // 15 phút
    })

    // Lưu Refresh Token (Ví dụ sống được 7 ngày)
    setCookie(event, 'refresh_token', refresh_token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60 // 7 ngày
    })

    // 4. Chỉ trả về thông tin User cho Frontend (Tuyệt đối KHÔNG trả token ở đây)
    return {
      success: true,
      user: {
        id: user.id,
        name: user.name,
        email: user.email
      }
    }

  } catch (error: any) {
    throw createError({
      statusCode: error.response?.status || 401,
      statusMessage: 'Email hoặc mật khẩu không chính xác',
    })
  }
})