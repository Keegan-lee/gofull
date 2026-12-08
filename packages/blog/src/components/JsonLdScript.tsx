interface IJsonLdScriptProps {
  data: Record<string, unknown> | Record<string, unknown>[];
}

/**
 * Server-rendered JSON-LD script tag.
 */
export function JsonLdScript({ data }: IJsonLdScriptProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
