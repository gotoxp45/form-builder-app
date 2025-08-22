import { NextRequest, NextResponse } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Allow static assets and Next internals
  if (
    pathname.startsWith('/_next/') ||
    pathname === '/favicon.ico' ||
    /\.(?:svg|png|jpg|jpeg|gif|webp|ico|css|js|map)$/.test(pathname)
  ) {
    return NextResponse.next();
  }

  // Public routes (home, auth pages) and auth APIs
  const publicRoutes = ['/', '/login', '/signup'];
  const isPublic = publicRoutes.includes(pathname) || pathname.startsWith('/api/auth/');
  if (isPublic) return NextResponse.next();

  const session = request.cookies.get('fb_session');
  if (!session) {
    const url = request.nextUrl.clone();
    url.pathname = '/login';
    url.searchParams.set('redirect', pathname);
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api/preview).*)'],
};
