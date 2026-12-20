import { ImageResponse } from 'next/og';

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = 'image/png';

export interface IOgTheme {
  siteName: string;
  /** Wordmark halves: "Go" + accented "Full" + rest. */
  wordmark: { accent: string; rest: string };
  /** Bare domain shown in the footer, e.g. gofullcrypto.com. */
  domain: string;
  colors: {
    paper: string;
    ink: string;
    muted: string;
    rule: string;
    accent: string;
    /** Fill used for the small brand bar above the footer rule. */
    bar: string;
  };
  fontFamily: string;
  titleWeight: number;
  /** Brand mark as an SVG or PNG data URI. */
  markSrc: string;
}

export interface IOgCardContent {
  /** Short content label in the footer, e.g. the post's category. Sentence case. */
  label?: string;
  title: string;
  subtitle?: string;
  /** Extra footer text, e.g. "By Keegan Francis". */
  meta?: string;
}

export interface IOgFont {
  name: string;
  data: ArrayBuffer;
  weight: 600 | 700 | 800;
  style: 'normal';
}

function titleSize(title: string): number {
  if (title.length > 90) return 52;
  if (title.length > 60) return 60;
  if (title.length > 36) return 68;
  return 76;
}

function clamp(text: string | undefined, max: number): string | undefined {
  if (!text) return undefined;
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max);
  return cut.slice(0, cut.lastIndexOf(' ') > 0 ? cut.lastIndexOf(' ') : max).replace(/[,;:.]$/, '') + '\u2026';
}

/** Editorial 1200x630 social card shared by both sites. */
export function OgCard({ theme, content }: { theme: IOgTheme; content: IOgCardContent }) {
  const c = theme.colors;
  const subtitle = clamp(content.subtitle, 170);
  const footerParts = [content.label, content.meta].filter(Boolean) as string[];

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: c.paper,
        color: c.ink,
        padding: '64px 72px 56px',
        fontFamily: theme.fontFamily,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
        <img src={theme.markSrc} width={68} height={68} alt="" />
        <div style={{ display: 'flex', fontSize: 40, fontWeight: theme.titleWeight, letterSpacing: -0.5 }}>
          <span>Go</span>
          <span style={{ color: c.accent }}>{theme.wordmark.accent}</span>
          <span>{theme.wordmark.rest}</span>
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          flexGrow: 1,
          justifyContent: 'center',
          paddingTop: 24,
          paddingBottom: 24,
        }}
      >
        <div
          style={{
            display: 'flex',
            fontSize: titleSize(content.title),
            fontWeight: theme.titleWeight,
            lineHeight: 1.08,
            letterSpacing: -1.5,
            maxWidth: 1040,
          }}
        >
          {clamp(content.title, 120)}
        </div>
        {subtitle && (
          <div
            style={{
              display: 'flex',
              marginTop: 28,
              fontSize: 30,
              lineHeight: 1.35,
              color: c.muted,
              maxWidth: 980,
            }}
          >
            {subtitle}
          </div>
        )}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', width: 96, height: 8, backgroundColor: c.bar, marginBottom: 24 }} />
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '2px solid ' + c.rule,
            paddingTop: 22,
            fontSize: 26,
            color: c.muted,
          }}
        >
          <div style={{ display: 'flex', gap: 28 }}>
            {footerParts.map((part) => (
              <span key={part}>{part}</span>
            ))}
          </div>
          <div style={{ display: 'flex', color: c.ink }}>{theme.domain}</div>
        </div>
      </div>
    </div>
  );
}

export function renderOgImage(theme: IOgTheme, content: IOgCardContent, fonts: IOgFont[]) {
  return new ImageResponse(<OgCard theme={theme} content={content} />, { ...OG_SIZE, fonts });
}

/** Reads a public asset and returns it as a data URI for the OG renderer. */
export function svgDataUri(svg: string): string {
  return 'data:image/svg+xml;base64,' + Buffer.from(svg).toString('base64');
}
