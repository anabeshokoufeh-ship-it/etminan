import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { toPersianDigits } from '../utils/format';

interface CorporateModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialType?: string;
  initialNotes?: string;
}

export function CorporateModal({
  isOpen,
  onClose,
  initialType,
  initialNotes,
}: CorporateModalProps) {
  const [organization, setOrganization] = useState('');
  const [contactName, setContactName] = useState('');
  const [phone, setPhone] = useState('');
  const [garmentType, setGarmentType] = useState('کت و شلوار فرم اداری');
  const [quantity, setQuantity] = useState('۲۰ تا ۵۰ دست');
  const [notes, setNotes] = useState('');
  const [submittedCode, setSubmittedCode] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setGarmentType(initialType ?? 'کت و شلوار فرم اداری');
      setNotes(initialNotes ?? '');
      setSubmittedCode(null);
    }
  }, [isOpen, initialType, initialNotes]);

  if (!isOpen) return null;

  const handleClose = () => {
    setSubmittedCode(null);
    onClose();
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!organization.trim() || !contactName.trim() || !phone.trim()) return;
    const code = Math.floor(100 + Math.random() * 899);
    setSubmittedCode(`ORG-${toPersianDigits(code)}`);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[2px] flex items-center justify-center p-4 animate-fade-in"
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="corporate-modal-title"
    >
      <div
        className="w-full max-w-[560px] bg-canvas border border-hairline shadow-2xl max-h-[92vh] overflow-y-auto drawer-scroll"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 border-b border-hairline flex items-center justify-between gap-4">
          <div>
            <p className="text-xs text-ink-muted">واحد قراردادهای عمده · مشهد</p>
            <h2
              id="corporate-modal-title"
              className="text-lg font-semibold text-ink mt-0.5"
            >
              ثبت درخواست سفارش سازمانی
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="بستن فرم سفارش سازمانی"
            className="p-2 text-ink-soft hover:text-ink"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {submittedCode ? (
            <div className="py-8 text-center space-y-5">
              <CheckCircle2 className="w-12 h-12 text-navy mx-auto stroke-[1.5]" />
              <div className="space-y-2">
                <h3 className="text-xl font-semibold text-ink">
                  درخواست شما با موفقیت ثبت شد
                </h3>
                <p className="text-sm text-ink-soft leading-relaxed">
                  کارشناسان واحد فروش سازمانی پوشاک اطمینان جهت هماهنگی بازدید نمونه پارچه و
                  اعلام پیش‌فاکتور با شما تماس می‌گیرند.
                </p>
              </div>
              <div className="inline-block border border-hairline bg-studio px-5 py-2.5 text-sm font-semibold text-ink tabular-nums" dir="ltr">
                {submittedCode}
              </div>
              <button
                type="button"
                onClick={handleClose}
                className="w-full h-11 bg-ink text-white text-sm font-medium hover:bg-navy transition-colors"
              >
                بستن پنجره
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label htmlFor="corp-org" className="text-xs font-medium text-ink block">
                  نام شرکت یا سازمان *
                </label>
                <input
                  id="corp-org"
                  type="text"
                  required
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                  placeholder="مثال: بانک، هتل یا هلدینگ..."
                  className="w-full h-11 px-3.5 border border-hairline text-sm text-ink focus:border-ink"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="space-y-1.5">
                  <label htmlFor="corp-contact" className="text-xs font-medium text-ink block">
                    نام رابط *
                  </label>
                  <input
                    id="corp-contact"
                    type="text"
                    required
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="نام و نام خانوادگی"
                    className="w-full h-11 px-3.5 border border-hairline text-sm text-ink focus:border-ink"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="corp-phone" className="text-xs font-medium text-ink block">
                    شماره تماس *
                  </label>
                  <input
                    id="corp-phone"
                    type="tel"
                    required
                    dir="ltr"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="051 / 0915..."
                    className="w-full h-11 px-3.5 border border-hairline text-sm text-ink text-right focus:border-ink"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="space-y-1.5">
                  <label htmlFor="corp-type" className="text-xs font-medium text-ink block">
                    نوع پوشش مورد نیاز
                  </label>
                  <select
                    id="corp-type"
                    value={garmentType}
                    onChange={(e) => setGarmentType(e.target.value)}
                    className="w-full h-11 px-3 border border-hairline text-sm text-ink bg-canvas focus:border-ink"
                  >
                    <option value="کت و شلوار فرم اداری">کت و شلوار فرم اداری</option>
                    <option value="کارت هدیه و بسته‌بندی سازمانی">کارت هدیه و بسته‌بندی سازمانی</option>
                    <option value="کت تک و شلوار فاستونی">کت تک و شلوار فاستونی</option>
                    <option value="پالتو و پوشاک زمستانی">پالتو و پوشاک زمستانی</option>
                    <option value="پیراهن و اکسسوری ست سازمانی">پیراهن و اکسسوری ست سازمانی</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="corp-qty" className="text-xs font-medium text-ink block">
                    برآورد تعداد
                  </label>
                  <select
                    id="corp-qty"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    className="w-full h-11 px-3 border border-hairline text-sm text-ink bg-canvas focus:border-ink"
                  >
                    <option value="۱۰ تا ۲۰ دست">۱۰ تا ۲۰ دست</option>
                    <option value="۲۰ تا ۵۰ دست">۲۰ تا ۵۰ دست</option>
                    <option value="۵۰ تا ۱۵۰ دست">۵۰ تا ۱۵۰ دست</option>
                    <option value="بیش از ۱۵۰ دست">بیش از ۱۵۰ دست</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="corp-notes" className="text-xs font-medium text-ink block">
                  توضیحات تکمیلی (اختیاری)
                </label>
                <textarea
                  id="corp-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="رنگ سازمانی، زمان تحویل مد نظر یا نوع پارچه..."
                  className="w-full p-3.5 border border-hairline text-sm text-ink resize-none focus:border-ink"
                />
              </div>

              <button
                type="submit"
                className="w-full h-12 bg-ink text-white text-sm font-semibold hover:bg-navy transition-colors"
              >
                ارسال درخواست و دریافت پیش‌فاکتور
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
