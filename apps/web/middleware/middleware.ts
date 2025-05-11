import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const privatePath = ['/profile', '/checkout'];

export function middleware(request: NextRequest) {

  const { pathname } = request.nextUrl;

  // Kiểm tra xem đường dẫn hiện tại có phải là đường dẫn công khai
  const isPrivatePath = privatePath.some(path => pathname.startsWith(path));

  // Lấy cookie accessToken
  const accessToken = request.cookies.get('accesstoken')?.value;

  console.log("accessToken---", accessToken);

  // Nếu là đường dẫn công khai, cho phép truy cập mà không cần kiểm tra
  if (!isPrivatePath) {
    return NextResponse.next();
  }

  // Nếu không có accessToken và không phải là đường dẫn công khai, chuyển hướng đến trang đăng nhập
  if (!accessToken) {
    const loginUrl = new URL('/', request.url);
    // Thêm url gốc vào query params để sau khi đăng nhập có thể chuyển hướng lại
    return NextResponse.redirect(loginUrl);
  }

  // Có accessToken, cho phép truy cập
  return NextResponse.next();
}

export const config = {
  matcher: ['/profile', '/profile/:path*', '/checkout', '/checkout/:path*'],
};