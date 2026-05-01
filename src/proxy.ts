import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';
import { NextRequest, NextResponse } from 'next/server';
import { verifySession } from './lib/auth';

const intlMiddleware = createMiddleware(routing);

export default async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // 1. Private APIs Protection
  // Protect all /api routes except public ones if any
  if (pathname.includes('/api/') && !pathname.includes('/api/public')) {
    const session = await verifySession(request);
    if (!session) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }
  }

  // 2. Dashboard Protection
  const isDashboardPage = pathname.includes('/dashboard');
  if (isDashboardPage) {
    const session = await verifySession(request);
    if (!session) {
      // Redirect to login if not authenticated
      const locale = pathname.split('/')[1] || 'en';
      return NextResponse.redirect(new URL(`/${locale}/auth`, request.url));
    }
  }

  // 3. Internationalization Middleware
  return intlMiddleware(request);
}

export const config = {
  // Match internationalized pathnames, but ignore static files and internal Next.js paths
  matcher: [
    // Match all internationalized pathnames
    '/', 
    '/(pt|en|es|ru|it|fr)/:path*',
    
    // Protect API routes
    '/api/:path*',

    // Ignore internal paths and static files
    '/((?!_next|_vercel|.*\\..*).*)'
  ]
};
