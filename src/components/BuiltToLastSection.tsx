import { BRAND_LOGO } from '../data/catalog';
import { SafeImage } from './SafeImage';

interface BuiltToLastSectionProps {
  onOpenSuit: () => void;
  onExploreAll: () => void;
}

export const BUILT_TO_LAST_IMAGE = '/assets/aistudio/IMG_9931_bf8c3e0e.JPG';

export function BuiltToLastSection({
  onOpenSuit,
  onExploreAll,
}: BuiltToLastSectionProps) {
  return (
    <section
      id="collection-feature"
      className="bg-[#fafaf8] border-y border-hairline/80"
    >
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Reading Column (Right in RTL) */}
        <div className="lg:col-span-6 px-6 sm:px-12 lg:px-16 xl:px-20 py-14 sm:py-20 lg:py-24 flex flex-col justify-between gap-12 order-2 lg:order-1">
          <div className="space-y-6 max-w-lg">
            <div className="flex items-center gap-3 text-xs font-light text-ink-muted">
              <img
                src={BRAND_LOGO}
                alt="اطمینان"
                className="h-5 w-auto object-contain opacity-80"
                referrerPolicy="no-referrer"
              />
              <span>امضای دوخت رسمی</span>
              <span aria-hidden="true">·</span>
              <span
                className="font-editorial text-[13px] tracking-[0.14em] text-ink-soft"
                dir="ltr"
              >
                ETMINAN
              </span>
            </div>

            <h2 className="text-[28px] sm:text-[36px] lg:text-[42px] font-light text-ink leading-[1.32] tracking-tight">
              دوخته‌شده برای ماندگاری،
              <br />
              طراحی‌شده برای وقار
            </h2>

            <p className="text-sm sm:text-[15px] font-light text-ink-soft leading-[1.95]">
              کت رسمی مشکی اطمینان با یقه ساختارمند، سنجاق سینه میناکاری و بافت
              ریز ضدچروک؛ انتخابی بی‌زمان برای مراسم رسمی، جلسات مهم مدیریتی و
              ست‌های اختصاصی دامادی.
            </p>

            {/* Quiet Unboxed Editorial Specs */}
            <div className="pt-4 border-t border-hairline grid grid-cols-2 gap-6 text-xs">
              <div className="space-y-1">
                <div className="text-ink-muted font-light">جنس و بافت</div>
                <div className="text-ink font-normal">پشم و ویسکوز ضدچروک</div>
              </div>
              <div className="space-y-1">
                <div className="text-ink-muted font-light">جزئیات امضا</div>
                <div className="text-ink font-normal">کراوات، پوشت و سنجاق یقه</div>
              </div>
            </div>
          </div>

          {/* Two-Cell Architectural Action + Quiet Secondary Link */}
          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={onOpenSuit}
              className="group w-full sm:w-[320px] h-[58px] grid grid-cols-12 border border-hairline bg-canvas text-right focus-visible:outline-none"
            >
              <span className="col-span-8 px-6 flex items-center text-[13px] font-normal text-ink group-hover:text-navy transition-colors">
                مشاهده و انتخاب سایز
              </span>
              <span className="col-span-4 bg-studio group-hover:bg-studio-alt transition-colors flex items-center justify-center px-3 border-r border-hairline">
                <svg
                  viewBox="0 0 64 14"
                  fill="none"
                  className="w-11 h-3.5 text-ink transition-transform duration-300 group-hover:-translate-x-1.5"
                  aria-hidden="true"
                >
                  <line
                    x1="63"
                    y1="7"
                    x2="2"
                    y2="7"
                    stroke="currentColor"
                    strokeWidth="0.95"
                  />
                  <polyline
                    points="8,2 1.5,7 8,12"
                    stroke="currentColor"
                    strokeWidth="0.95"
                    fill="none"
                  />
                </svg>
              </span>
            </button>

            <button
              type="button"
              onClick={onExploreAll}
              className="text-[13px] font-light text-ink border-b border-ink pb-0.5 hover:text-ink-muted hover:border-ink-muted transition-colors whitespace-nowrap"
            >
              همه مدل‌های کت تک
            </button>
          </div>
        </div>

        {/* Full-Height Uncropped Typographic Poster Frame (Left in RTL) */}
        <div className="lg:col-span-6 bg-[#f7f7f7] border-b lg:border-b-0 lg:border-r border-hairline/70 flex items-center justify-center p-4 sm:p-8 lg:p-6 order-1 lg:order-2">
          <button
            type="button"
            onClick={onOpenSuit}
            className="w-full max-w-[440px] lg:max-w-[460px] block focus-visible:outline-none group"
            aria-label="مشاهده جزئیات کت رسمی مشکی اطمینان"
          >
            <div className="aspect-[3000/5226] w-full max-h-[680px] mx-auto overflow-hidden flex items-center justify-center bg-white">
              <SafeImage
                src={BUILT_TO_LAST_IMAGE}
                alt="کت رسمی مشکی پوشاک اطمینان با تایپوگرافی ETMINAN Built To Last Your Collection"
                fit="contain"
                loading="lazy"
                className="w-full h-full transition-transform duration-700 ease-out group-hover:scale-[1.02]"
              />
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}
