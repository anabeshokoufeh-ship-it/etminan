import { useState, type FormEvent } from 'react';
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { FREE_SHIPPING_THRESHOLD, type Product } from '../data/catalog';
import { formatNumber, formatToman, toPersianDigits } from '../utils/format';
import { SafeImage } from './SafeImage';

export interface CartItem {
  key: string;
  product: Product;
  size: string;
  color: string;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearCart: () => void;
}

type CheckoutStep = 'bag' | 'checkout' | 'confirmed';

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [step, setStep] = useState<CheckoutStep>('bag');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('مشهد');
  const [address, setAddress] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'online' | 'cod'>('online');
  const [formError, setFormError] = useState('');
  const [orderSummary, setOrderSummary] = useState<{
    code: string;
    total: number;
    name: string;
    payment: string;
  } | null>(null);

  if (!isOpen) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  );
  const qualifiesFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD;
  const shippingCost = items.length === 0 || qualifiesFreeShipping ? 0 : 120_000;
  const grandTotal = subtotal + shippingCost;
  const remainingForFree = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progressPercent = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));

  const handleClose = () => {
    if (step === 'confirmed') {
      setStep('bag');
      setOrderSummary(null);
    }
    setFormError('');
    onClose();
  };

  const handleSubmitOrder = (event: FormEvent) => {
    event.preventDefault();
    if (!fullName.trim() || !phone.trim() || !address.trim()) {
      setFormError('لطفاً نام و نام خانوادگی، شماره تماس و نشانی تحویل را کامل وارد کنید.');
      return;
    }

    setFormError('');
    const orderNumber = Math.floor(1000 + Math.random() * 9000);
    setOrderSummary({
      code: `ET-1405-${toPersianDigits(orderNumber)}`,
      total: grandTotal,
      name: fullName.trim(),
      payment: paymentMethod === 'online' ? 'پرداخت آنلاین بانکی' : 'پرداخت در محل (مشهد)',
    });
    onClearCart();
    setStep('confirmed');
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/45 backdrop-blur-[2px] flex justify-end animate-fade-in"
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-label="سبد خرید"
    >
      <div
        className="w-full max-w-[460px] bg-canvas h-full flex flex-col justify-between shadow-2xl animate-drawer-left"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-hairline flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-ink stroke-[1.75]" />
            <h2 className="text-base font-semibold text-ink">
              {step === 'bag' && `سبد خرید (${formatNumber(items.reduce((s, i) => s + i.quantity, 0))})`}
              {step === 'checkout' && 'تکمیل اطلاعات ارسال'}
              {step === 'confirmed' && 'سفارش شما ثبت شد'}
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="بستن سبد خرید"
            className="p-2 text-ink-soft hover:text-ink transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto drawer-scroll px-6 py-5">
          {step === 'confirmed' && orderSummary ? (
            <div className="py-10 space-y-6 text-center">
              <CheckCircle2 className="w-12 h-12 text-navy mx-auto stroke-[1.5]" />
              <div className="space-y-2">
                <h3 className="text-xl font-semibold text-ink">
                  {orderSummary.name} عزیز، از خرید شما سپاسگزاریم
                </h3>
                <p className="text-sm text-ink-soft leading-relaxed">
                  سفارش شما در سامانه پوشاک اطمینان ثبت شد و برای هماهنگی ارسال با شما تماس گرفته خواهد شد.
                </p>
              </div>
              <div className="border border-hairline bg-studio/50 p-5 space-y-3 text-sm text-right">
                <div className="flex items-center justify-between">
                  <span className="text-ink-muted">کد پیگیری</span>
                  <span className="font-semibold text-ink tabular-nums" dir="ltr">
                    {orderSummary.code}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-ink-muted">روش پرداخت</span>
                  <span className="text-ink">{orderSummary.payment}</span>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-hairline">
                  <span className="text-ink-muted">مبلغ کل</span>
                  <span className="font-semibold text-ink tabular-nums">
                    {formatToman(orderSummary.total)}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={handleClose}
                className="w-full h-12 bg-ink text-white text-sm font-medium hover:bg-navy transition-colors"
              >
                بازگشت به فروشگاه
              </button>
            </div>
          ) : step === 'checkout' ? (
            <form id="checkout-form" onSubmit={handleSubmitOrder} className="space-y-4">
              {formError && (
                <div className="p-3 bg-studio border border-ink text-xs text-ink">
                  {formError}
                </div>
              )}

              <div className="space-y-1.5">
                <label htmlFor="chk-name" className="text-xs font-medium text-ink block">
                  نام و نام خانوادگی *
                </label>
                <input
                  id="chk-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="مثال: علی رضایی"
                  className="w-full h-11 px-3.5 border border-hairline text-sm text-ink bg-canvas focus:border-ink"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label htmlFor="chk-phone" className="text-xs font-medium text-ink block">
                    شماره موبایل *
                  </label>
                  <input
                    id="chk-phone"
                    type="tel"
                    required
                    dir="ltr"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="0915..."
                    className="w-full h-11 px-3.5 border border-hairline text-sm text-ink bg-canvas text-right focus:border-ink"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="chk-city" className="text-xs font-medium text-ink block">
                    شهر
                  </label>
                  <input
                    id="chk-city"
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full h-11 px-3.5 border border-hairline text-sm text-ink bg-canvas focus:border-ink"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="chk-address" className="text-xs font-medium text-ink block">
                  نشانی کامل پستی *
                </label>
                <textarea
                  id="chk-address"
                  required
                  rows={3}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="خیابان، پلاک، واحد..."
                  className="w-full p-3.5 border border-hairline text-sm text-ink bg-canvas focus:border-ink resize-none"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="chk-postal" className="text-xs font-medium text-ink block">
                  کد پستی (اختیاری)
                </label>
                <input
                  id="chk-postal"
                  type="text"
                  dir="ltr"
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  placeholder="91..."
                  className="w-full h-11 px-3.5 border border-hairline text-sm text-ink bg-canvas text-right focus:border-ink"
                />
              </div>

              <div className="pt-2 space-y-2">
                <div className="text-xs font-medium text-ink">روش پرداخت</div>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('online')}
                    className={`h-11 px-3 border text-xs font-medium transition-colors ${
                      paymentMethod === 'online'
                        ? 'border-ink bg-ink text-white'
                        : 'border-hairline text-ink-soft hover:border-ink'
                    }`}
                  >
                    پرداخت آنلاین بانکی
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('cod')}
                    className={`h-11 px-3 border text-xs font-medium transition-colors ${
                      paymentMethod === 'cod'
                        ? 'border-ink bg-ink text-white'
                        : 'border-hairline text-ink-soft hover:border-ink'
                    }`}
                  >
                    پرداخت در محل (مشهد)
                  </button>
                </div>
              </div>
            </form>
          ) : items.length === 0 ? (
            <div className="py-20 text-center space-y-4">
              <ShoppingBag className="w-10 h-10 text-hairline-strong mx-auto stroke-[1.25]" />
              <p className="text-sm text-ink-soft">
                سبد خرید شما در حال حاضر خالی است.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="h-10 px-6 border border-ink text-ink text-xs font-medium hover:bg-ink hover:text-white transition-colors"
              >
                مشاهده کالکشن
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              {/* Free Shipping Progress */}
              <div className="p-3.5 bg-studio/70 border border-hairline space-y-2">
                <p className="text-xs text-ink-soft">
                  {qualifiesFreeShipping ? (
                    <span className="text-navy font-medium">
                      سفارش شما شامل ارسال رایگان سراسری است.
                    </span>
                  ) : (
                    <>
                      تنها{' '}
                      <span className="font-semibold text-ink tabular-nums">
                        {formatToman(remainingForFree)}
                      </span>{' '}
                      تا ارسال رایگان سفارش باقی مانده است.
                    </>
                  )}
                </p>
                <div className="h-1.5 w-full bg-hairline overflow-hidden">
                  <div
                    className="h-full bg-navy transition-all duration-300"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>

              {/* Cart Items */}
              <ul className="divide-y divide-hairline">
                {items.map((item) => (
                  <li key={item.key} className="py-4 flex gap-4">
                    <div
                      className={`w-20 h-24 shrink-0 border border-hairline overflow-hidden ${
                        item.product.image.fit === 'contain' ? 'bg-white' : 'bg-studio'
                      }`}
                    >
                      <SafeImage
                        src={item.product.image.src}
                        alt={item.product.title}
                        fit={item.product.image.fit}
                        className="w-full h-full"
                      />
                    </div>

                    <div className="flex-1 flex flex-col justify-between gap-2 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h3 className="text-sm font-medium text-ink truncate">
                            {item.product.title}
                          </h3>
                          <p className="text-xs text-ink-muted mt-0.5">
                            رنگ: {item.color} · سایز: {item.size}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.key)}
                          aria-label={`حذف ${item.product.title}`}
                          className="p-1 text-ink-muted hover:text-ink transition-colors shrink-0"
                        >
                          <Trash2 className="w-4 h-4 stroke-[1.6]" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center border border-hairline h-8">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.key, -1)}
                            aria-label="کاهش تعداد"
                            className="w-8 h-full flex items-center justify-center text-ink-soft hover:text-ink hover:bg-studio"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-7 text-center text-xs font-medium tabular-nums">
                            {formatNumber(item.quantity)}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.key, 1)}
                            aria-label="افزایش تعداد"
                            className="w-8 h-full flex items-center justify-center text-ink-soft hover:text-ink hover:bg-studio"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <span className="text-sm font-semibold text-ink tabular-nums">
                          {formatToman(item.product.price * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Footer Totals */}
        {step !== 'confirmed' && items.length > 0 && (
          <div className="px-6 py-5 border-t border-hairline bg-studio/40 space-y-4">
            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between text-ink-soft">
                <span>جمع کالاها</span>
                <span className="tabular-nums">{formatToman(subtotal)}</span>
              </div>
              <div className="flex items-center justify-between text-ink-soft">
                <span>هزینه ارسال</span>
                <span className="tabular-nums">
                  {shippingCost === 0 ? 'رایگان' : formatToman(shippingCost)}
                </span>
              </div>
              <div className="flex items-center justify-between pt-2.5 border-t border-hairline text-sm font-semibold text-ink">
                <span>مبلغ قابل پرداخت</span>
                <span className="tabular-nums">{formatToman(grandTotal)}</span>
              </div>
            </div>

            {step === 'bag' ? (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="w-full h-12 bg-ink text-white text-sm font-semibold hover:bg-navy transition-colors"
              >
                ادامه و ثبت سفارش
              </button>
            ) : (
              <div className="flex gap-2.5">
                <button
                  type="button"
                  onClick={() => setStep('bag')}
                  className="h-12 px-5 border border-ink text-ink text-sm font-medium hover:bg-studio transition-colors"
                >
                  بازگشت
                </button>
                <button
                  type="submit"
                  form="checkout-form"
                  className="flex-1 h-12 bg-ink text-white text-sm font-semibold hover:bg-navy transition-colors"
                >
                  ثبت نهایی سفارش
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
