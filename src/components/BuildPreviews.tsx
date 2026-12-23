import { useEffect, useState } from 'react';
import { Maximize2, X } from 'lucide-react';

interface LightboxState {
  src: string;
  alt: string;
}

function ImageLightbox({
  image,
  onClose,
}: {
  image: LightboxState | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!image) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [image, onClose]);

  if (!image) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={image.alt}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <button
        type="button"
        aria-label="Close image preview"
        onClick={onClose}
        className="fixed right-4 top-4 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-[#2B374B] bg-[#111827] text-[#F9FAFB] transition-colors hover:border-[#60A5FA]"
      >
        <X className="h-5 w-5" />
      </button>

      <img
        src={image.src}
        alt={image.alt}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[90vh] max-w-[92vw] rounded-xl border border-[#1F2937] object-contain shadow-2xl"
      />
    </div>
  );
}

export function KhataPreview() {
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  return (
    <>
      <button
        type="button"
        onClick={() =>
          setLightbox({
            src: '/udharkhata.jpg',
            alt: 'Customer Ledger Android app preview',
          })
        }
        className="group relative flex h-64 w-full cursor-zoom-in items-center justify-center gap-8 overflow-hidden rounded-xl border border-[#1F2937] bg-[#0B0F17] px-6 py-4 text-left sm:h-72"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.18]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #1F2937 1px, transparent 1px), linear-gradient(to bottom, #1F2937 1px, transparent 1px)',
            backgroundSize: '32px 32px',
          }}
        />

        <div className="relative h-full shrink-0 overflow-hidden rounded-2xl border-2 border-[#2B374B] bg-[#0B0F17] shadow-[0_12px_32px_-8px_rgba(0,0,0,0.65)]">
          <img
            src="/udharkhata.jpg"
            alt="Customer Ledger Android app preview"
            className="h-full w-auto object-cover object-top"
          />
        </div>

        <div className="relative hidden max-w-[200px] flex-col gap-2.5 sm:flex">
          <span className="font-mono text-[10px] uppercase tracking-wider text-[#60A5FA]">
            Mobile App UI
          </span>
          <div className="rounded-lg border border-[#1F2937] bg-[#111827]/90 px-3 py-2 text-xs text-[#E5E7EB]">
            Offline-first customer ledger
          </div>
          <div className="rounded-lg border border-[#1F2937] bg-[#111827]/90 px-3 py-2 text-xs text-[#E5E7EB]">
            Real-time Firebase sync
          </div>
          <div className="rounded-lg border border-[#1F2937] bg-[#111827]/90 px-3 py-2 text-xs text-[#E5E7EB]">
            Instant cash-in & due tracking
          </div>
        </div>

        <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-md border border-[#2B374B] bg-[#111827]/90 px-2 py-1 text-[10px] font-medium text-[#E5E7EB] opacity-0 transition-opacity group-hover:opacity-100">
          <Maximize2 className="h-3 w-3 text-[#60A5FA]" />
          View
        </span>
      </button>

      <ImageLightbox image={lightbox} onClose={() => setLightbox(null)} />
    </>
  );
}

export function BakeryPosPreview() {
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  return (
    <>
      <button
        type="button"
        onClick={() =>
          setLightbox({
            src: '/stallpos.jpg',
            alt: 'Stall POS mobile billing interface preview',
          })
        }
        className="group relative flex h-56 w-full cursor-zoom-in items-center justify-center overflow-hidden rounded-xl border border-[#1F2937] bg-[#0B0F17] px-4 py-3"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.18]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #1F2937 1px, transparent 1px), linear-gradient(to bottom, #1F2937 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />

        <div className="relative h-full shrink-0 overflow-hidden rounded-2xl border-2 border-[#2B374B] bg-[#0B0F17] shadow-[0_12px_32px_-8px_rgba(0,0,0,0.65)]">
          <img
            src="/stallpos.jpg"
            alt="Stall POS mobile billing interface preview"
            className="h-full w-auto object-cover object-top"
          />
        </div>

        <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-md border border-[#2B374B] bg-[#111827]/90 px-2 py-1 text-[10px] font-medium text-[#E5E7EB] opacity-0 transition-opacity group-hover:opacity-100">
          <Maximize2 className="h-3 w-3 text-[#60A5FA]" />
          View
        </span>
      </button>

      <ImageLightbox image={lightbox} onClose={() => setLightbox(null)} />
    </>
  );
}

export function WebDashboardPreview() {
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  return (
    <>
      <button
        type="button"
        onClick={() =>
          setLightbox({
            src: '/mainweb.png',
            alt: 'Bullion ERP offline jewelry POS and ledger dashboard preview',
          })
        }
        className="group relative flex h-64 w-full cursor-zoom-in items-center justify-center overflow-hidden rounded-xl border border-[#1F2937] bg-[#0B0F17] p-2 sm:h-72"
      >
        <img
          src="/mainweb.png"
          alt="Bullion ERP offline jewelry POS and ledger dashboard preview"
          className="h-full w-full rounded-lg object-contain"
        />

        <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-md border border-[#2B374B] bg-[#111827]/90 px-2 py-1 text-[10px] font-medium text-[#E5E7EB] opacity-0 transition-opacity group-hover:opacity-100">
          <Maximize2 className="h-3 w-3 text-[#60A5FA]" />
          View
        </span>
      </button>

      <ImageLightbox image={lightbox} onClose={() => setLightbox(null)} />
    </>
  );
}
