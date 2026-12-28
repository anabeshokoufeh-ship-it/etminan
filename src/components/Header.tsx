import { useState } from 'react';
import { Heart, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { BRAND_LOGO } from '../data/catalog';
import { formatNumber } from '../utils/format';

interface HeaderProps {
  cartCount: number;
  wishlistCount: number;
  showWishlistOnly: boolean;
  onOpenSearch: () => void;
  onToggleWishlistView: () => void;
  onOpenCart: () => void;
  onOpenBranches: () => void;
  onOpenCorporate: () => void;
}

export function Header({
  cartCount,
  wishlistCount,
  showWishlistOnly,
  onOpenSearch,
  onToggleWishlistView,
  onOpenCart,
  onOpenBranches,
  onOpenCorporate,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 bg-canvas/95 backdrop-blur-sm border-b border-hairline/70">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 h-[68px] flex items-center justify-between gap-8">
          {/* Zone 1: Minimal Brand Mark */}
          <a
            href="#top"
            className="flex items-center gap-2.5 text-ink whitespace-nowrap shrink-0"
            aria-label="پوشاک اطمینان"
          >
            <img
              src={BRAND_LOGO}
              alt="اطمینان"
              className="h-7 w-auto object-contain"
              referrerPolicy="no-referrer"
            />
            <span className="text-[15px] font-medium tracking-tight">اطمینان</span>
          </a>

          {/* Zone 2: 4 Whisper-Clean Single-Line Nav Links */}
          <nav
            aria-label="ناوبری اصلی"
            className="hidden md:flex items-center gap-9 text-[13px] font-light text-ink-soft"
          >
            <a
              href="#catalog"
              className="hover:text-ink transition-colors whitespace-nowrap shrink-0"
            >
              کاتالوگ
            </a>
            <a
              href="#gift-cards"
              className="hover:text-ink transition-colors whitespace-nowrap shrink-0"
            >
              کارت هدیه
            </a>
            <a
              href="#about"
              className="hover:text-ink transition-colors whitespace-nowrap shrink-0"
            >
              درباره ما
            </a>
            <button
              type="button"
              onClick={onOpenBranches}
              className="hover:text-ink transition-colors whitespace-nowrap shrink-0"
            >
              شعب و ارسال
            </button>
            <button
              type="button"
              onClick={onOpenCorporate}
              className="hover:text-ink transition-colors whitespace-nowrap shrink-0"
            >
              سفارش سازمانی
            </button>
          </nav>

          {/* Zone 3: Minimal Utility Actions (Search, Wishlist, Bag) */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="جستجو"
              className="h-10 w-10 flex items-center justify-center text-ink-soft hover:text-ink transition-colors"
            >
              <Search className="w-[18px] h-[18px] stroke-[1.4]" />
            </button>

            <button
              type="button"
              onClick={onToggleWishlistView}
              aria-label="علاقه‌مندی‌ها"
              className={`h-10 px-2 flex items-center gap-1 transition-colors ${
                showWishlistOnly
                  ? 'text-ink'
                  : 'text-ink-soft hover:text-ink'
              }`}
            >
              <Heart
                className={`w-[18px] h-[18px] stroke-[1.4] ${
                  showWishlistOnly ? 'fill-ink text-ink' : ''
                }`}
              />
              {wishlistCount > 0 && (
                <span className="text-[11px] tabular-nums text-ink-muted">
                  {formatNumber(wishlistCount)}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label="سبد خرید"
              className="h-10 px-2 flex items-center gap-1.5 text-ink-soft hover:text-ink transition-colors"
            >
              <ShoppingBag className="w-[18px] h-[18px] stroke-[1.4]" />
              {cartCount > 0 && (
                <span className="text-[11px] tabular-nums font-medium text-ink">
                  {formatNumber(cartCount)}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="باز کردن منو"
              className="md:hidden h-10 w-10 flex items-center justify-center text-ink"
            >
              <Menu className="w-5 h-5 stroke-[1.4]" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 md:hidden bg-black/35 animate-fade-in"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="absolute inset-y-0 right-0 w-[min(300px,84vw)] bg-canvas flex flex-col justify-between p-6 shadow-xl animate-drawer-right"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-hairline">
                <div className="flex items-center gap-2">
                  <img
                    src={BRAND_LOGO}
                    alt="اطمینان"
                    className="h-7 w-auto object-contain"
                    referrerPolicy="no-referrer"
                  />
                  <span className="text-sm font-medium text-ink">پوشاک اطمینان</span>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="بستن منو"
                  className="p-2 text-ink-soft hover:text-ink"
                >
                  <X className="w-5 h-5 stroke-[1.4]" />
                </button>
              </div>

              <nav className="flex flex-col py-6 divide-y divide-hairline text-sm font-light">
                <a
                  href="#catalog"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-4 text-ink"
                >
                  کاتالوگ
                </a>
                <a
                  href="#gift-cards"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-4 text-ink"
                >
                  کارت هدیه سازمانی
                </a>
                <a
                  href="#about"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-4 text-ink"
                >
                  درباره ما
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenBranches();
                  }}
                  className="py-4 text-right text-ink"
                >
                  شعب و ارسال
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenCorporate();
                  }}
                  className="py-4 text-right text-ink"
                >
                  سفارش سازمانی
                </button>
              </nav>
            </div>

            <p className="text-xs text-ink-muted leading-relaxed pt-5 border-t border-hairline">
              از اطمینان، با اطمینان خرید کنید · مشهد، از ۱۳۳۲
            </p>
          </div>
        </div>
      )}
    </>
  );
}
