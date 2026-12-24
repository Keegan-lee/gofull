import { PartnerLogo } from './PartnerLogo';
import { selectStackPartners, type IStackPartner } from '../lib/partners';
import { DEFAULT_LOCALE, type Locale } from '../lib/i18n';
import { UI, type IUiStrings } from '../lib/ui';

export interface IPartnerGroup {
  /** Partner `kind` value from Sanity, e.g. "exchange". */
  kind: string;
  /** Group heading shown on the site, e.g. "Buy and stack". */
  label: string;
  /** Optional short line under the group heading, e.g. "Stage 1 and 2 of the path". */
  note?: string;
}

interface IPartnerStackProps {
  partners: IStackPartner[];
  groups: IPartnerGroup[];
  /** From resolveCountryCode(). Partners set up for this country come first; see selectStackPartners. */
  countryCode: string;
  /** GoFullBitcoin: only partners with bitcoinOnly === true. */
  bitcoinOnly?: boolean;
  /** Link text per partner. Defaults to "Sign up with {name}". */
  linkLabel?: (partner: IStackPartner) => string;
  /** Logo URL from the app's Sanity image helper, or null for no logo. */
  logoSrc?: (partner: IStackPartner) => string | null;
  /** Heading level for group labels. */
  groupHeading?: 'h3' | 'h4';
  className?: string;
  locale?: Locale;
  strings?: IUiStrings;
}

/**
 * Honest availability label for a row: "Global", or the countries the partner
 * is set up for (listed countries plus enabled country overrides).
 */
export function partnerAvailabilityLabel(partner: IStackPartner): string | null {
  if (partner.globalAvailable === true) return 'Global';
  const names: string[] = [];
  const add = (label?: string | null) => {
    const value = label?.trim();
    if (value && !names.includes(value)) names.push(value);
  };
  for (const c of partner.countries ?? []) add(c?.name ?? c?.code);
  for (const o of partner.countryOverrides ?? []) {
    if (o && o.enabled !== false) add(o.countryName ?? o.countryCode);
  }
  return names.length > 0 ? names.join(', ') : null;
}

/**
 * Partner rows grouped by job. Renders nothing when no partner qualifies.
 * Links always go through /go/{slug}; the affiliate URL itself is never rendered.
 */
export function PartnerStack({
  partners,
  groups,
  countryCode,
  bitcoinOnly = false,
  locale = DEFAULT_LOCALE,
  strings = UI[locale],
  linkLabel = (p) => strings.signUpWith(p.name),
  logoSrc,
  groupHeading: GroupHeading = 'h3',
  className = '',
}: IPartnerStackProps) {
  const { partners: eligible, scope } = selectStackPartners(partners, { countryCode, bitcoinOnly });
  if (eligible.length === 0) return null;

  const knownKinds = new Set(groups.map((g) => g.kind));
  const sections = [
    ...groups.map((g) => ({ label: g.label, note: g.note, items: eligible.filter((p) => p.kind === g.kind) })),
    { label: strings.otherTools, note: undefined, items: eligible.filter((p) => !p.kind || !knownKinds.has(p.kind)) },
  ].filter((s) => s.items.length > 0);

  return (
    <div className={className}>
      {scope !== 'country' && (
        <p className="mb-6 rounded-panel bg-highlight px-5 py-4 font-ui text-[15px] leading-relaxed text-on-highlight">
          {strings.fallbackPartners}
        </p>
      )}
      <div className="border-t border-ink">
        {sections.map((section) => (
          <div
            key={section.label}
            className="grid gap-4 border-b border-rule py-7 md:grid-cols-[14rem_minmax(0,1fr)] md:gap-8"
          >
            <div>
              <GroupHeading className="display text-xl font-bold text-ink">{section.label}</GroupHeading>
              {section.note && <p className="mt-1 font-ui text-sm text-ink-muted">{section.note}</p>}
            </div>
            <ul className="flex flex-col gap-3">
              {section.items.map((partner) => {
                const logo = logoSrc?.(partner) ?? null;
                const availability = partnerAvailabilityLabel(partner);
                return (
                  <li
                    key={partner._id}
                    className="lift flex flex-wrap items-center gap-x-5 gap-y-4 rounded-panel border border-rule bg-surface p-4 sm:p-5"
                  >
                    <PartnerLogo src={logo} name={partner.name} size={52} />
                    <div className="min-w-0 flex-1 basis-44">
                      <p className="display text-xl font-bold leading-tight text-ink">{partner.name}</p>
                      <p className="mt-1 font-ui text-sm text-ink-muted">
                        {strings.partnerKinds[partner.kind ?? ''] ?? partner.kind ?? strings.service}
                        {availability && (
                          <span className="block">
                            {availability === 'Global' ? strings.setUpWorldwide : strings.setUpFor(availability)}
                          </span>
                        )}
                      </p>
                    </div>
                    <div className="flex w-full flex-col gap-1.5 font-ui sm:w-auto sm:items-end">
                      <a
                        href={`/go/${partner.slug}`}
                        rel="sponsored nofollow noopener"
                        data-track-block="partnerStack"
                        data-track-id={partner.slug}
                        className="btn btn-sm"
                      >
                        {linkLabel(partner)}
                      </a>
                      <span className="text-[13px] text-ink-muted">{strings.weEarnCommission}</span>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
