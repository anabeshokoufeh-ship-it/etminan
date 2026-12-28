import { Heart } from 'lucide-react';
import {
  CATEGORIES,
  type CategoryId,
  type Product,
} from '../data/catalog';
import { formatToman } from '../utils/format';
import { SafeImage } from './SafeImage';

export type SortOption = 'featured' | 'price-asc' | 'price-desc';

interface CatalogSectionProps {
  products: Product[];
  totalAvailableCount: number;
  selectedCategory: CategoryId;
  onSelectCategory: (category: CategoryId) => void;
  expanded: boolean;
  onToggleExpanded: () => void;
  wishlistIds: string[];
  showWishlistOnly: boolean;
  onClearWishlistOnly: () => void;
  onToggleWishlist: (productId: string) => void;
  onSelectProduct: (product: Product) => void;
  onQuickAddSize: (product: Product, size: string, color: string) => void;
}

function getCardImageClass(product: Product): string {
  if (product.id === 'suit-ceremonial-button') return 'crop-magazine-470';
  if (product.id === 'suit-slate-editorial' || product.id === 'belt-leather-signature') {
    return 'crop-magazine-cd';
  }
  if (product.id === 'suit-navy-executive') return 'crop-suit-navy';
  return 'object-center';
}

export function CatalogSection({
  products,
  totalAvailableCount,
  selectedCategory,
  onSelectCategory,
  expanded,
  onToggleExpanded,
  wishlistIds,
  showWishlistOnly,
  onClearWishlistOnly,
  onToggleWishlist,
  onSelectProduct,
  onQuickAddSize,
}: CatalogSectionProps) {
  const showExpandTrigger =
    !showWishlistOnly && selectedCategory === 'all' && totalAvailableCount > 3;

  return (
    <section id="catalog" className="bg-canvas py-16 sm:py-20 lg:py-24">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
        {/* Understated Heading + Quiet Inline Category Links */}
        <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-4 mb-9">
          <div className="flex items-baseline gap-4">
            <h2 className="text-[22px] sm:text-[26px] font-light text-ink tracking-tight">
              {showWishlistOnly ? 'محصولات منتخب شما' : 'محبوب‌ترین‌ها'}
            </h2>
            {showWishlistOnly && (
              <button
                type="button"
                onClick={onClearWishlistOnly}
                className="text-xs font-light text-ink-muted underline underline-offset-4 hover:text-ink"
              >
                بازگشت به همه
              </button>
            )}
          </div>

          {/* Whisper-clean inline text category filters (Zero pills, pure editorial links) */}
          <div
            className="flex items-center gap-5 sm:gap-6 overflow-x-auto pb-1 text-[13px] font-light"
            role="tablist"
            aria-label="دسته‌بندی محصولات"
          >
            {CATEGORIES.map((category) => {
              const active = !showWishlistOnly && selectedCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onSelectCategory(category.id)}
                  className={`whitespace-nowrap shrink-0 pb-1 transition-colors border-b ${
                    active
                      ? 'text-ink border-ink font-normal'
                      : 'text-ink-muted border-transparent hover:text-ink'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-Column Pure Minimalist Product Grid */}
        {products.length === 0 ? (
          <div className="py-20 text-center bg-studio/50 space-y-4">
            <p className="text-sm font-light text-ink-soft">
              {showWishlistOnly
                ? 'هنوز محصولی به فهرست علاقه‌مندی‌های شما اضافه نشده است.'
                : 'محصولی در این دسته‌بندی یافت نشد.'}
            </p>
            <button
              type="button"
              onClick={() => {
                if (showWishlistOnly) onClearWishlistOnly();
                onSelectCategory('all');
              }}
              className="text-[13px] font-light text-ink underline underline-offset-4 hover:text-navy"
            >
              نمایش همه محصولات
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-11">
            {products.map((product) => {
              const isSaved = wishlistIds.includes(product.id);
              const defaultColor = product.colors[0].name;
              const customCrop = getCardImageClass(product);

              return (
                <article key={product.id} className="group flex flex-col">
                  {/* Soft Studio Square/Portrait Frame */}
                  <div className="relative aspect-[4/4.35] w-full bg-[#f4f4f2] overflow-hidden editorial-zoom">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="block w-full h-full focus-visible:outline-none"
                      aria-label={`مشاهده ${product.title}`}
                    >
                      <SafeImage
                        src={product.image.src}
                        alt={product.image.alt}
                        fit="cover"
                        className={`w-full h-full ${customCrop}`}
                      />
                    </button>

                    {/* Minimal Thin-Stroke Heart at Top-Left (exact match to reference) */}
                    <button
                      type="button"
                      onClick={() => onToggleWishlist(product.id)}
                      aria-label={
                        isSaved
                          ? `حذف ${product.title} از علاقه‌مندی‌ها`
                          : `افزودن ${product.title} به علاقه‌مندی‌ها`
                      }
                      className="absolute top-3.5 left-3.5 z-10 w-8 h-8 flex items-center justify-center text-ink-soft/85 hover:text-ink transition-colors"
                    >
                      <Heart
                        className={`w-[18px] h-[18px] stroke-[1.3] ${
                          isSaved ? 'fill-ink text-ink' : ''
                        }`}
                      />
                    </button>

                    {/* Subtle Hover Quick Size Strip — invisible at rest for pure gallery silence */}
                    <div className="absolute inset-x-0 bottom-0 bg-canvas/94 backdrop-blur-[2px] border-t border-hairline/70 px-3 py-2.5 translate-y-full group-hover:translate-y-0 focus-within:translate-y-0 transition-transform duration-300 z-10">
                      <div className="flex items-center justify-center gap-1.5 tabular-nums">
                        <span className="text-[11px] font-light text-ink-muted ml-1.5">
                          سایز:
                        </span>
                        {product.sizes.slice(0, 5).map((size) => (
                          <button
                            key={size}
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onQuickAddSize(product, size, defaultColor);
                            }}
                            className="w-7 h-7 text-[11px] font-light text-ink hover:bg-ink hover:text-white transition-colors"
                          >
                            {size}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Clean Two-Line Metadata Beneath Photo */}
                  <div className="pt-3.5 space-y-1">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="block text-right w-full"
                    >
                      <h3 className="text-[13px] sm:text-sm font-normal text-ink group-hover:text-ink-soft transition-colors truncate">
                        {product.title}
                      </h3>
                    </button>
                    <div className="text-[13px] font-light text-ink-muted tabular-nums">
                      {formatToman(product.price)}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Centered Underlined "مشاهده بیشتر" ("open more") Trigger */}
        {showExpandTrigger && (
          <div className="mt-14 text-center">
            <button
              type="button"
              onClick={onToggleExpanded}
              className="text-[13px] sm:text-sm font-light text-ink border-b border-ink pb-0.5 hover:text-ink-muted hover:border-ink-muted transition-colors"
            >
              {expanded ? 'نمایش کمتر' : 'مشاهده بیشتر'}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
