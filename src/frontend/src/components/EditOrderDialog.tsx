import type { Order } from "@/backend.d";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useUpdateOrder } from "@/hooks/useQueries";
import { Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

const STATUS_OPTIONS = [
  "PO Received",
  "Invoice Generated",
  "Ready for Dispatch",
  "Shipped",
];

interface EditOrderDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  order: Order;
}

export function EditOrderDialog({
  open,
  onOpenChange,
  order,
}: EditOrderDialogProps) {
  const [customerName, setCustomerName] = useState(order.customerName);
  const [customerPhone, setCustomerPhone] = useState(order.customerPhone);
  const [destination, setDestination] = useState(order.destination);
  const [orderDate, setOrderDate] = useState(order.orderDate);
  const [status, setStatus] = useState(order.status);

  const updateOrder = useUpdateOrder();

  useEffect(() => {
    setCustomerName(order.customerName);
    setCustomerPhone(order.customerPhone);
    setDestination(order.destination);
    setOrderDate(order.orderDate);
    setStatus(order.status);
  }, [order]);

  const resetForm = () => {
    setCustomerName(order.customerName);
    setCustomerPhone(order.customerPhone);
    setDestination(order.destination);
    setOrderDate(order.orderDate);
    setStatus(order.status);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await updateOrder.mutateAsync({
        billNumber: order.billNumber,
        customerName: customerName.trim(),
        customerPhone: customerPhone.trim(),
        destination: destination.trim(),
        orderDate: orderDate.trim(),
        status,
      });
      toast.success("Bill updated successfully");
      onOpenChange(false);
    } catch {
      toast.error("Failed to update bill. Please try again.");
    }
  };

  const handleOpenChange = (val: boolean) => {
    if (!val) resetForm();
    onOpenChange(val);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-md" data-ocid="edit_order.dialog">
        <DialogHeader>
          <DialogTitle>Edit Bill</DialogTitle>
          <DialogDescription>
            Update the details for Bill No. <strong>{order.billNumber}</strong>.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 mt-2">
          {/* Bill No. — read only */}
          <div className="space-y-1.5">
            <Label htmlFor="edit_billNumber">Bill No.</Label>
            <Input
              id="edit_billNumber"
              value={order.billNumber}
              readOnly
              disabled
              className="bg-muted cursor-not-allowed"
            />
          </div>

          {/* Customer Name */}
          <div className="space-y-1.5">
            <Label htmlFor="edit_customerName">Customer Name</Label>
            <Input
              id="edit_customerName"
              data-ocid="edit_order.input"
              placeholder="e.g. Rahul Sharma"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
            />
          </div>

          {/* Customer Phone */}
          <div className="space-y-1.5">
            <Label htmlFor="edit_customerPhone">Customer Phone</Label>
            <Input
              id="edit_customerPhone"
              data-ocid="edit_order.input"
              placeholder="e.g. +91 98765 43210"
              value={customerPhone}
              onChange={(e) => setCustomerPhone(e.target.value)}
            />
          </div>

          {/* Destination */}
          <div className="space-y-1.5">
            <Label htmlFor="edit_destination">Destination</Label>
            <Input
              id="edit_destination"
              data-ocid="edit_order.input"
              placeholder="e.g. Mumbai"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
            />
          </div>

          {/* Bill Date */}
          <div className="space-y-1.5">
            <Label htmlFor="edit_orderDate">Bill Date</Label>
            <Input
              id="edit_orderDate"
              type="date"
              data-ocid="edit_order.input"
              value={orderDate}
              onChange={(e) => setOrderDate(e.target.value)}
            />
          </div>

          {/* Status */}
          <div className="space-y-1.5">
            <Label htmlFor="edit_status">Status</Label>
            <Select value={status} onValueChange={setStatus}>
              <SelectTrigger id="edit_status" data-ocid="edit_order.select">
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent>
                {STATUS_OPTIONS.map((s) => (
                  <SelectItem key={s} value={s}>
                    {s}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <DialogFooter className="pt-2">
            <Button
              type="button"
              variant="outline"
              data-ocid="edit_order.cancel_button"
              onClick={() => handleOpenChange(false)}
              disabled={updateOrder.isPending}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              data-ocid="edit_order.submit_button"
              disabled={updateOrder.isPending}
            >
              {updateOrder.isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Saving…
                </>
              ) : (
                "Save Changes"
              )}
            </Button>
          </DialogFooter>
        </form>

        {updateOrder.isPending && (
          <div data-ocid="edit_order.loading_state" className="sr-only">
            Updating order…
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
