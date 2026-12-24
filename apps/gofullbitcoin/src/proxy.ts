import { NextResponse, type NextRequest } from 'next/server';
import { routeLocale } from '@gofull/blog/lib/localeProxy';

/** Language routing: see packages/blog/src/lib/localeProxy.ts. */
export function proxy(request: NextRequest) {
  const route = routeLocale(request.nextUrl.pathname);
  if (route.action === 'next') return NextResponse.next();
  const url = request.nextUrl.clone();
  url.pathname = route.pathname;
  return route.action === 'redirect' ? NextResponse.redirect(url, 308) : NextResponse.rewrite(url);
}

export const config = {
  matcher: [
    '/((?!_next|api|studio|go/|og/|brand/|icons/|logos/|favicon\\.ico|icon|apple-icon|manifest|robots\\.txt|sitemap\\.xml).*)',
  ],
};
