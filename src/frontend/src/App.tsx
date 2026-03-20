import { Toaster } from "@/components/ui/sonner";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";
import OrderDetail from "./pages/OrderDetail";
import OrderList from "./pages/OrderList";

const queryClient = new QueryClient();

export type Route = { page: "list" } | { page: "detail"; billNumber: string };

export default function App() {
  const [route, setRoute] = useState<Route>({ page: "list" });

  return (
    <QueryClientProvider client={queryClient}>
      {route.page === "list" ? (
        <OrderList
          onViewDetail={(billNumber) =>
            setRoute({ page: "detail", billNumber })
          }
        />
      ) : (
        <OrderDetail
          billNumber={route.billNumber}
          onBack={() => setRoute({ page: "list" })}
        />
      )}
      <Toaster richColors position="top-right" />
    </QueryClientProvider>
  );
}
