export function KhataPreview() {
  return (
    <div className="relative flex h-64 w-full items-center justify-center gap-8 overflow-hidden rounded-xl border border-[#1F2937] bg-[#0B0F17] px-6 py-4 sm:h-72">
      {/* Subtle background grid so the wide card doesn't feel empty */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #1F2937 1px, transparent 1px), linear-gradient(to bottom, #1F2937 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />

      {/* Phone frame */}
      <div className="relative h-full shrink-0 overflow-hidden rounded-2xl border-2 border-[#2B374B] bg-[#0B0F17] shadow-[0_12px_32px_-8px_rgba(0,0,0,0.65)]">
        <img
          src="/udharkhata.jpg"
          alt="Customer Ledger Android app preview"
          className="h-full w-auto object-cover object-top"
        />
      </div>

      {/* Subtle side context on tablet/desktop */}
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
    </div>
  );
}

export function BakeryPosPreview() {
  return (
    <div className="relative flex h-56 w-full items-center justify-center overflow-hidden rounded-xl border border-[#1F2937] bg-[#0B0F17] px-4 py-3">
      {/* Subtle matching grid background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #1F2937 1px, transparent 1px), linear-gradient(to bottom, #1F2937 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      {/* Centered mobile frame for Stall POS */}
      <div className="relative h-full shrink-0 overflow-hidden rounded-2xl border-2 border-[#2B374B] bg-[#0B0F17] shadow-[0_12px_32px_-8px_rgba(0,0,0,0.65)]">
        <img
          src="/stallpos.png"
          alt="Stall POS mobile billing interface preview"
          className="h-full w-auto object-cover object-top"
        />
      </div>
    </div>
  );
}

export function WebDashboardPreview() {
  return (
    <div className="flex h-64 w-full items-center justify-center overflow-hidden rounded-xl border border-[#1F2937] bg-[#0B0F17] p-2 sm:h-72">
      <img
        src="/mainweb.png"
        alt="Bullion ERP offline jewelry POS and ledger dashboard preview"
        className="h-full w-full rounded-lg object-contain"
      />
    </div>
  );
}
