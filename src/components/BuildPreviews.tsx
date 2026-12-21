import { Cloud, Database, HardDrive, LayoutGrid, Smartphone, WifiOff } from 'lucide-react';

export function KhataPreview() {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-56 sm:h-64 w-full items-center justify-center overflow-hidden rounded-xl border border-[#1F2937] bg-[#0B0F17] p-5"
    >
      {/* Subtle structural grid lines */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #1F2937 1px, transparent 1px), linear-gradient(to bottom, #1F2937 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />

      <div className="relative flex w-full max-w-md items-center justify-between gap-4 sm:gap-6">
        {/* Local Android device schematic */}
        <div className="w-[54%] rounded-xl border border-[#263244] bg-[#111827] p-3">
          <div className="mb-3 flex items-center justify-between border-b border-[#1F2937] pb-2">
            <div className="flex items-center gap-1.5 font-mono text-[10px] text-[#E5E7EB]">
              <Smartphone className="h-3 w-3 text-[#60A5FA]" />
              <span>Ledger</span>
            </div>
            <span className="font-mono text-[10px] text-[#9CA3AF]">Local DB</span>
          </div>

          <div className="space-y-2">
            {[
              { label: 'Account A', state: 'Credit', tone: 'bg-[#60A5FA]' },
              { label: 'Account B', state: 'Debit', tone: 'bg-[#4B5563]' },
              { label: 'Account C', state: 'Queued', tone: 'bg-[#374151]' },
            ].map((row) => (
              <div
                key={row.label}
                className="flex items-center justify-between rounded-md border border-[#1F2937] bg-[#0B0F17] px-2.5 py-2"
              >
                <div className="flex items-center gap-2">
                  <span className={`h-1.5 w-1.5 rounded-full ${row.tone}`} />
                  <span className="text-[11px] font-medium text-[#E5E7EB]">{row.label}</span>
                </div>
                <span className="font-mono text-[10px] text-[#9CA3AF]">{row.state}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Sync connector */}
        <div className="flex flex-col items-center gap-2">
          <div className="h-px w-8 sm:w-12 border-t border-dashed border-[#60A5FA]/60" />
          <span className="font-mono text-[9px] tracking-wider text-[#60A5FA]">SYNC</span>
          <div className="h-px w-8 sm:w-12 border-t border-dashed border-[#334155]" />
        </div>

        {/* Storage & Cloud nodes */}
        <div className="flex w-[34%] flex-col gap-2.5">
          <div className="rounded-lg border border-[#263244] bg-[#111827] px-3 py-2.5">
            <div className="flex items-center gap-2 font-mono text-[10px] text-[#E5E7EB]">
              <HardDrive className="h-3.5 w-3.5 text-[#9CA3AF]" />
              <span>Offline</span>
            </div>
            <div className="mt-1.5 flex items-center gap-1.5 font-mono text-[9px] text-[#6B7280]">
              <WifiOff className="h-2.5 w-2.5" />
              <span>Works offline</span>
            </div>
          </div>

          <div className="rounded-lg border border-[#60A5FA]/30 bg-[#111827] px-3 py-2.5">
            <div className="flex items-center gap-2 font-mono text-[10px] text-[#E5E7EB]">
              <Cloud className="h-3.5 w-3.5 text-[#60A5FA]" />
              <span>Firebase</span>
            </div>
            <div className="mt-1.5 flex items-center gap-1.5 font-mono text-[9px] text-[#9CA3AF]">
              <Database className="h-2.5 w-2.5 text-[#60A5FA]" />
              <span>Cloud sync</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function BakeryPosPreview() {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-44 w-full flex-col justify-between overflow-hidden rounded-xl border border-[#1F2937] bg-[#0B0F17] p-3.5"
    >
      {/* Top register bar */}
      <div className="flex items-center justify-between border-b border-[#1F2937] pb-2">
        <span className="font-mono text-[10px] text-[#E5E7EB]">Register A</span>
        <span className="font-mono text-[10px] text-[#60A5FA]">Sync Ready</span>
      </div>

      {/* Simple order grid + receipt column */}
      <div className="mt-2.5 grid flex-1 grid-cols-5 gap-2.5">
        <div className="col-span-3 grid grid-cols-2 gap-1.5">
          {['Item 1', 'Item 2', 'Item 3', 'Item 4'].map((item, i) => (
            <div
              key={item}
              className={`flex flex-col justify-between rounded-md border px-2 py-1.5 ${
                i === 0
                  ? 'border-[#60A5FA]/40 bg-[#60A5FA]/10'
                  : 'border-[#1F2937] bg-[#111827]'
              }`}
            >
              <span className="text-[10px] font-medium text-[#E5E7EB]">{item}</span>
              <div className="h-1 w-8 rounded-full bg-[#334155]" />
            </div>
          ))}
        </div>

        <div className="col-span-2 flex flex-col justify-between rounded-md border border-[#1F2937] bg-[#111827] p-2">
          <div className="space-y-1.5">
            <div className="h-1.5 w-full rounded-full bg-[#334155]" />
            <div className="h-1.5 w-4/5 rounded-full bg-[#263244]" />
            <div className="h-1.5 w-3/5 rounded-full bg-[#263244]" />
          </div>
          <div className="rounded bg-[#60A5FA]/20 py-1 text-center font-mono text-[9px] text-[#60A5FA]">
            Receipt
          </div>
        </div>
      </div>
    </div>
  );
}

export function WebDashboardPreview() {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-44 sm:h-52 w-full overflow-hidden rounded-xl border border-[#1F2937] bg-[#0B0F17]"
    >
      {/* Left rail */}
      <div className="hidden w-28 shrink-0 flex-col border-r border-[#1F2937] bg-[#0E1420] p-3 sm:flex">
        <div className="mb-4 flex items-center gap-1.5 font-mono text-[10px] text-[#E5E7EB]">
          <LayoutGrid className="h-3 w-3 text-[#60A5FA]" />
          <span>Admin</span>
        </div>
        <div className="space-y-2">
          {['Overview', 'Records', 'Settings'].map((nav, idx) => (
            <div
              key={nav}
              className={`rounded px-2 py-1 text-[10px] ${
                idx === 0
                  ? 'bg-[#1F2937] font-medium text-[#F9FAFB]'
                  : 'text-[#6B7280]'
              }`}
            >
              {nav}
            </div>
          ))}
        </div>
      </div>

      {/* Main dashboard pane */}
      <div className="flex flex-1 flex-col gap-3 p-3.5 sm:p-4">
        {/* Top bar */}
        <div className="flex items-center justify-between">
          <div className="h-2.5 w-24 rounded-full bg-[#334155]" />
          <div className="font-mono text-[10px] text-[#6B7280]">Desktop · Mobile</div>
        </div>

        {/* Summary blocks (abstract bars, zero fake metrics) */}
        <div className="grid grid-cols-3 gap-2.5">
          {[
            { bar: 'w-2/3', accent: true },
            { bar: 'w-1/2', accent: false },
            { bar: 'w-3/4', accent: false },
          ].map((tile, idx) => (
            <div
              key={idx}
              className="rounded-lg border border-[#1F2937] bg-[#111827] p-2.5"
            >
              <div className="mb-2 h-1.5 w-10 rounded-full bg-[#374151]" />
              <div
                className={`h-2 rounded-full ${tile.bar} ${
                  tile.accent ? 'bg-[#60A5FA]/80' : 'bg-[#4B5563]'
                }`}
              />
            </div>
          ))}
        </div>

        {/* Table rows */}
        <div className="flex flex-1 flex-col justify-between rounded-lg border border-[#1F2937] bg-[#111827] p-2.5">
          {[0, 1, 2].map((row) => (
            <div
              key={row}
              className="flex items-center justify-between border-b border-[#1F2937]/80 py-1.5 last:border-b-0"
            >
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-sm bg-[#334155]" />
                <div className={`h-1.5 rounded-full bg-[#374151] ${row === 1 ? 'w-24' : 'w-16'}`} />
              </div>
              <div className="flex items-center gap-3">
                <div className="hidden h-1.5 w-12 rounded-full bg-[#263244] sm:block" />
                <div
                  className={`h-1.5 w-8 rounded-full ${
                    row === 0 ? 'bg-[#60A5FA]/70' : 'bg-[#334155]'
                  }`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
