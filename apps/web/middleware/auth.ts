import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const isProfilePage = request.nextUrl.pathname.startsWith('/profile')
  const isLoggedOut = !request.cookies.has('accessToken')

  if (isProfilePage && isLoggedOut) {
    // Chuyển hướng về trang chủ và lưu lại URL hiện tại để có thể chuyển hướng lại sau khi đăng nhập
    const response = NextResponse.redirect(new URL('/', request.url))
    response.cookies.set('redirectUrl', request.nextUrl.pathname)
    return response
  }

  return NextResponse.next()
}

export const config = {
  matcher: '/profile/:path*'
}
