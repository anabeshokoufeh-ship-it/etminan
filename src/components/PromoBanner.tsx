import { CAMPAIGN_IMAGES } from '../data/campaigns';
import { SafeImage } from './SafeImage';

interface PromoBannerProps {
  onExploreSuits: () => void;
}

export function PromoBanner({ onExploreSuits }: PromoBannerProps) {
  return (
    <section aria-label="پیشنهاد ویژه فصل" className="bg-canvas">
      <div className="max-w-[1440px] mx-auto">
        <button
          type="button"
          onClick={onExploreSuits}
          className="group relative w-full aspect-[16/9] sm:aspect-[21/8] min-h-[260px] max-h-[440px] overflow-hidden block text-center focus-visible:outline-none bg-studio"
        >
          <SafeImage
            src={CAMPAIGN_IMAGES.promoGiftWide}
            alt="تصویر تبلیغاتی یقه کت و شلوار فاستونی، کراوات و پوشت ابریشمی پوشاک اطمینان"
            fit="cover"
            positionClass="object-center"
            className="w-full h-full scale-[1.01] group-hover:scale-[1.04] transition-transform duration-700"
          />

          {/* Measured Atmospheric Scrim for Crisp Centered White Editorial Typography */}
          <div
            className="absolute inset-0 bg-black/40 group-hover:bg-black/48 transition-colors duration-300"
            aria-hidden="true"
          />

          <div className="absolute inset-0 flex flex-col items-center justify-center px-6">
            <p className="text-xl sm:text-3xl lg:text-[36px] font-light text-white leading-[1.55] max-w-2xl tracking-tight">
              پوشت و کراوات هدیه
              <br />
              با خرید هر دست کت و شلوار رسمی
            </p>
            <span className="mt-5 text-xs sm:text-[13px] font-light text-white/85 border-b border-white/60 pb-0.5 group-hover:border-white transition-colors">
              مشاهده کت و شلوارهای رسمی
            </span>
          </div>
        </button>
      </div>
    </section>
  );
}
