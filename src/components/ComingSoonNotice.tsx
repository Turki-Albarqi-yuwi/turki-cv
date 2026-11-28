import type { ComingSoonNotice as ComingSoonNoticeData, Locale } from '../data/cv';
import { assetUrl } from '../utils/asset';

interface Props {
  notice: ComingSoonNoticeData;
  kind: 'projects' | 'certifications';
  locale: Locale;
  ownerName: string;
}

export default function ComingSoonNotice({
  notice,
  kind,
  locale,
  ownerName,
}: Props) {
  const frameBg = assetUrl(
    kind === 'projects'
      ? '/frames/projects-frame.jpg'
      : '/frames/certifications-frame.jpg'
  );

  const frameTilt = kind === 'projects' ? '-1.7deg' : '1.5deg';
  const tapeTilt = kind === 'projects' ? '-4.5deg' : '3.5deg';

  const topEyebrow =
    kind === 'projects'
      ? locale === 'ar'
        ? 'معرض المشاريع'
        : 'PROJECT SHOWCASE'
      : locale === 'ar'
        ? 'الشهادات المعتمدة'
        : 'VERIFIED CREDENTIALS';

  const frameHeadline =
    kind === 'projects'
      ? locale === 'ar'
        ? 'ستُضاف المشاريع قريباً'
        : 'Adding Soon · Projects'
      : locale === 'ar'
        ? 'ستُضاف الشهادات قريباً'
        : 'Adding Soon · Certifications';

  return (
    <div className="taped-frame-wrap" role="status">
      {/* Taped Tilted Polaroid / Certificate Showcase Frame */}
      <div
        className="taped-frame"
        style={{
          ['--frame-tilt' as string]: frameTilt,
          ['--tape-tilt' as string]: tapeTilt,
        }}
      >
        <div className="taped-frame-inner">
          <img
            src={frameBg}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="taped-frame-bg"
          />

          {/* Subtle vignette for guaranteed text contrast */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#0b1326]/55 via-[#0b1326]/40 to-[#0b1326]/75"
          />

          {/* Framed Editorial / Certificate Content Overlay */}
          <div className="relative z-10 flex h-full flex-col justify-between p-5 text-center sm:p-8">
            {/* Top Seal / Emblem */}
            <div className="flex items-center justify-center gap-2">
              <span className="h-px w-6 bg-[var(--accent)]/60" aria-hidden="true" />
              <span className="font-mono-tabular text-[11px] font-medium tracking-[0.16em] text-[var(--accent)] sm:text-xs">
                {topEyebrow}
              </span>
              <span className="h-px w-6 bg-[var(--accent)]/60" aria-hidden="true" />
            </div>

            {/* Centerpiece Typography */}
            <div className="my-auto space-y-2 sm:space-y-3">
              <p className="font-mono-tabular m-0 text-xs tracking-wide text-[#e5c07b] sm:text-sm">
                {ownerName}
              </p>
              <h3 className="m-0 text-xl font-bold tracking-tight text-white sm:text-2xl md:text-[1.75rem]">
                {frameHeadline}
              </h3>
              <p className="mx-auto max-w-[44ch] text-xs leading-relaxed text-[#d4dfef] sm:text-sm">
                {notice.upcomingTopics.slice(0, 3).join(' · ')}
              </p>
            </div>

            {/* Bottom Signature Line */}
            <div className="flex items-center justify-between border-t border-white/15 pt-3 text-[11px] text-[#b8c5dc] sm:text-xs">
              <span className="font-mono-tabular">Turki-Albarqi-yuwi</span>
              <span className="font-mono-tabular inline-flex items-center gap-1.5 text-[var(--accent)]">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
                  aria-hidden="true"
                />
                {notice.statusLabel}
              </span>
              <span className="font-mono-tabular">2026</span>
            </div>
          </div>
        </div>
      </div>

      {/* Caption & Description below the frame (matching the screenshot layout!) */}
      <div className="space-y-2.5 pt-1">
        <p className="taped-frame-caption m-0">{notice.title}</p>
        <p className="m-0 max-w-[60ch] text-[0.96rem] leading-relaxed text-[var(--muted)]">
          {notice.description}
        </p>
      </div>
    </div>
  );
}
