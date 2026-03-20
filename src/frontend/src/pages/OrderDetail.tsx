import { EditOrderDialog } from "@/components/EditOrderDialog";
import { StatusPill } from "@/components/StatusPill";
import { Button } from "@/components/ui/button";
import { useGetOrder, useUpdateOrderStatus } from "@/hooks/useQueries";
import { cn } from "@/lib/utils";
import {
  ArrowLeft,
  Calendar,
  Loader2,
  MapPin,
  Package,
  Pencil,
  User,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

const STATUSES = [
  "PO Received",
  "Invoice Generated",
  "Ready for Dispatch",
  "Shipped",
] as const;

const STATUS_BUTTON_STYLES: Record<string, string> = {
  "PO Received":
    "bg-[#E5E7EB] text-[#374151] border-[#D1D5DB] hover:bg-[#D1D5DB]",
  "Invoice Generated":
    "bg-[#DCEBFF] text-[#2563EB] border-[#BFDBFE] hover:bg-[#BFDBFE]",
  "Ready for Dispatch":
    "bg-[#FEF3C7] text-[#B45309] border-[#FDE68A] hover:bg-[#FDE68A]",
  Shipped: "bg-[#D1FAE5] text-[#059669] border-[#A7F3D0] hover:bg-[#A7F3D0]",
};

const STATUS_ACTIVE_STYLES: Record<string, string> = {
  "PO Received": "ring-2 ring-[#374151] ring-offset-1",
  "Invoice Generated": "ring-2 ring-[#2563EB] ring-offset-1",
  "Ready for Dispatch": "ring-2 ring-[#B45309] ring-offset-1",
  Shipped: "ring-2 ring-[#059669] ring-offset-1",
};

interface OrderDetailProps {
  billNumber: string;
  onBack: () => void;
}

export default function OrderDetail({ billNumber, onBack }: OrderDetailProps) {
  const { data: order, isLoading, isError } = useGetOrder(billNumber);
  const { mutate: updateStatus, isPending } = useUpdateOrderStatus();
  const [editOpen, setEditOpen] = useState(false);

  const handleStatusChange = (status: string) => {
    if (!order || order.status === status) return;
    updateStatus(
      { billNumber, status },
      {
        onSuccess: () => toast.success(`Status updated to "${status}"`),
        onError: () => toast.error("Failed to update status"),
      },
    );
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Top Nav */}
      <header className="sticky top-0 z-10 bg-white border-b border-border shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center gap-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <Package className="w-4 h-4 text-white" />
            </div>
            <span className="text-lg font-semibold text-foreground">
              Order Tracker
            </span>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
        >
          <Button
            type="button"
            variant="ghost"
            data-ocid="order.secondary_button"
            className="mb-6 gap-2 text-muted-foreground hover:text-foreground"
            onClick={onBack}
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Orders
          </Button>
        </motion.div>

        {isLoading && (
          <div
            data-ocid="order.loading_state"
            className="flex items-center justify-center py-24"
          >
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        )}

        {isError && (
          <div
            data-ocid="order.error_state"
            className="text-center py-24 text-muted-foreground"
          >
            <p>Order not found.</p>
          </div>
        )}

        {order && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="space-y-6"
          >
            {/* Order Header Card */}
            <div className="bg-white rounded-2xl shadow-card border border-border p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-sm text-muted-foreground font-medium uppercase tracking-wide">
                    Bill Number
                  </p>
                  <h1 className="text-2xl font-bold text-foreground mt-1">
                    {order.billNumber}
                  </h1>
                </div>
                <div className="flex items-center gap-2">
                  <StatusPill
                    status={order.status}
                    className="text-sm px-3 py-1"
                  />
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    data-ocid="edit_order.open_modal_button"
                    className="rounded-lg gap-1.5 border-primary text-primary hover:bg-primary hover:text-white transition-colors"
                    onClick={() => setEditOpen(true)}
                  >
                    <Pencil className="w-3.5 h-3.5" />
                    Edit Bill
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-border">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center flex-shrink-0">
                    <User className="w-4 h-4 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Customer</p>
                    <p className="font-medium text-foreground">
                      {order.customerName}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-4 h-4 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Destination</p>
                    <p className="font-medium text-foreground">
                      {order.destination}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center flex-shrink-0">
                    <Calendar className="w-4 h-4 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Order Date</p>
                    <p className="font-medium text-foreground">
                      {order.orderDate}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Status Choice Component */}
            <div className="bg-white rounded-2xl shadow-card border border-border p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-base font-semibold text-foreground">
                  Update Status
                </h2>
                {isPending && (
                  <div
                    data-ocid="order.loading_state"
                    className="flex items-center gap-1.5 text-sm text-muted-foreground"
                  >
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    Updating…
                  </div>
                )}
              </div>

              <div className="flex flex-wrap gap-3">
                {STATUSES.map((status, idx) => (
                  <button
                    key={status}
                    type="button"
                    data-ocid={`order.toggle.${idx + 1}`}
                    disabled={isPending}
                    onClick={() => handleStatusChange(status)}
                    className={cn(
                      "px-4 py-2 rounded-xl text-sm font-medium border transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50 disabled:cursor-not-allowed",
                      STATUS_BUTTON_STYLES[status],
                      order.status === status && STATUS_ACTIVE_STYLES[status],
                    )}
                  >
                    {status}
                  </button>
                ))}
              </div>

              <p className="mt-3 text-xs text-muted-foreground">
                Currently: <span className="font-medium">{order.status}</span>
              </p>
            </div>
          </motion.div>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-12 py-6 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()}. Built with ❤️ using{" "}
        <a
          href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary hover:underline"
        >
          caffeine.ai
        </a>
      </footer>

      {/* Edit Order Dialog */}
      {order && (
        <EditOrderDialog
          open={editOpen}
          onOpenChange={setEditOpen}
          order={order}
        />
      )}
    </div>
  );
}
