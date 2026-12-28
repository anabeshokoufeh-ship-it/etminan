import { useEffect, useMemo, useState } from 'react';
import { Check } from 'lucide-react';
import { AboutSection } from './components/AboutSection';
import { BranchesModal } from './components/BranchesModal';
import { BuiltToLastSection } from './components/BuiltToLastSection';
import { CartDrawer, type CartItem } from './components/CartDrawer';
import { CatalogSection } from './components/CatalogSection';
import { CorporateBanner } from './components/CorporateBanner';
import {
  CorporateGiftCardSection,
  type GiftCardSelection,
} from './components/CorporateGiftCardSection';
import { CorporateModal } from './components/CorporateModal';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProductModal } from './components/ProductModal';
import { PromoBanner } from './components/PromoBanner';
import { SearchOverlay } from './components/SearchOverlay';
import { PRODUCTS, type CategoryId, type Product } from './data/catalog';

const CART_STORAGE_KEY = 'etminan_cart_v1';
const WISHLIST_STORAGE_KEY = 'etminan_wishlist_v1';

// First 3 cards represent the clean 3-column signature row; "مشاهده بیشتر" reveals all 7 products
const CATALOG_ORDER = [
  'suit-charcoal-classic',
  'trousers-taupe-worsted',
  'blazer-obsidian-merino',
  'suit-slate-editorial',
  'suit-ceremonial-button',
  'belt-leather-signature',
  'suit-navy-executive',
];

function loadInitialCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Array<{
      productId: string;
      size: string;
      color: string;
      quantity: number;
    }>;
    return parsed
      .map((entry) => {
        const product = PRODUCTS.find((p) => p.id === entry.productId);
        if (!product) return null;
        return {
          key: `${product.id}_${entry.size}_${entry.color}`,
          product,
          size: entry.size,
          color: entry.color,
          quantity: Math.max(1, entry.quantity),
        };
      })
      .filter((item): item is CartItem => item !== null);
  } catch {
    return [];
  }
}

