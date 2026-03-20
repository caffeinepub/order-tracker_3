import { cn } from "@/lib/utils";

const STATUS_STYLES: Record<string, string> = {
  "PO Received": "bg-[#E5E7EB] text-[#374151]",
  "Invoice Generated": "bg-[#DCEBFF] text-[#2563EB]",
  "Ready for Dispatch": "bg-[#FEF3C7] text-[#B45309]",
  Shipped: "bg-[#D1FAE5] text-[#059669]",
};

interface StatusPillProps {
  status: string;
  className?: string;
}

export function StatusPill({ status, className }: StatusPillProps) {
  const style = STATUS_STYLES[status] ?? "bg-[#E5E7EB] text-[#374151]";
  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium",
        style,
        className,
      )}
    >
      {status}
    </span>
  );
}
