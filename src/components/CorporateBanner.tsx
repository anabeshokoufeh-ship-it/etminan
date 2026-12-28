import { CAMPAIGN_IMAGES } from '../data/campaigns';
import { SafeImage } from './SafeImage';

interface CorporateBannerProps {
  onOpenCorporate: () => void;
}

export function CorporateBanner({ onOpenCorporate }: CorporateBannerProps) {
  return (
    <section aria-label="پوشاک فرم سازمانی" className="bg-canvas pb-16 sm:pb-20 lg:pb-24">
      <div className="max-w-[1440px] mx-auto">
        <div className="relative w-full aspect-[4/4.2] sm:aspect-[16/9] lg:aspect-[21/8.8] min-h-[380px] max-h-[540px] overflow-hidden bg-studio">
          <SafeImage
            src={CAMPAIGN_IMAGES.corporateWide}
            alt="کمپین پوشاک فرم سازمانی و مدیریتی اطمینان برای شرکت‌ها و ارگان‌ها"
            fit="cover"
            positionClass="object-[32%_center] sm:object-center"
            className="w-full h-full"
          />

          {/* Soft Warm-Light Scrim on the Right (RTL Reading Side) Leaving Executives Clear on the Left */}
          <div
            className="absolute inset-0 bg-gradient-to-l from-white/92 via-white/75 to-white/10 sm:from-white/90 sm:via-white/55 sm:to-transparent pointer-events-none"
            aria-hidden="true"
          />

          <div className="absolute inset-0 flex flex-col justify-between">
            <div className="flex-1 flex items-center px-6 sm:px-12 lg:px-16 py-8">
              <div className="max-w-md space-y-4">
                <span className="text-xs font-light text-ink-muted block">
                  واحد قراردادهای عمده و سازمانی
                </span>
                <h2 className="text-2xl sm:text-3xl lg:text-[38px] font-light text-ink leading-[1.35]">
                  پوشاک فرم سازمانی
                  <br />
                  در تراز برند شما
                </h2>
                <p className="text-[13px] sm:text-sm font-light text-ink-soft leading-[1.9] max-w-[38ch]">
                  از انتخاب پارچه فاستونی مطهری و جامعه تا اندازه‌گیری حضوری پرسنل و
                  تحویل زمان‌بندی‌شده برای شرکت‌ها، بانک‌ها و هتل‌ها.
                </p>
              </div>
            </div>

            {/* Matching Signature Two-Cell Architectural Action Bar */}
            <div className="flex justify-start">
              <button
                type="button"
                onClick={onOpenCorporate}
                className="group w-full sm:w-[380px] lg:w-[420px] h-[60px] sm:h-[66px] grid grid-cols-12 border-t border-l border-hairline/80 text-right focus-visible:outline-none"
              >
                <span className="col-span-8 sm:col-span-9 bg-canvas px-7 sm:px-9 flex items-center text-[13px] sm:text-sm font-normal text-ink group-hover:text-navy transition-colors">
                  ثبت درخواست سازمانی
                </span>
                <span className="col-span-4 sm:col-span-3 bg-studio group-hover:bg-studio-alt transition-colors flex items-center justify-center px-4">
                  <svg
                    viewBox="0 0 64 14"
                    fill="none"
                    className="w-11 sm:w-12 h-3.5 text-ink transition-transform duration-300 group-hover:-translate-x-1.5"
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
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
