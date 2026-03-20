import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { Order } from "../backend.d";
import { useActor } from "./useActor";

export function useGetAllOrders() {
  const { actor, isFetching } = useActor();
  return useQuery<Order[]>({
    queryKey: ["orders"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllOrders();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetOrder(billNumber: string) {
  const { actor, isFetching } = useActor();
  return useQuery<Order>({
    queryKey: ["order", billNumber],
    queryFn: async () => {
      if (!actor) throw new Error("No actor");
      return actor.getOrder(billNumber);
    },
    enabled: !!actor && !isFetching && !!billNumber,
  });
}

export function useUpdateOrderStatus() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      billNumber,
      status,
    }: { billNumber: string; status: string }) => {
      if (!actor) throw new Error("No actor");
      return actor.updateOrderStatus(billNumber, status);
    },
    onSuccess: (_, { billNumber }) => {
      queryClient.invalidateQueries({ queryKey: ["orders"] });
      queryClient.invalidateQueries({ queryKey: ["order", billNumber] });
    },
  });
}

export function useAddOrder() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (order: {
      billNumber: string;
      customerName: string;
      customerPhone: string;
      destination: string;
      orderDate: string;
      status: string;
    }) => {
      if (!actor) throw new Error("No actor");
      return actor.addOrder({
        billNumber: order.billNumber,
        customerName: order.customerName,
        customerPhone: order.customerPhone,
        destination: order.destination,
        orderDate: order.orderDate,
        status: order.status,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["orders"] });
    },
  });
}

export function useDeleteOrder() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (billNumber: string) => {
      if (!actor) throw new Error("No actor");
      return actor.deleteOrder(billNumber);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["orders"] });
    },
  });
}

export function useUpdateOrder() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (order: {
      billNumber: string;
      customerName: string;
      customerPhone: string;
      destination: string;
      orderDate: string;
      status: string;
    }) => {
      if (!actor) throw new Error("No actor");
      return actor.updateOrder(order);
    },
    onSuccess: (_, order) => {
      queryClient.invalidateQueries({ queryKey: ["orders"] });
      queryClient.invalidateQueries({ queryKey: ["order", order.billNumber] });
    },
  });
}
