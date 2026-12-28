import { CAMPAIGN_IMAGES } from '../data/campaigns';
import { SafeImage } from './SafeImage';

interface HeroProps {
  onShowAll: () => void;
}

export function Hero({ onShowAll }: HeroProps) {
  return (
    <section id="top" className="bg-ink">
      <div className="max-w-[1440px] mx-auto">
        {/* Full-Width Dark Blurred Calligraphy Campaign Hero Banner */}
        <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] lg:aspect-[16/8.2] min-h-[380px] lg:min-h-[580px] max-h-[760px] overflow-hidden bg-ink">
          <SafeImage
            src={CAMPAIGN_IMAGES.heroDarkBlur}
            alt="بنر تبلیغاتی کالکشن جدید پوشاک اطمینان — Etminan New Collection"
            fit="cover"
            positionClass="object-center"
            loading="eager"
            className="w-full h-full"
          />

          {/* Subtle bottom-edge vignette solely for the architectural CTA transition */}
          <div
            className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/45 to-transparent pointer-events-none"
            aria-hidden="true"
          />

          {/* Accessible semantic H1 hidden visually since the banner displays the calligraphy brand title */}
          <h1 className="sr-only">پوشاک اطمینان — کالکشن جدید ۱۴۰۵</h1>

          {/* Signature Two-Cell Architectural Action Bar Flush at Bottom-Right */}
          <div className="absolute inset-x-0 bottom-0 flex justify-start">
            <button
              type="button"
              onClick={onShowAll}
              className="group w-full sm:w-[380px] lg:w-[440px] h-[60px] sm:h-[68px] grid grid-cols-12 border-t border-l border-white/15 text-right focus-visible:outline-none"
            >
              <span className="col-span-8 sm:col-span-9 bg-canvas px-7 sm:px-10 flex items-center text-[13px] sm:text-sm font-normal text-ink group-hover:text-navy transition-colors">
                مشاهده کالکشن
              </span>
              <span className="col-span-4 sm:col-span-3 bg-studio group-hover:bg-studio-alt transition-colors flex items-center justify-center px-4">
                <svg
                  viewBox="0 0 64 14"
                  fill="none"
                  className="w-11 sm:w-13 h-3.5 text-ink transition-transform duration-300 group-hover:-translate-x-1.5"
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
    </section>
  );
}
