import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { CAMPAIGN_IMAGES } from '../data/campaigns';
import { SafeImage } from './SafeImage';

export interface GiftCardSelection {
  format: 'physical' | 'digital';
  amountLabel: string;
  slideTitle?: string;
}

interface CorporateGiftCardSectionProps {
  onRequestGiftCard: (selection: GiftCardSelection) => void;
}

interface GiftSlide {
  id: string;
  scriptWord: string;
  title: string;
  subtitle: string;
  buttonLabel: string;
  theme: 'dark' | 'light';
  panelBg: string;
  image: string;
  imageAlt: string;
  imageFilterClass?: string;
  selection: GiftCardSelection;
}

const GIFT_SLIDES: GiftSlide[] = [
  {
    id: 'bespoke-packaging',
    scriptWord: 'Etminan',
    title: 'بسته‌بندی اختصاصی هدایای سازمانی',
    subtitle:
      'جعبه، پاکت و روبان اختصاصی برای ست‌های کراوات، پوشت و کمربند چرم طبیعی.',
    buttonLabel: 'اطلاعات بیشتر',
    theme: 'dark',
    panelBg: '#141414',
    image: CAMPAIGN_IMAGES.packagingSetMockup,
    imageAlt:
      'بسته‌بندی اختصاصی مشکی مات پوشاک اطمینان شامل کراوات، پوشت و کمربند چرم طبیعی',
    selection: {
      format: 'physical',
      amountLabel: 'مبلغ دلخواه',
      slideTitle: 'بسته‌بندی اختصاصی هدایای سازمانی',
    },
  },
  {
    id: 'executive-card',
    scriptWord: 'Etminan',
    title: 'کارت اعتباری ویژه مدیران و سازمان‌ها',
    subtitle:
      'درج لوگوی سازمان و قابل استفاده در تمام شعب مشهد و فروشگاه اینترنتی اطمینان.',
    buttonLabel: 'اطلاعات بیشتر',
    theme: 'light',
    panelBg: '#f4f3f0',
    image: CAMPAIGN_IMAGES.giftCardMockup,
    imageAlt:
      'کارت هدیه متالیک مشکی و شامپاینی پوشاک اطمینان روی پارچه فاستونی خاکستری',
    selection: {
      format: 'digital',
      amountLabel: '۱۰٬۰۰۰٬۰۰۰ تومان',
      slideTitle: 'کارت اعتباری ویژه مدیران و سازمان‌ها',
    },
  },
  {
    id: 'corporate-gift-card',
    scriptWord: 'Etminan',
    title: 'کارت هدیه‌ی سازمانی اطمینان',
    subtitle: 'با کارت اعتباری اطمینان، قدرت انتخاب را به مخاطبانتان هدیه می‌دهید.',
    buttonLabel: 'اطلاعات بیشتر',
    theme: 'dark',
    panelBg: '#1f1f1d',
    image: CAMPAIGN_IMAGES.giftBoxMockup,
    imageAlt:
      'جعبه هدیه خاکستری تیره و روبان ساتن اطمینان همراه با کارت هدیه سازمانی ۵ میلیون تومانی',
    imageFilterClass: 'saturate-[0.15] contrast-[1.03]',
    selection: {
      format: 'physical',
      amountLabel: '۵٬۰۰۰٬۰۰۰ تومان',
      slideTitle: 'کارت هدیه‌ی سازمانی اطمینان',
    },
  },
];

const AUTO_SLIDE_MS = 6500;

