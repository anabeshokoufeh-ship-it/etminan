import { CAMPAIGN_IMAGES } from '../data/campaigns';
import { SafeImage } from './SafeImage';

interface AboutSectionProps {
  onOpenBrandDetails: () => void;
}

export function AboutSection({ onOpenBrandDetails }: AboutSectionProps) {
  return (
    <section id="about" className="bg-canvas py-20 sm:py-24 lg:py-28">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 space-y-12 lg:space-y-16">
        {/* Reference Minimalist Section Header + Full-Width Hairline Rule */}
        <div className="flex items-baseline justify-between gap-4 pb-4 border-b border-hairline">
          <h2 className="text-xl sm:text-[24px] font-light text-ink tracking-tight">
            درباره ما
          </h2>
          <span className="text-xs font-light text-ink-muted">
            اصالت خیاطی و کارخانه تخصصی مشهد · از ۱۳۳۲
          </span>
        </div>

        {/* Wide Cinematic Heritage Atelier Campaign Photo (16:9) */}
        <div className="w-full aspect-[16/9] lg:aspect-[21/9] overflow-hidden bg-studio editorial-zoom">
          <SafeImage
            src={CAMPAIGN_IMAGES.atelierWide}
            alt="کارگاه دوخت و برش پارچه‌های فاستونی پوشاک اطمینان در مشهد"
            fit="cover"
            positionClass="object-center"
            className="w-full h-full"
          />
        </div>

        {/* Asymmetric Reference Editorial Row: Brand Prose + Wide Studio Still-Life */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5 space-y-5">
            <h3 className="text-2xl sm:text-[30px] font-light text-ink leading-[1.45]">
              پوشاک اطمینان —
              <br />
              تلفیق اصالت و آرامش
            </h3>

            <p className="text-sm font-light text-ink-muted leading-[1.95] max-w-[44ch]">
              زیبایی‌شناسی کلاسیک و کیفیت ماندگار پارچه‌های فاستونی ممتاز، ارزش‌های
              بنیادین پوشاک اطمینان هستند. از نخستین کارگاه دوزندگی در سال ۱۳۳۲ تا
              کارخانه تخصصی امروز با بیش از ۱۰۰۰ متر زیربنا و سه شعبه فعال در مشهد،
              همراه استایل رسمی و ماندگار شما هستیم.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={onOpenBrandDetails}
                className="text-[13px] font-normal text-ink border-b border-ink pb-0.5 hover:text-ink-muted hover:border-ink-muted transition-colors"
              >
                بیشتر درباره برند و شعب مشهد
              </button>
              <span className="text-xs font-light text-ink-muted">
                شعب: معلم · صیاد شیرازی · هاشمیه
              </span>
            </div>
          </div>

          {/* Wide Studio Fabrics & Accessories Still-Life (16:10) */}
          <div className="lg:col-span-7 aspect-[16/10] overflow-hidden bg-studio editorial-zoom">
            <SafeImage
              src={CAMPAIGN_IMAGES.studioStillLife}
              alt="مجموعه پارچه‌های فاستونی سرمه‌ای، ذغالی و طوسی همراه با کمربند چرمی و پوشت ابریشمی اطمینان"
              fit="cover"
              positionClass="object-center"
              className="w-full h-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
