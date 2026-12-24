/**
 * Writes the French, Spanish and Hindi versions of a site's Sanity content:
 * per-language fields on categories, CTAs, partners and authors, and a
 * translated post document for each English post.
 *
 * Prefer the Doppler-backed scripts (never run in CI):
 *   pnpm translate-cms:crypto -- --dry-run
 *   pnpm translate-cms:bitcoin -- --dry-run
 *
 * Args:
 *   --site     crypto | bitcoin (required)
 *   --dry-run  Check every translation and print what would be written, without writing.
 *   --print    With --dry-run, print the full translated post with this _id.
 *   --go-live  Only set live = true on every translated post, then stop. Translated
 *              posts are written hidden (live = false), because a site without the
 *              i18n code would list them as English guides. Run this after deploying.
 *   --replace  Overwrite translated posts that already exist. By default existing
 *              posts and filled-in translation fields are left alone, so edits made
 *              in Studio are never overwritten.
 *
 * Translations live in scripts/cms-translations:
 *   docs/<site>.json                  { docId: { fr: {...fields}, es: {...}, hi: {...} } }
 *   posts/<site>/<englishSlug>.<lang>.json
 *     { slug, title, excerpt, seo, faq: [{question, answer}], body: { blockKey: text }, links? }
 *   Body text marks a link as [link text](markKey), using the English block's markDef key.
 *   Links to other guides (/blog/<slug>) point at that guide's translation automatically;
 *   `links` overrides any other href by markKey.
 */

import { createClient, type SanityClient } from '@sanity/client';
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

type TSite = 'crypto' | 'bitcoin';
const LANGS = ['fr', 'es', 'hi'] as const;
type TLang = (typeof LANGS)[number];

const PROJECTS: Record<TSite, string> = { crypto: 'e4q5r5bt', bitcoin: 'y0d5k4bx' };

const args = process.argv.slice(2);
const getArg = (name: string) => {
  const i = args.indexOf(`--${name}`);
  return i !== -1 ? args[i + 1] : args.find((a) => a.startsWith(`--${name}=`))?.split('=')[1];
};
const fail = (message: string): never => {
  console.error(message);
  process.exit(1);
};

const site = getArg('site') as TSite | undefined;
if (site !== 'crypto' && site !== 'bitcoin') fail('Pass --site crypto or --site bitcoin.');
const dryRun = args.includes('--dry-run');
const replace = args.includes('--replace');
const goLive = args.includes('--go-live');
const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? PROJECTS[site as TSite];
if (projectId !== PROJECTS[site as TSite]) {
  fail(`Sanity project ${projectId} is not the ${site} project (${PROJECTS[site as TSite]}). Refusing to write to the wrong site.`);
}
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET ?? 'production';
const token = process.env.SANITY_API_WRITE_TOKEN;
if (!token) fail('SANITY_API_WRITE_TOKEN is not set (it is also needed to read drafts-free raw content).');

const client: SanityClient = createClient({ projectId, dataset, token, apiVersion: '2025-01-01', useCdn: false, perspective: 'raw' });
const ROOT = join(__dirname, 'cms-translations');

interface IBlock {
  _key: string;
  _type: string;
  children?: { _key: string; _type: string; text: string; marks?: string[] }[];
  markDefs?: { _key: string; _type: string; href?: string; [k: string]: unknown }[];
  [k: string]: unknown;
}
interface IPostTranslation {
  slug: string;
  title: string;
  excerpt: string;
  seo: { metaTitle: string; metaDescription: string; keywords: string[] };
  faq: { question: string; answer: string }[];
  body: Record<string, string>;
  links?: Record<string, string>;
}

const errors: string[] = [];