export function CorporateGiftCardSection({
  onRequestGiftCard,
}: CorporateGiftCardSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % GIFT_SLIDES.length);
    }, AUTO_SLIDE_MS);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const currentSlide = GIFT_SLIDES[activeIndex];
  const isLight = currentSlide.theme === 'light';

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + GIFT_SLIDES.length) % GIFT_SLIDES.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % GIFT_SLIDES.length);
  };

  return (
    <section
      id="gift-cards"
      aria-label="کارت هدیه و بسته‌بندی سازمانی اطمینان"
      className="bg-canvas"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="max-w-[1440px] mx-auto relative overflow-hidden border-y border-hairline">
        {/* Minimalist 50/50 Split Banner Slider — Pure Monochrome & Warm Studio Palette */}
        <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[520px] lg:h-[560px]">
          {/* Right 50% Solid Flat Minimal Panel (RTL Start) — Zero decorative waves */}
          <div
            className={`relative flex flex-col items-center justify-center text-center px-8 sm:px-16 py-16 lg:py-20 transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] order-2 lg:order-1 ${
              isLight ? 'text-ink' : 'text-white'
            }`}
            style={{ backgroundColor: currentSlide.panelBg }}
          >
            {/* Animated Minimal Slide Copy */}
            <div
              key={currentSlide.id}
              className="relative z-10 max-w-md flex flex-col items-center animate-fade-in"
            >
              <span
                className={`font-script text-[40px] sm:text-[46px] leading-none mb-3 select-none ${
                  isLight ? 'text-taupe' : 'text-[#d9cec0]'
                }`}
                dir="ltr"
              >
                {currentSlide.scriptWord}
              </span>

              <span
                className={`w-10 h-px mb-6 ${
                  isLight ? 'bg-hairline-strong' : 'bg-white/25'
                }`}
                aria-hidden="true"
              />

              <h2 className="text-[24px] sm:text-[30px] lg:text-[32px] font-light leading-[1.38] tracking-tight">
                {currentSlide.title}
              </h2>

              <p
                className={`text-xs sm:text-[13px] font-light leading-[1.95] mt-4 max-w-[38ch] ${
                  isLight ? 'text-ink-muted' : 'text-white/72'
                }`}
              >
                {currentSlide.subtitle}
              </p>

              <button
                type="button"
                onClick={() => onRequestGiftCard(currentSlide.selection)}
                className={`mt-9 h-11 px-9 border text-xs sm:text-[13px] font-light transition-colors duration-200 whitespace-nowrap ${
                  isLight
                    ? 'border-ink text-ink hover:bg-ink hover:text-white'
                    : 'border-white/75 text-white hover:bg-white hover:text-ink'
                }`}
              >
                {currentSlide.buttonLabel}
              </button>
            </div>

            {/* Quiet Bottom Slide Controls */}
            <div className="relative z-10 lg:absolute lg:bottom-7 inset-x-0 px-8 mt-12 lg:mt-0 flex items-center justify-center gap-5">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="اسلاید قبلی"
                className={`w-8 h-8 flex items-center justify-center transition-colors ${
                  isLight
                    ? 'text-ink-muted hover:text-ink'
                    : 'text-white/60 hover:text-white'
                }`}
              >
                <ChevronRight className="w-4 h-4 stroke-[1.3]" />
              </button>

              <div
                className="flex items-center gap-2.5"
                role="tablist"
                aria-label="انتخاب اسلاید"
              >
                {GIFT_SLIDES.map((slide, idx) => {
                  const active = idx === activeIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      aria-label={`اسلاید ${idx + 1}: ${slide.title}`}
                      onClick={() => setActiveIndex(idx)}
                      className={`h-px transition-all duration-300 ${
                        active
                          ? isLight
                            ? 'w-10 bg-ink'
                            : 'w-10 bg-[#d9cec0]'
                          : isLight
                          ? 'w-5 bg-hairline-strong hover:bg-ink-muted'
                          : 'w-5 bg-white/30 hover:bg-white/60'
                      }`}
                    />
                  );
                })}
              </div>

              <button
                type="button"
                onClick={handleNext}
                aria-label="اسلاید بعدی"
                className={`w-8 h-8 flex items-center justify-center transition-colors ${
                  isLight
                    ? 'text-ink-muted hover:text-ink'
                    : 'text-white/60 hover:text-white'
                }`}
              >
                <ChevronLeft className="w-4 h-4 stroke-[1.3]" />
              </button>
            </div>
          </div>

          {/* Left 50% Studio Mockup Photo Panel (RTL End) */}
          <div className="relative bg-studio overflow-hidden aspect-[4/3] lg:aspect-auto lg:h-full order-1 lg:order-2">
            {GIFT_SLIDES.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <div
                  key={slide.id}
                  aria-hidden={!isActive}
                  className={`absolute inset-0 transition-opacity duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isActive
                      ? 'opacity-100 z-10'
                      : 'opacity-0 z-0 pointer-events-none'
                  }`}
                >
                  <SafeImage
                    src={slide.image}
                    alt={slide.imageAlt}
                    fit="cover"
                    positionClass="object-center"
                    loading={idx === 0 ? 'eager' : 'lazy'}
                    className={`w-full h-full transition-transform duration-[6000ms] ease-out ${
                      slide.imageFilterClass ?? ''
                    } ${isActive ? 'scale-[1.03]' : 'scale-100'}`}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
