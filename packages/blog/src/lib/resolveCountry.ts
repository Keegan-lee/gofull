import { type ReadonlyHeaders } from 'next/dist/server/web/spec-extension/adapters/headers';
import { type ReadonlyRequestCookies } from 'next/dist/server/web/spec-extension/adapters/request-cookies';

const COUNTRY_COOKIE = 'gf_country';

/**
 * Resolves the visitor's country code (ISO 3166-1 alpha-2).
 * Priority: post.primaryCountry → URL prefix → cookie override → x-vercel-ip-country header.
 */
export function resolveCountryCode(options: {
  postCountryCode?: string | null;
  urlPrefix?: string | null;
  cookies: ReadonlyRequestCookies;
  headers: ReadonlyHeaders;
  fallback?: string;
}): string {
  const { postCountryCode, urlPrefix, cookies, headers, fallback = 'CA' } = options;

  if (postCountryCode) return postCountryCode.toUpperCase();

  if (urlPrefix) {
    const code = urlPrefix.toUpperCase();
    if (code.length === 2) return code;
  }

  const cookieValue = cookies.get(COUNTRY_COOKIE)?.value;
  if (cookieValue && cookieValue.length === 2) return cookieValue.toUpperCase();

  const vercelCountry = headers.get('x-vercel-ip-country');
  if (vercelCountry && vercelCountry.length === 2) return vercelCountry.toUpperCase();

  return fallback;
}

export { COUNTRY_COOKIE };
