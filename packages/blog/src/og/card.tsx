import { ImageResponse } from 'next/og';

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = 'image/png';

export interface IOgTheme {
  siteName: string;
  /** The site name as drawn in the lockup, when some characters take the accent colour. Defaults to siteName. */
  siteNameParts?: Array<{ text: string; accent?: boolean }>;
  /** Bare domain shown in the footer, e.g. gofullcrypto.com. */
  domain: string;
  colors: {
    /** Card ground (the site's night colour). */
    ground: string;
    /** Title and site name. */
    text: string;
    /** Subtitle and footer text. */
    muted: string;
    /** Footer rule. */
    rule: string;
    /** Label chip fill and the brand bar. */
    accent: string;
    /** Text on the accent fill. */
    onAccent: string;
  };
  fontFamily: string;
  titleWeight: number;
  /** Small mark beside the site name, as an SVG or PNG data URI (drawn for the dark ground). */
  markSrc: string;
  /** The same mark drawn large and cropped off the bottom edge. */
  heroMarkSrc: string;
}

export interface IOgCardContent {
  /** Short content label, e.g. the post's category. Sentence case. */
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
  if (title.length > 90) return 50;
  if (title.length > 64) return 58;
  if (title.length > 40) return 66;
  return 78;
}

function clamp(text: string | undefined, max: number): string | undefined {
  if (!text) return undefined;
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max);
  return cut.slice(0, cut.lastIndexOf(' ') > 0 ? cut.lastIndexOf(' ') : max).replace(/[,;:.]$/, '') + '\u2026';
}

/**
 * 1200x630 social card shared by both sites: the night ground, the site's mark
 * and name, an optional label chip, the title and subtitle on the left, and the
 * Full G drawn large and cropped off the bottom edge, bar and opening in view.
 */
export function OgCard({ theme, content }: { theme: IOgTheme; content: IOgCardContent }) {
  const c = theme.colors;
  const subtitle = clamp(content.subtitle, 150);

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        display: 'flex',
        backgroundColor: c.ground,
        color: c.text,
        fontFamily: theme.fontFamily,
        overflow: 'hidden',
      }}
    >
      <img
        src={theme.heroMarkSrc}
        width={560}
        height={560}
        alt=""
        style={{ position: 'absolute', left: 694, top: 168 }}
      />

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          width: 740,
          height: '100%',
          padding: '60px 0 52px 72px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <img src={theme.markSrc} width={52} height={52} alt="" />
          <div style={{ display: 'flex', fontSize: 34, fontWeight: theme.titleWeight, letterSpacing: -0.5 }}>
            {theme.siteNameParts
              ? theme.siteNameParts.map((part, i) => (
                  <span key={i} style={part.accent ? { color: c.accent } : undefined}>
                    {part.text}
                  </span>
                ))
              : theme.siteName}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', flexGrow: 1, justifyContent: 'center' }}>
          {content.label && (
            <div style={{ display: 'flex', marginBottom: 26 }}>
              <div
                style={{
                  display: 'flex',
                  padding: '8px 18px',
                  borderRadius: 999,
                  backgroundColor: c.accent,
                  color: c.onAccent,
                  fontSize: 24,
                  fontWeight: 600,
                }}
              >
                {clamp(content.label, 40)}
              </div>
            </div>
          )}
          <div
            style={{
              display: 'flex',
              fontSize: titleSize(content.title),
              fontWeight: theme.titleWeight,
              lineHeight: 1.04,
              letterSpacing: -1.8,
            }}
          >
            {clamp(content.title, 110)}
          </div>
          {subtitle && (
            <div style={{ display: 'flex', marginTop: 24, fontSize: 27, lineHeight: 1.35, color: c.muted }}>
              {subtitle}
            </div>
          )}
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '2px solid ' + c.rule,
            paddingTop: 20,
            fontSize: 24,
            color: c.muted,
          }}
        >
          <div style={{ display: 'flex' }}>{content.meta ?? ''}</div>
          <div style={{ display: 'flex', color: c.text }}>{theme.domain}</div>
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
