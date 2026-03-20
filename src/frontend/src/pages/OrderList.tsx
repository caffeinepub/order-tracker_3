import { AddOrderDialog } from "@/components/AddOrderDialog";
import { StatusPill } from "@/components/StatusPill";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useDeleteOrder, useGetAllOrders } from "@/hooks/useQueries";
import { Package, Plus, Search, Trash2 } from "lucide-react";
import { motion } from "motion/react";
import { useMemo, useState } from "react";
import { toast } from "sonner";

const ITEMS_PER_PAGE = 10;
const SKELETON_ROWS = ["s1", "s2", "s3", "s4", "s5"];
const SKELETON_COLS = ["c1", "c2", "c3", "c4", "c5", "c6"];

interface OrderListProps {
  onViewDetail: (billNumber: string) => void;
}

export default function OrderList({ onViewDetail }: OrderListProps) {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [addDialogOpen, setAddDialogOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);
  const { data: orders = [], isLoading } = useGetAllOrders();
  const deleteOrder = useDeleteOrder();

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return orders;
    return orders.filter((o) => o.billNumber.toLowerCase().includes(q));
  }, [orders, search]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const paginated = filtered.slice(
    (page - 1) * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE,
  );

  const handleSearch = (val: string) => {
    setSearch(val);
    setPage(1);
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    try {
      await deleteOrder.mutateAsync(deleteTarget);
      toast.success("Order deleted");
    } catch {
      toast.error("Failed to delete order");
    } finally {
      setDeleteTarget(null);
    }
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

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero search */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col items-center mb-8 gap-4"
        >
          <h1 className="text-3xl font-bold text-foreground">
            Track Your Orders
          </h1>
          <p className="text-muted-foreground">
            Search and monitor all your shipments in one place
          </p>
          <div className="w-full max-w-xl flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                data-ocid="order.search_input"
                className="pl-10 h-11 rounded-xl border-border"
                placeholder="Search by Bill Number…"
                value={search}
                onChange={(e) => handleSearch(e.target.value)}
              />
            </div>
            <Button
              type="button"
              data-ocid="order.primary_button"
              className="h-11 px-5 rounded-xl"
            >
              Search
            </Button>
          </div>
        </motion.div>

        {/* Orders Card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="bg-white rounded-2xl shadow-card border border-border overflow-hidden"
        >
          {/* Card Header */}
          <div className="px-6 py-4 border-b border-border flex items-center justify-between">
            <h2 className="text-base font-semibold text-foreground">
              Active Orders
            </h2>
            <span className="text-sm text-muted-foreground">
              {isLoading
                ? "…"
                : `${filtered.length} order${filtered.length !== 1 ? "s" : ""}`}
            </span>
          </div>

          <div className="overflow-x-auto">
            <Table data-ocid="order.table">
              <TableHeader>
                <TableRow className="bg-muted/30">
                  <TableHead className="font-semibold text-foreground">
                    Bill Number
                  </TableHead>
                  <TableHead className="font-semibold text-foreground">
                    Customer Name
                  </TableHead>
                  <TableHead className="font-semibold text-foreground">
                    Destination
                  </TableHead>
                  <TableHead className="font-semibold text-foreground">
                    Status
                  </TableHead>
                  <TableHead className="font-semibold text-foreground">
                    Order Date
                  </TableHead>
                  <TableHead className="font-semibold text-foreground">
                    Action
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {isLoading ? (
                  SKELETON_ROWS.map((rowKey) => (
                    <TableRow key={rowKey}>
                      {SKELETON_COLS.map((colKey) => (
                        <TableCell key={colKey}>
                          <Skeleton className="h-4 w-24" />
                        </TableCell>
                      ))}
                    </TableRow>
                  ))
                ) : paginated.length === 0 ? (
                  <TableRow>
                    <TableCell
                      colSpan={6}
                      className="text-center py-12"
                      data-ocid="order.empty_state"
                    >
                      <div className="flex flex-col items-center gap-2 text-muted-foreground">
                        <Package className="w-8 h-8" />
                        <span>
                          No orders found{search ? ` for "${search}"` : ""}
                        </span>
                      </div>
                    </TableCell>
                  </TableRow>
                ) : (
                  paginated.map((order, idx) => (
                    <TableRow
                      key={order.billNumber}
                      data-ocid={`order.item.${idx + 1}`}
                      className="hover:bg-muted/20 transition-colors"
                    >
                      <TableCell className="font-medium text-primary">
                        {order.billNumber}
                      </TableCell>
                      <TableCell>{order.customerName}</TableCell>
                      <TableCell>{order.destination}</TableCell>
                      <TableCell>
                        <StatusPill status={order.status} />
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {order.orderDate}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            data-ocid={`order.edit_button.${idx + 1}`}
                            className="rounded-lg border-primary text-primary hover:bg-primary hover:text-white transition-colors"
                            onClick={() => onViewDetail(order.billNumber)}
                          >
                            View Details
                          </Button>
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            data-ocid={`order.delete_button.${idx + 1}`}
                            className="rounded-lg border-destructive text-destructive hover:bg-destructive hover:text-white transition-colors"
                            onClick={() => setDeleteTarget(order.billNumber)}
                            disabled={deleteOrder.isPending}
                          >
                            <Trash2 className="w-3.5 h-3.5 mr-1" />
                            Delete
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="px-6 py-3 border-t border-border flex items-center justify-between">
              <span className="text-sm text-muted-foreground">
                Page {page} of {totalPages}
              </span>
              <div className="flex gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  data-ocid="order.pagination_prev"
                  disabled={page === 1}
                  onClick={() => setPage((p) => p - 1)}
                >
                  Previous
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  data-ocid="order.pagination_next"
                  disabled={page === totalPages}
                  onClick={() => setPage((p) => p + 1)}
                >
                  Next
                </Button>
              </div>
            </div>
          )}
        </motion.div>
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

      {/* Floating Action Button */}
      <motion.button
        type="button"
        data-ocid="add_order.open_modal_button"
        aria-label="Add new order"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-primary text-white shadow-lg flex items-center justify-center hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 transition-colors"
        onClick={() => setAddDialogOpen(true)}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 20, delay: 0.3 }}
      >
        <Plus className="w-6 h-6" />
      </motion.button>

      {/* Add Order Dialog */}
      <AddOrderDialog open={addDialogOpen} onOpenChange={setAddDialogOpen} />

      {/* Delete Confirmation Dialog */}
      <AlertDialog
        open={!!deleteTarget}
        onOpenChange={(open) => {
          if (!open) setDeleteTarget(null);
        }}
      >
        <AlertDialogContent data-ocid="order.dialog">
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Order</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete bill{" "}
              <strong>{deleteTarget}</strong>? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel
              data-ocid="order.cancel_button"
              onClick={() => setDeleteTarget(null)}
            >
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              data-ocid="order.confirm_button"
              className="bg-destructive text-white hover:bg-destructive/90"
              onClick={handleConfirmDelete}
              disabled={deleteOrder.isPending}
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
