import { Cloud, Database, HardDrive, LayoutGrid, Smartphone, WifiOff } from 'lucide-react';

export function KhataPreview() {
  return (
    <div className="flex h-56 w-full items-center justify-center overflow-hidden rounded-xl border border-[#1F2937] bg-[#0B0F17] p-2 sm:h-64">
      <img
        src="/udharkhata.jpg"
        alt="Customer Ledger (Khata) Android app preview"
        className="h-full w-full rounded-lg object-contain"
      />
    </div>
  );
}

export function BakeryPosPreview() {
  return (
    <div className="h-44 w-full overflow-hidden rounded-xl border border-[#1F2937] bg-[#0B0F17]">
      <img
        src="/posbilling.png"
        alt="POS Billing interface preview"
        className="h-full w-full object-cover object-top"
      />
    </div>
  );
}

export function WebDashboardPreview() {
  return (
    <div className="h-44 w-full overflow-hidden rounded-xl border border-[#1F2937] bg-[#0B0F17] sm:h-52">
      <img
        src="/mainweb.png"
        alt="Responsive web dashboard preview"
        className="h-full w-full object-cover object-top"
      />
    </div>
  );
}
