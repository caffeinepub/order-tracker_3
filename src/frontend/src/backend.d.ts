import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Order {
    customerName: string;
    status: string;
    destination: string;
    customerPhone: string;
    orderDate: string;
    billNumber: string;
}
export interface backendInterface {
    addOrder(order: Order): Promise<void>;
    deleteOrder(billNumber: string): Promise<void>;
    getAllOrders(): Promise<Array<Order>>;
    getOrder(orderId: string): Promise<Order>;
    updateOrder(order: Order): Promise<void>;
    updateOrderStatus(billNumber: string, newStatus: string): Promise<void>;
}
