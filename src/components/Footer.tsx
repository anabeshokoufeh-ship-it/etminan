import { MapPin, Phone } from 'lucide-react';

interface FooterProps {
  onOpenBranches: () => void;
  onOpenCorporate: () => void;
}

export function Footer({
  onOpenBranches,
  onOpenCorporate,
}: FooterProps) {
  return (
    <footer className="bg-[#f2f2f0] border-t border-hairline/70">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 py-11 sm:py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Right (RTL Start): Minimal Brand Name & Copyright */}
          <div className="md:col-span-4 space-y-5">
            <div>
              <a
                href="#top"
                className="text-[15px] font-normal text-ink block"
              >
                پوشاک اطمینان
              </a>
              <span className="text-[11px] font-light text-ink-muted block mt-0.5">
                کالکشن جدید ۱۴۰۵ · از ۱۳۳۲
              </span>
            </div>
            <div className="text-[11px] font-light text-ink-muted">
              تمامی حقوق برای پوشاک اطمینان محفوظ است.
            </div>
          </div>

          {/* Center: Clean 2-Row × 3-Column Quiet Links (Exact Match to Reference Footer) */}
          <div className="md:col-span-6 grid grid-cols-3 gap-x-6 gap-y-2.5 text-xs font-light text-ink-soft">
            <a href="#catalog" className="hover:text-ink transition-colors">
              کاتالوگ
            </a>
            <a href="#gift-cards" className="hover:text-ink transition-colors">
              کارت هدیه سازمانی
            </a>
            <button
              type="button"
              onClick={onOpenBranches}
              className="text-right hover:text-ink transition-colors"
            >
              شعب مشهد
            </button>
            <a href="#about" className="hover:text-ink transition-colors">
              درباره برند
            </a>
            <button
              type="button"
              onClick={onOpenCorporate}
              className="text-right hover:text-ink transition-colors"
            >
              سفارش سازمانی
            </button>
            <button
              type="button"
              onClick={onOpenBranches}
              className="text-right hover:text-ink transition-colors"
            >
              پرداخت و ارسال
            </button>
          </div>

          {/* Left (RTL End): Whisper-Minimal Contact Affordances */}
          <div className="md:col-span-2 flex items-center md:justify-end gap-4 text-ink-soft">
            <button
              type="button"
              onClick={onOpenBranches}
              aria-label="نشانی شعب مشهد"
              className="p-1.5 hover:text-ink transition-colors"
            >
              <MapPin className="w-4 h-4 stroke-[1.4]" />
            </button>
            <a
              href="tel:05138909156"
              aria-label="تماس تلفنی با پوشاک اطمینان"
              className="p-1.5 hover:text-ink transition-colors"
            >
              <Phone className="w-4 h-4 stroke-[1.4]" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
