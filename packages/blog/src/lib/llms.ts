export interface ILlmsLink {
  title: string;
  path: string;
  description?: string;
}

export interface ILlmsSection {
  heading: string;
  links: ILlmsLink[];
}

export interface ILlmsPost {
  slug: string;
  title: string;
  excerpt?: string;
  categoryTitle?: string;
}

export interface ILlmsInput {
  siteName: string;
  siteUrl: string;
  summary: string;
  /** Paragraphs after the summary. */
  details?: string[];
  /** Curated navigation sections, e.g. pillars. */
  sections?: ILlmsSection[];
  posts: ILlmsPost[];
  policies?: ILlmsLink[];
  /** Sister sites or related resources. Leave empty on GoFullBitcoin. */
  related?: ILlmsLink[];
}

function clean(text: string) {
  return text.replace(/\s+/g, ' ').trim();
}

function link(siteUrl: string, item: ILlmsLink) {
  const url = item.path.startsWith('http') ? item.path : siteUrl.replace(/\/$/, '') + item.path;
  return '- [' + clean(item.title) + '](' + url + ')' + (item.description ? ': ' + clean(item.description) : '');
}

/**
 * llms.txt standard (https://llmstxt.org): H1 site name, blockquote summary,
 * optional details, curated sections, every live guide from Sanity grouped by
 * category, policies, and discovery files (llms.txt, sitemap, RSS).
 */
export function buildLlmsTxt(input: ILlmsInput): string {
  const { siteName, siteUrl, summary, details = [], sections = [], posts, policies = [], related = [] } = input;
  const out: string[] = ['# ' + siteName, '', '> ' + clean(summary), ''];

  for (const paragraph of details) {
    out.push(clean(paragraph), '');
  }

  for (const section of sections) {
    if (section.links.length === 0) continue;
    out.push('## ' + section.heading, '');
    for (const item of section.links) out.push(link(siteUrl, item));
    out.push('');
  }

  if (posts.length > 0) {
    out.push('## Guides', '');
    const groups = new Map<string, ILlmsPost[]>();
    for (const post of posts) {
      const key = post.categoryTitle || 'More guides';
      groups.set(key, [...(groups.get(key) ?? []), post]);
    }
    for (const [category, group] of groups) {
      if (groups.size > 1) out.push('### ' + category, '');
      for (const post of group) {
        out.push(link(siteUrl, { title: post.title, path: '/blog/' + post.slug, description: post.excerpt }));
      }
      out.push('');
    }
  }

  if (policies.length > 0) {
    out.push('## Policies', '');
    for (const item of policies) out.push(link(siteUrl, item));
    out.push('');
  }

  out.push('## Discovery', '');
  out.push(link(siteUrl, { title: 'llms.txt', path: '/llms.txt', description: 'this file' }));
  out.push(link(siteUrl, { title: 'Sitemap', path: '/sitemap.xml', description: 'all public pages' }));
  out.push(link(siteUrl, { title: 'RSS feed', path: '/feed/blog', description: 'latest guides' }));
  for (const item of related) out.push(link(siteUrl, item));
  out.push('');

  return out.join('\n');
}

/** Checks the llmstxt.org structure: one H1 first, then a blockquote summary. */
export function validateLlmsTxt(text: string): string[] {
  const problems: string[] = [];
  const lines = text.split('\n');
  if (!/^# \S/.test(lines[0] ?? '')) problems.push('first line must be "# Site name"');
  const rest = lines.slice(1).filter((l) => l.trim() !== '');
  if (!/^> \S/.test(rest[0] ?? '')) problems.push('summary blockquote must follow the H1');
  if (lines.filter((l) => /^# /.test(l)).length !== 1) problems.push('exactly one H1 is allowed');
  for (const line of lines) {
    if (/^- /.test(line) && !/^- \[[^\]]+\]\(https?:\/\/[^)]+\)/.test(line)) {
      problems.push('list item is not a markdown link: ' + line);
    }
  }
  return problems;
}
