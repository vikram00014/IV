import { getAllOrders } from "@/actions/order";
import AdminOrdersClient from "./orders-client";

export default async function AdminOrdersPage() {
    const { orders } = await getAllOrders({ page: 1 });
    return <AdminOrdersClient orders={orders as never} />;
}
