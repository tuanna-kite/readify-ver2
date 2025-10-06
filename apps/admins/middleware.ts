import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { cookies } from 'next/headers';

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Get cookies
  const cookieStore = await cookies();
  const accessToken = cookieStore.get('accessToken')?.value;

  // Define public routes that don't require authentication
  const publicRoutes = ['/auth/login', '/auth/signup', '/api/auth/sign-in'];

  // Check if the current path is a public route
  const isPublicRoute = publicRoutes.some(route => pathname.startsWith(route));

  // If accessing a public route, allow access
  if (isPublicRoute) {
    return NextResponse.next();
  }

  // If no access token and trying to access protected route, redirect to login
  if (!accessToken && pathname !== '/auth/login') {
    const loginUrl = new URL('/auth/login', request.url);
    loginUrl.searchParams.set('redirect', pathname);
    return NextResponse.redirect(loginUrl);
  }

  // If has token and trying to access login page, redirect to dashboard
  if (accessToken && pathname === '/auth/login') {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  // If has token and accessing root, redirect to dashboard
  if (accessToken && pathname === '/') {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     */
    '/((?!_next/static|_next/image|favicon.ico|public).*)',
  ],
};