function loadInitialWishlist(): string[] {
  try {
    const raw = window.localStorage.getItem(WISHLIST_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>('all');
  const [catalogExpanded, setCatalogExpanded] = useState(false);
  const [showWishlistOnly, setShowWishlistOnly] = useState(false);

  const [cart, setCart] = useState<CartItem[]>(loadInitialCart);
  const [wishlistIds, setWishlistIds] = useState<string[]>(loadInitialWishlist);

  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [branchesOpen, setBranchesOpen] = useState(false);
  const [corporateOpen, setCorporateOpen] = useState(false);
  const [corporatePreset, setCorporatePreset] = useState<{
    type?: string;
    notes?: string;
  }>({});
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      const compact = cart.map((item) => ({
        productId: item.product.id,
        size: item.size,
        color: item.color,
        quantity: item.quantity,
      }));
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(compact));
    } catch {
      // ignore storage errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlistIds));
    } catch {
      // ignore storage errors
    }
  }, [wishlistIds]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveProduct(null);
        setCartOpen(false);
        setSearchOpen(false);
        setBranchesOpen(false);
        setCorporateOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const showToast = (message: string) => {
    setToastMessage(message);
    window.setTimeout(() => {
      setToastMessage((current) => (current === message ? null : current));
    }, 2800);
  };

  const orderedProducts = useMemo(
    () =>
      [...PRODUCTS].sort(
        (a, b) => CATALOG_ORDER.indexOf(a.id) - CATALOG_ORDER.indexOf(b.id),
      ),
    [],
  );

  const matchingProducts = useMemo(() => {
    if (showWishlistOnly) {
      return orderedProducts.filter((p) => wishlistIds.includes(p.id));
    }
    if (selectedCategory === 'all') {
      return orderedProducts;
    }
    return orderedProducts.filter((p) => p.category === selectedCategory);
  }, [orderedProducts, selectedCategory, showWishlistOnly, wishlistIds]);

  const visibleProducts = useMemo(() => {
    if (!showWishlistOnly && selectedCategory === 'all' && !catalogExpanded) {
      return matchingProducts.slice(0, 3);
    }
    return matchingProducts;
  }, [matchingProducts, showWishlistOnly, selectedCategory, catalogExpanded]);

  const totalCartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart],
  );

  const handleAddToCart = (
    product: Product,
    size: string,
    color: string,
    quantity: number,
  ) => {
    const key = `${product.id}_${size}_${color}`;
    setCart((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + quantity } : item,
        );
      }
      return [...prev, { key, product, size, color, quantity }];
    });
    showToast(`«${product.title}» (سایز ${size}) به سبد خرید اضافه شد.`);
  };

  const handleQuickAddSize = (product: Product, size: string, color: string) => {
    handleAddToCart(product, size, color, 1);
  };

  const handleUpdateQuantity = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const handleRemoveItem = (key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const handleToggleWishlist = (productId: string) => {
    setWishlistIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId],
    );
  };

  const handleShowAllFromHero = () => {
    setShowWishlistOnly(false);
    setSelectedCategory('all');
    setCatalogExpanded(true);
    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleToggleWishlistView = () => {
    setShowWishlistOnly((prev) => !prev);
    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleExploreSuitsFromBanner = () => {
    setShowWishlistOnly(false);
    setSelectedCategory('suit');
    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleOpenCorporateDefault = () => {
    setCorporatePreset({});
    setCorporateOpen(true);
  };

  const handleRequestGiftCard = (selection: GiftCardSelection) => {
    const formatText =
      selection.format === 'physical'
        ? 'نسخه فیزیکی با بسته‌بندی اختصاصی'
        : 'نسخه دیجیتال (اعتبار آنلاین)';
    const titlePrefix = selection.slideTitle
      ? `درخواست: ${selection.slideTitle}`
      : 'درخواست کارت هدیه سازمانی';
    setCorporatePreset({
      type: 'کارت هدیه و بسته‌بندی سازمانی',
      notes: `${titlePrefix} — ${formatText} · مبلغ پیشنهادی: ${selection.amountLabel}`,
    });
    setCorporateOpen(true);
  };

  const handleOpenBuiltToLastSuit = () => {
    const blackSuit = PRODUCTS.find((p) => p.id === 'blazer-obsidian-merino');
    if (blackSuit) setActiveProduct(blackSuit);
  };

  const handleExploreBlazers = () => {
    setShowWishlistOnly(false);
    setSelectedCategory('blazer');
    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-canvas text-ink flex flex-col">
      <Header
        cartCount={totalCartCount}
        wishlistCount={wishlistIds.length}
        showWishlistOnly={showWishlistOnly}
        onOpenSearch={() => setSearchOpen(true)}
        onToggleWishlistView={handleToggleWishlistView}
        onOpenCart={() => setCartOpen(true)}
        onOpenBranches={() => setBranchesOpen(true)}
        onOpenCorporate={handleOpenCorporateDefault}
      />

      <main className="flex-1">
        <Hero onShowAll={handleShowAllFromHero} />

        <CatalogSection
          products={visibleProducts}
          totalAvailableCount={matchingProducts.length}
          selectedCategory={selectedCategory}
          onSelectCategory={(category) => {
            setShowWishlistOnly(false);
            setSelectedCategory(category);
          }}
          expanded={catalogExpanded}
          onToggleExpanded={() => setCatalogExpanded((prev) => !prev)}
          wishlistIds={wishlistIds}
          showWishlistOnly={showWishlistOnly}
          onClearWishlistOnly={() => setShowWishlistOnly(false)}
          onToggleWishlist={handleToggleWishlist}
          onSelectProduct={(product) => setActiveProduct(product)}
          onQuickAddSize={handleQuickAddSize}
        />

        <BuiltToLastSection
          onOpenSuit={handleOpenBuiltToLastSuit}
          onExploreAll={handleExploreBlazers}
        />

        <PromoBanner onExploreSuits={handleExploreSuitsFromBanner} />

        <CorporateGiftCardSection onRequestGiftCard={handleRequestGiftCard} />

        <AboutSection onOpenBrandDetails={() => setBranchesOpen(true)} />

        <CorporateBanner onOpenCorporate={handleOpenCorporateDefault} />
      </main>

      <Footer
        onOpenBranches={() => setBranchesOpen(true)}
        onOpenCorporate={handleOpenCorporateDefault}
      />

      {/* Modals & Drawers */}
      <ProductModal
        product={activeProduct}
        isSaved={activeProduct ? wishlistIds.includes(activeProduct.id) : false}
        onClose={() => setActiveProduct(null)}
        onToggleWishlist={handleToggleWishlist}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCart([])}
      />

      <SearchOverlay
        isOpen={searchOpen}
        products={PRODUCTS}
        onClose={() => setSearchOpen(false)}
        onSelectProduct={(product) => setActiveProduct(product)}
        onPickCategory={(category) => {
          setShowWishlistOnly(false);
          setSelectedCategory(category);
        }}
      />

      <BranchesModal
        isOpen={branchesOpen}
        onClose={() => setBranchesOpen(false)}
        onOpenCorporate={() => setCorporateOpen(true)}
      />

      <CorporateModal
        isOpen={corporateOpen}
        onClose={() => setCorporateOpen(false)}
        initialType={corporatePreset.type}
        initialNotes={corporatePreset.notes}
      />

      {/* Transient Add-to-Cart Feedback */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-ink text-white px-5 py-3 text-xs sm:text-sm font-light flex items-center gap-2.5 shadow-xl animate-fade-in max-w-[92vw]"
        >
          <Check className="w-4 h-4 shrink-0" />
          <span className="truncate">{toastMessage}</span>
          <button
            type="button"
            onClick={() => {
              setToastMessage(null);
              setCartOpen(true);
            }}
            className="mr-2 underline underline-offset-4 text-white/90 hover:text-white text-xs whitespace-nowrap shrink-0"
          >
            سبد خرید
          </button>
        </div>
      )}
    </div>
  );
}
