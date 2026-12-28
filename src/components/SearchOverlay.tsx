import { useEffect, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import { CATEGORIES, type CategoryId, type Product } from '../data/catalog';
import { formatToman } from '../utils/format';
import { SafeImage } from './SafeImage';

interface SearchOverlayProps {
  isOpen: boolean;
  products: Product[];
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
  onPickCategory: (category: CategoryId) => void;
}

export function SearchOverlay({
  isOpen,
  products,
  onClose,
  onSelectProduct,
  onPickCategory,
}: SearchOverlayProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      const timer = window.setTimeout(() => inputRef.current?.focus(), 60);
      return () => window.clearTimeout(timer);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const trimmed = query.trim().toLowerCase();
  const matches = trimmed
    ? products.filter((item) =>
        [item.title, item.subtitle, item.categoryLabel, item.fabric, item.code]
          .join(' ')
          .toLowerCase()
          .includes(trimmed),
      )
    : products.slice(0, 4);

  return (
    <div
      className="fixed inset-0 z-50 bg-black/45 backdrop-blur-[2px] flex items-start justify-center pt-0 sm:pt-16 px-0 sm:px-6 animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="جستجو در فروشگاه"
    >
      <div
        className="w-full max-w-[760px] bg-canvas border border-hairline shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-4 border-b border-hairline flex items-center gap-3">
          <Search className="w-5 h-5 text-ink-muted shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="جستجوی کت و شلوار، شلوار فاستونی، کمربند، پارچه مطهری..."
            className="flex-1 h-10 text-sm text-ink placeholder:text-ink-muted bg-transparent focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن جستجو"
            className="p-2 text-ink-soft hover:text-ink"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Category shortcuts */}
        <div className="px-5 py-3 border-b border-hairline bg-studio/40 flex flex-wrap items-center gap-2">
          <span className="text-xs text-ink-muted ml-2">دسته‌بندی‌ها:</span>
          {CATEGORIES.filter((c) => c.id !== 'all').map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => {
                onPickCategory(category.id);
                onClose();
                document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="h-8 px-3 bg-canvas border border-hairline text-xs text-ink-soft hover:text-ink hover:border-ink transition-colors"
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Results */}
        <div className="p-5 max-h-[60vh] overflow-y-auto drawer-scroll">
          <div className="text-xs text-ink-muted mb-3">
            {trimmed ? 'نتایج جستجو' : 'پیشنهادهای برگزیده'}
          </div>

          {matches.length === 0 ? (
            <div className="py-12 text-center text-sm text-ink-soft">
              محصولی با عبارت «{query}» پیدا نشد.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {matches.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onSelectProduct(item);
                    onClose();
                  }}
                  className="flex items-center gap-4 p-2.5 border border-hairline hover:border-ink text-right transition-colors bg-canvas"
                >
                  <div
                    className={`w-16 h-20 shrink-0 overflow-hidden border border-hairline ${
                      item.image.fit === 'contain' ? 'bg-white' : 'bg-studio'
                    }`}
                  >
                    <SafeImage
                      src={item.image.src}
                      alt={item.title}
                      fit={item.image.fit}
                      className="w-full h-full"
                    />
                  </div>
                  <div className="min-w-0 space-y-1">
                    <div className="text-[11px] text-ink-muted">
                      {item.categoryLabel}
                    </div>
                    <div className="text-sm font-medium text-ink truncate">
                      {item.title}
                    </div>
                    <div className="text-xs font-semibold text-navy tabular-nums">
                      {formatToman(item.price)}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
