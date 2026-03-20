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
import { useAddOrder } from "@/hooks/useQueries";
import { Loader2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const STATUS_OPTIONS = [
  "PO Received",
  "Invoice Generated",
  "Ready for Dispatch",
  "Shipped",
];

interface AddOrderDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function AddOrderDialog({ open, onOpenChange }: AddOrderDialogProps) {
  const [billNumber, setBillNumber] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [destination, setDestination] = useState("");
  const [orderDate, setOrderDate] = useState("");
  const [status, setStatus] = useState("PO Received");
  const [billError, setBillError] = useState("");

  const addOrder = useAddOrder();

  const resetForm = () => {
    setBillNumber("");
    setCustomerName("");
    setCustomerPhone("");
    setDestination("");
    setOrderDate("");
    setStatus("PO Received");
    setBillError("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!billNumber.trim()) {
      setBillError("Bill No. is required");
      return;
    }
    setBillError("");

    try {
      await addOrder.mutateAsync({
        billNumber: billNumber.trim(),
        customerName: customerName.trim(),
        customerPhone: customerPhone.trim(),
        destination: destination.trim(),
        orderDate: orderDate.trim(),
        status,
      });
      toast.success("Order added successfully");
      resetForm();
      onOpenChange(false);
    } catch {
      toast.error("Failed to add order. Please try again.");
    }
  };

  const handleOpenChange = (val: boolean) => {
    if (!val) resetForm();
    onOpenChange(val);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-md" data-ocid="add_order.dialog">
        <DialogHeader>
          <DialogTitle>Add New Order</DialogTitle>
          <DialogDescription>
            Fill in the order details below. Bill No. is required.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 mt-2">
          {/* Bill No. */}
          <div className="space-y-1.5">
            <Label htmlFor="billNumber">
              Bill No. <span className="text-destructive">*</span>
            </Label>
            <Input
              id="billNumber"
              data-ocid="add_order.input"
              placeholder="e.g. INV-1042"
              value={billNumber}
              onChange={(e) => {
                setBillNumber(e.target.value);
                if (e.target.value.trim()) setBillError("");
              }}
            />
            {billError && (
              <p
                className="text-xs text-destructive"
                data-ocid="add_order.error_state"
              >
                {billError}
              </p>
            )}
          </div>

          {/* Customer Name */}
          <div className="space-y-1.5">
            <Label htmlFor="customerName">Customer Name</Label>
            <Input
              id="customerName"
              data-ocid="add_order.input"
              placeholder="e.g. Rahul Sharma"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
            />
          </div>

          {/* Customer Phone */}
          <div className="space-y-1.5">
            <Label htmlFor="customerPhone">Customer Phone</Label>
            <Input
              id="customerPhone"
              data-ocid="add_order.input"
              placeholder="e.g. +91 98765 43210"
              value={customerPhone}
              onChange={(e) => setCustomerPhone(e.target.value)}
            />
          </div>

          {/* Destination */}
          <div className="space-y-1.5">
            <Label htmlFor="destination">Destination</Label>
            <Input
              id="destination"
              data-ocid="add_order.input"
              placeholder="e.g. Mumbai"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
            />
          </div>

          {/* Bill Date */}
          <div className="space-y-1.5">
            <Label htmlFor="orderDate">Bill Date</Label>
            <Input
              id="orderDate"
              type="date"
              data-ocid="add_order.input"
              value={orderDate}
              onChange={(e) => setOrderDate(e.target.value)}
            />
          </div>

          {/* Status */}
          <div className="space-y-1.5">
            <Label htmlFor="status">Status</Label>
            <Select value={status} onValueChange={setStatus}>
              <SelectTrigger id="status" data-ocid="add_order.select">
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
              data-ocid="add_order.cancel_button"
              onClick={() => handleOpenChange(false)}
              disabled={addOrder.isPending}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              data-ocid="add_order.submit_button"
              disabled={addOrder.isPending}
            >
              {addOrder.isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Adding…
                </>
              ) : (
                "Add Order"
              )}
            </Button>
          </DialogFooter>
        </form>

        {addOrder.isPending && (
          <div data-ocid="add_order.loading_state" className="sr-only">
            Adding order…
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