/** "Read our [guide](k1) first." -> spans, checking every mark key exists. */
function toSpans(text: string, blockKey: string, markKeys: Set<string>, where: string) {
  const spans: { _key: string; _type: 'span'; text: string; marks: string[] }[] = [];
  const used = new Set<string>();
  const re = /\[([^\]]+)\]\(([A-Za-z0-9_-]+)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  const push = (t: string, marks: string[]) => t && spans.push({ _key: `${blockKey}s${spans.length}`, _type: 'span', text: t, marks });
  while ((m = re.exec(text))) {
    push(text.slice(last, m.index), []);
    if (!markKeys.has(m[2])) errors.push(`${where}: unknown link key ${m[2]}`);
    used.add(m[2]);
    push(m[1], [m[2]]);
    last = m.index + m[0].length;
  }
  push(text.slice(last), []);
  for (const k of markKeys) if (!used.has(k)) errors.push(`${where}: link ${k} is missing from the translation`);
  if (/\[[^\]]*\]\(|\]\(/.test(text.replace(re, ''))) errors.push(`${where}: malformed link markup`);
  return spans.length ? spans : [{ _key: `${blockKey}s0`, _type: 'span' as const, text: '', marks: [] }];
}

async function translateDocs() {
  const file = join(ROOT, 'docs', `${site}.json`);
  const docs = JSON.parse(readFileSync(file, 'utf8')) as Record<string, Partial<Record<TLang, Record<string, string>>>>;
  const existing = await client.fetch<{ _id: string; translations?: Record<string, Record<string, unknown>> }[]>(
    `*[_id in $ids]{ _id, translations }`,
    { ids: Object.keys(docs) },
  );
  const byId = new Map(existing.map((d) => [d._id, d]));
  const tx = client.transaction();
  let fields = 0;
  for (const [id, langs] of Object.entries(docs)) {
    if (!byId.has(id)) {
      errors.push(`docs/${site}.json: ${id} does not exist in Sanity`);
      continue;
    }
    for (const lang of LANGS) {
      if (!langs[lang]) errors.push(`docs/${site}.json: ${id} has no ${lang} translation`);
    }
    const set: Record<string, string> = {};
    for (const lang of LANGS) {
      for (const [field, value] of Object.entries(langs[lang] ?? {})) {
        const current = byId.get(id)?.translations?.[lang]?.[field];
        if (current === undefined || current === null || current === '') set[`translations.${lang}.${field}`] = value;
      }
    }
    if (Object.keys(set).length) {
      fields += Object.keys(set).length;
      tx.patch(id, (p) => p.setIfMissing({ translations: {} }).setIfMissing({ 'translations.fr': {}, 'translations.es': {}, 'translations.hi': {} }).set(set));
    }
  }
  console.log(`Documents: ${Object.keys(docs).length}, translation fields to fill: ${fields}`);
  return { tx, fields };
}

