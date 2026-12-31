/** rel for /go/<partner> affiliate redirects; undefined for every other destination. */
export function partnerLinkRel(url: string | null | undefined): 'sponsored nofollow noopener' | undefined {
  if (!url) return undefined;
  const isPartnerRedirect = /^(?:https?:\/\/(?:www\.)?gofull(?:crypto|bitcoin)\.com)?\/go\/[^/?#\s]+/i.test(url.trim());
  return isPartnerRedirect ? 'sponsored nofollow noopener' : undefined;
}
