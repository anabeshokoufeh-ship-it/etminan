import { useEffect, useState } from 'react';
import { ChevronDown, Heart, Minus, Plus, Ruler, X } from 'lucide-react';
import { SIZE_CHART, type Product } from '../data/catalog';
import { formatNumber, formatToman } from '../utils/format';
import { SafeImage } from './SafeImage';

interface ProductModalProps {
  product: Product | null;
  isSaved: boolean;
  onClose: () => void;
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (product: Product, size: string, color: string, quantity: number) => void;
}

export function ProductModal({
  product,
  isSaved,
  onClose,
  onToggleWishlist,
  onAddToCart,
}: ProductModalProps) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [showSizeChart, setShowSizeChart] = useState(false);

  useEffect(() => {
    if (product) {
      setActiveImageIndex(0);
      setSelectedSize(product.sizes[2] ?? product.sizes[0]);
      setSelectedColor(product.colors[0].name);
      setQuantity(1);
      setShowSizeChart(false);
    }
  }, [product]);

  if (!product) return null;

  const activeImage = product.gallery[activeImageIndex] ?? product.image;
  const isPoster = activeImage.fit === 'contain';

  const handleConfirmAdd = () => {
    onAddToCart(product, selectedSize, selectedColor, quantity);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[2px] flex items-center justify-center p-0 sm:p-6 animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
    >
      <div
        className="bg-canvas w-full max-w-[1120px] max-h-screen sm:max-h-[92vh] overflow-y-auto drawer-scroll border border-hairline shadow-2xl grid grid-cols-1 lg:grid-cols-12 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="بستن جزئیات محصول"
          className="fixed sm:absolute top-4 left-4 z-20 h-10 w-10 bg-canvas border border-hairline flex items-center justify-center text-ink-soft hover:text-ink hover:border-ink transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Gallery Column (Right in RTL) */}
        <div className="lg:col-span-6 bg-studio/60 border-b lg:border-b-0 lg:border-l border-hairline p-4 sm:p-8 flex flex-col gap-4">
          <div
            className={`aspect-[4/5] w-full overflow-hidden border border-hairline ${
              isPoster ? 'bg-white' : 'bg-studio'
            }`}
          >
            <SafeImage
              src={activeImage.src}
              alt={activeImage.alt}
              fit={activeImage.fit}
              positionClass={activeImage.position}
              loading="eager"
              className="w-full h-full"
            />
          </div>

          {product.gallery.length > 1 && (
            <div className="flex items-center gap-3 overflow-x-auto pb-1">
              {product.gallery.map((img, idx) => (
                <button
                  key={`${img.src}-${idx}`}
                  type="button"
                  onClick={() => setActiveImageIndex(idx)}
                  aria-label={`نمایش تصویر ${formatNumber(idx + 1)}`}
                  className={`w-20 aspect-[4/5] shrink-0 overflow-hidden border transition-colors ${
                    img.fit === 'contain' ? 'bg-white' : 'bg-studio'
                  } ${
                    idx === activeImageIndex
                      ? 'border-ink ring-1 ring-ink'
                      : 'border-hairline hover:border-ink-muted'
                  }`}
                >
                  <SafeImage
                    src={img.src}
                    alt={img.alt}
                    fit={img.fit}
                    positionClass={img.position}
                    className="w-full h-full"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Purchase Module Column (Left in RTL) */}
        <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-8">
          <div className="space-y-6">
            {/* Clean Metadata */}
            <div className="flex items-center gap-2 text-xs text-ink-muted">
              <span>{product.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums" dir="ltr">
                {product.code}
              </span>
              {product.tag && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-taupe font-medium">{product.tag}</span>
                </>
              )}
            </div>

            <div className="space-y-2">
              <h2
                id="product-modal-title"
                className="text-2xl font-semibold text-ink leading-snug"
              >
                {product.title}
              </h2>
              <p className="text-sm text-ink-soft leading-relaxed">
                {product.subtitle}
              </p>
            </div>

            <div className="text-2xl font-semibold text-ink tabular-nums pb-6 border-b border-hairline">
              {formatToman(product.price)}
            </div>

            {/* Color Selection */}
            <div className="space-y-3">
              <div className="text-xs text-ink-muted">
                رنگ انتخابی:{' '}
                <span className="font-medium text-ink">{selectedColor}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((color) => {
                  const active = color.name === selectedColor;
                  return (
                    <button
                      key={color.name}
                      type="button"
                      onClick={() => setSelectedColor(color.name)}
                      className={`h-10 px-3.5 border text-xs font-medium flex items-center gap-2 transition-colors ${
                        active
                          ? 'border-ink bg-studio text-ink'
                          : 'border-hairline text-ink-soft hover:border-ink-muted'
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-hairline-strong"
                        style={{ backgroundColor: color.hex }}
                      />
                      <span>{color.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Size Selection */}
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-4">
                <div className="text-xs text-ink-muted">
                  سایز انتخابی:{' '}
                  <span className="font-medium text-ink tabular-nums">
                    {selectedSize}
                  </span>
                </div>
                {product.category !== 'accessory' && (
                  <button
                    type="button"
                    onClick={() => setShowSizeChart((prev) => !prev)}
                    className="text-xs text-navy hover:underline inline-flex items-center gap-1"
                  >
                    <Ruler className="w-3.5 h-3.5" />
                    <span>راهنمای سایز</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform ${
                        showSizeChart ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                )}
              </div>

              <div className="grid grid-cols-6 gap-2">
                {product.sizes.map((size) => {
                  const active = size === selectedSize;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`h-11 border text-sm font-medium tabular-nums transition-colors ${
                        active
                          ? 'bg-ink text-white border-ink'
                          : 'bg-canvas text-ink border-hairline hover:border-ink'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>

              {showSizeChart && product.category !== 'accessory' && (
                <div className="border border-hairline bg-studio/50 p-3 overflow-x-auto">
                  <table className="w-full text-xs text-center tabular-nums">
                    <thead>
                      <tr className="border-b border-hairline text-ink-muted">
                        <th className="py-2 font-medium">سایز</th>
                        <th className="py-2 font-medium">دور سینه</th>
                        <th className="py-2 font-medium">دور کمر</th>
                        <th className="py-2 font-medium">سرشانه</th>
                        <th className="py-2 font-medium">قد کت</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-hairline">
                      {SIZE_CHART.map((row) => (
                        <tr key={row.size}>
                          <td className="py-2 font-semibold text-ink">{row.size}</td>
                          <td className="py-2 text-ink-soft">{row.chest}</td>
                          <td className="py-2 text-ink-soft">{row.waist}</td>
                          <td className="py-2 text-ink-soft">{row.shoulder}</td>
                          <td className="py-2 text-ink-soft">{row.length}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <p className="text-[11px] text-ink-muted mt-2">
                    تمامی اندازه‌ها بر حسب سانتی‌متر است. در شعب حضوری اصلاح سایز رایگان انجام می‌شود.
                  </p>
                </div>
              )}
            </div>

            {/* Action Row */}
            <div className="flex flex-wrap items-stretch gap-3 pt-2">
              <div className="flex items-center border border-hairline h-12 shrink-0">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="کاهش تعداد"
                  className="w-10 h-full flex items-center justify-center text-ink-soft hover:text-ink hover:bg-studio transition-colors"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-10 text-center text-sm font-medium tabular-nums">
                  {formatNumber(quantity)}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="افزایش تعداد"
                  className="w-10 h-full flex items-center justify-center text-ink-soft hover:text-ink hover:bg-studio transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleConfirmAdd}
                className="flex-1 min-w-[200px] h-12 px-6 bg-ink text-white text-sm font-semibold hover:bg-navy transition-colors"
              >
                افزودن به سبد خرید · {formatToman(product.price * quantity)}
              </button>

              <button
                type="button"
                onClick={() => onToggleWishlist(product.id)}
                aria-label={
                  isSaved ? 'حذف از علاقه‌مندی‌ها' : 'افزودن به علاقه‌مندی‌ها'
                }
                className="w-12 h-12 border border-hairline flex items-center justify-center text-ink-soft hover:text-ink hover:border-ink transition-colors shrink-0"
              >
                <Heart
                  className={`w-5 h-5 stroke-[1.6] ${
                    isSaved ? 'fill-navy text-navy' : ''
                  }`}
                />
              </button>
            </div>

            {/* Technical & Fabric Specifications */}
            <div className="pt-6 border-t border-hairline space-y-4 text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="space-y-1">
                  <div className="text-ink-muted">جنس پارچه</div>
                  <div className="text-ink font-medium">{product.fabric}</div>
                </div>
                <div className="space-y-1">
                  <div className="text-ink-muted">تن‌خور و فرم</div>
                  <div className="text-ink font-medium">{product.fit}</div>
                </div>
                <div className="space-y-1 sm:col-span-2">
                  <div className="text-ink-muted">محل تولید</div>
                  <div className="text-ink font-medium">{product.origin}</div>
                </div>
              </div>

              <div className="space-y-2 pt-3 border-t border-hairline">
                <h3 className="text-xs font-semibold text-ink">ویژگی‌های محصول</h3>
                <ul className="space-y-1.5 text-xs text-ink-soft leading-relaxed">
                  {product.details.map((item) => (
                    <li key={item}>— {item}</li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2 pt-3 border-t border-hairline">
                <h3 className="text-xs font-semibold text-ink">شرایط نگهداری</h3>
                <ul className="space-y-1 text-xs text-ink-muted leading-relaxed">
                  {product.care.map((item) => (
                    <li key={item}>— {item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