async function translatePosts() {
  const dir = join(ROOT, 'posts', site as string);
  const files = existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith('.json')) : [];
  const english = await client.fetch<(Record<string, unknown> & { _id: string; slug: { current: string }; body: IBlock[]; faq?: Record<string, unknown>[] })[]>(
    `*[_type == "post" && !(_id in path("drafts.**")) && coalesce(language, "en") == "en"]`,
  );
  const bySlug = new Map(english.map((p) => [p.slug.current, p]));
  const translations = new Map<string, IPostTranslation>();
  for (const f of files) translations.set(f.replace(/\.json$/, ''), JSON.parse(readFileSync(join(dir, f), 'utf8')));

  for (const p of english) {
    for (const lang of LANGS) {
      if (!translations.has(`${p.slug.current}.${lang}`)) errors.push(`posts/${site}: ${p.slug.current} has no ${lang} translation`);
    }
  }

  const docs: Record<string, unknown>[] = [];
  for (const [name, tr] of translations) {
    const [enSlug, lang] = name.split('.') as [string, TLang];
    const where = `posts/${site}/${name}.json`;
    const en = bySlug.get(enSlug);
    if (!en) {
      errors.push(`${where}: no English post with slug ${enSlug}`);
      continue;
    }
    if (!LANGS.includes(lang)) errors.push(`${where}: unknown language ${lang}`);
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(tr.slug) || tr.slug.length > 64) errors.push(`${where}: bad slug ${tr.slug}`);
    if (bySlug.has(tr.slug)) errors.push(`${where}: slug ${tr.slug} is already used by an English post`);

    const enKeys = en.body.map((b) => b._key);
    const extra = Object.keys(tr.body).filter((k) => !enKeys.includes(k));
    if (extra.length) errors.push(`${where}: blocks not in the English post: ${extra.join(', ')}`);

    const localHref = (href: string) => {
      const target = href.match(/^\/blog\/([^/?#]+)(.*)$/);
      if (!target) return href;
      const translated = translations.get(`${target[1]}.${lang}`)?.slug ?? target[1];
      return `/${lang}/blog/${translated}${target[2]}`;
    };

    const body = en.body.map((block) => {
      const text = tr.body[block._key];
      if (text === undefined) {
        errors.push(`${where}: block ${block._key} is not translated`);
        return block;
      }
      if (block._type !== 'block') return block;
      const markDefs = (block.markDefs ?? []).map((d) => ({ ...d, href: tr.links?.[d._key] ?? (d.href ? localHref(d.href) : d.href) }));
      return { ...block, markDefs, children: toSpans(text, block._key, new Set(markDefs.map((d) => d._key)), `${where} ${block._key}`) };
    });

    const enFaq = en.faq ?? [];
    if (enFaq.length !== tr.faq.length) errors.push(`${where}: ${tr.faq.length} FAQ items, English has ${enFaq.length}`);
    const faq = enFaq.map((item, i) => ({ ...item, question: tr.faq[i]?.question, answer: tr.faq[i]?.answer }));

    const { _id, _rev, _createdAt, _updatedAt, slug, body: _b, faq: _f, title, excerpt, seo, language, translationOf, ...rest } = en as Record<string, unknown>;
    void [_rev, _createdAt, _updatedAt, slug, _b, _f, title, excerpt, language, translationOf];
    docs.push({
      ...rest,
      _id: `${_id}-${lang}`,
      live: false,
      _type: 'post',
      language: lang,
      translationOf: { _type: 'reference', _ref: _id },
      title: tr.title,
      slug: { _type: 'slug', current: tr.slug },
      excerpt: tr.excerpt,
      seo: { ...(seo as object), ...tr.seo },
      faq,
      body,
    });
  }

  const slugs = docs.map((d) => (d.slug as { current: string }).current);
  const dupes = slugs.filter((s, i) => slugs.indexOf(s) !== i);
  if (dupes.length) errors.push(`posts/${site}: duplicate slugs ${dupes.join(', ')}`);
  console.log(`Posts: ${english.length} English, ${docs.length} translations`);
  return docs;
}

void (async () => {
  if (goLive) {
    const ids = await client.fetch<string[]>(`*[_type == "post" && defined(language) && language != "en" && !(_id in path("drafts.**")) && live != true]._id`);
    if (dryRun) return console.log(`Would set live on ${ids.length} translated posts.`);
    const live = client.transaction();
    ids.forEach((id) => live.patch(id, (p) => p.set({ live: true })));
    await live.commit();
    return console.log(`Set live on ${ids.length} translated posts.`);
  }
  console.log(`${dryRun ? 'Dry run for' : 'Writing'} ${site} (${projectId}/${dataset})`);
  const { tx, fields } = await translateDocs();
  const posts = await translatePosts();
  if (errors.length) fail(`\n${errors.length} problem(s), nothing written:\n- ${errors.join('\n- ')}`);

  if (dryRun) {
    for (const p of posts) console.log(`  ${p._id}  /${p.language}/blog/${(p.slug as { current: string }).current}`);
    const show = getArg('print');
    if (show) console.log(JSON.stringify(posts.find((p) => p._id === show), null, 1));
    console.log('\nAll translations check out. Run without --dry-run to write.');
    return;
  }
  for (const p of posts) (replace ? tx.createOrReplace(p as never) : tx.createIfNotExists(p as never));
  await tx.commit();
  console.log(`Wrote ${fields} translation fields and ${posts.length} posts${replace ? ' (replacing existing)' : ' (existing posts kept)'}.`);
})().catch((e) => fail(String(e)));
