import { useState } from 'react';
import { Check, Clock, Copy, MapPin, Phone, X } from 'lucide-react';
import { BRANCHES, HERITAGE_TIMELINE } from '../data/catalog';

interface BranchesModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenCorporate: () => void;
}

export function BranchesModal({
  isOpen,
  onClose,
  onOpenCorporate,
}: BranchesModalProps) {
  const [selectedBranchId, setSelectedBranchId] = useState(BRANCHES[0].id);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  if (!isOpen) return null;

  const activeBranch =
    BRANCHES.find((b) => b.id === selectedBranchId) ?? BRANCHES[0];

  const handleCopy = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // ignore if clipboard blocked
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/40 backdrop-blur-[2px] flex items-center justify-center p-4 animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="branches-modal-title"
    >
      <div
        className="w-full max-w-[740px] max-h-[90vh] overflow-y-auto drawer-scroll bg-canvas border border-hairline shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 sm:px-8 py-5 border-b border-hairline flex items-center justify-between gap-4">
          <div>
            <h2
              id="branches-modal-title"
              className="text-lg font-normal text-ink"
            >
              درباره پوشاک اطمینان، شعب مشهد و ارسال
            </h2>
            <p className="text-xs font-light text-ink-muted mt-0.5">
              از اطمینان، با اطمینان خرید کنید · از ۱۳۳۲ تا امروز
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن"
            className="p-2 text-ink-soft hover:text-ink"
          >
            <X className="w-5 h-5 stroke-[1.4]" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-8">
          {/* Branches Tabs & Details */}
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-sm font-medium text-ink">شعب حضوری در مشهد</h3>
              <div className="flex flex-wrap gap-2" role="tablist">
                {BRANCHES.map((branch) => {
                  const active = branch.id === activeBranch.id;
                  return (
                    <button
                      key={branch.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedBranchId(branch.id)}
                      className={`px-3.5 py-1.5 text-xs font-light border transition-colors ${
                        active
                          ? 'border-ink bg-ink text-white'
                          : 'border-hairline text-ink-soft hover:border-ink hover:text-ink'
                      }`}
                    >
                      {branch.name}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="bg-studio/70 border border-hairline p-5 space-y-4">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-ink-muted shrink-0 mt-1 stroke-[1.5]" />
                  <div>
                    <div className="text-[11px] text-ink-muted">نشانی {activeBranch.name}</div>
                    <p className="text-sm font-normal text-ink mt-0.5 leading-relaxed">
                      {activeBranch.address}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(activeBranch.address, 'addr')}
                  className="h-8 px-2.5 bg-canvas border border-hairline text-[11px] text-ink-soft hover:text-ink inline-flex items-center gap-1 shrink-0"
                >
                  {copiedKey === 'addr' ? (
                    <>
                      <Check className="w-3 h-3" />
                      <span>کپی شد</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>کپی</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-ink-muted shrink-0 mt-1 stroke-[1.5]" />
                  <div>
                    <div className="text-[11px] text-ink-muted">تلفن تماس</div>
                    <a
                      href={`tel:${activeBranch.phone}`}
                      className="text-sm font-normal text-ink tabular-nums hover:underline block mt-0.5"
                      dir="ltr"
                    >
                      {activeBranch.displayPhone}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(activeBranch.phone, 'phone')}
                  className="h-8 px-2.5 bg-canvas border border-hairline text-[11px] text-ink-soft hover:text-ink inline-flex items-center gap-1 shrink-0"
                >
                  {copiedKey === 'phone' ? (
                    <>
                      <Check className="w-3 h-3" />
                      <span>کپی شد</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>کپی</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-ink-muted shrink-0 mt-1 stroke-[1.5]" />
                <div>
                  <div className="text-[11px] text-ink-muted">ساعت کاری</div>
                  <p className="text-xs text-ink-soft tabular-nums mt-0.5">
                    {activeBranch.hours}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Delivery & Exchange Summary */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-y border-hairline py-6 text-xs">
            <div className="space-y-1">
              <div className="font-medium text-ink">ارسال رایگان</div>
              <p className="font-light text-ink-muted leading-relaxed">
                سفارش‌های بالای ۵ میلیون تومان به سراسر کشور با کاور ضدچروک رایگان ارسال می‌شود.
              </p>
            </div>
            <div className="space-y-1">
              <div className="font-medium text-ink">۷ روز تعویض سایز</div>
              <p className="font-light text-ink-muted leading-relaxed">
                امکان تعویض سایز یا مدل و اصلاح رایگان آستین و قد شلوار در شعب مشهد.
              </p>
            </div>
            <div className="space-y-1">
              <div className="font-medium text-ink">سفارشات سازمانی</div>
              <p className="font-light text-ink-muted leading-relaxed">
                دوخت اختصاصی فرم شرکت‌ها با پارچه مطهری و جامعه.{' '}
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenCorporate();
                  }}
                  className="text-ink underline underline-offset-4"
                >
                  ثبت استعلام
                </button>
              </p>
            </div>
          </div>

          {/* Compact Heritage Timeline */}
          <div className="space-y-4">
            <h3 className="text-sm font-medium text-ink">تاریخچه برند اطمینان</h3>
            <div className="space-y-3">
              {HERITAGE_TIMELINE.map((step) => (
                <div
                  key={step.year}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 text-xs"
                >
                  <div className="sm:col-span-2 font-medium text-ink tabular-nums">
                    {step.year}
                  </div>
                  <div className="sm:col-span-10 space-y-0.5">
                    <div className="font-medium text-ink">{step.title}</div>
                    <p className="font-light text-ink-muted leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
