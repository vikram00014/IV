import { getUserOrders } from "@/actions/order";
import { formatPrice, formatDate } from "@/lib/utils";
import Link from "next/link";
import { Package } from "lucide-react";

const statusColor: Record<string, string> = {
    PENDING: "badge-pending",
    PROCESSING: "badge-processing",
    SHIPPED: "badge-shipped",
    DELIVERED: "badge-delivered",
    CANCELLED: "badge-cancelled",
};

export default async function OrdersPage() {
    const orders = await getUserOrders();

    return (
        <div className="container-site section" style={{ maxWidth: "900px" }}>
            <h1 className="font-display" style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 400, marginBottom: "3rem" }}>
                My Orders
            </h1>

            {orders.length === 0 ? (
                <div style={{ textAlign: "center", padding: "5rem 0" }}>
                    <Package size={48} style={{ color: "var(--muted)", margin: "0 auto 1.5rem" }} />
                    <p style={{ color: "var(--muted-foreground)", marginBottom: "2rem" }}>You haven&apos;t placed any orders yet</p>
                    <Link href="/products" className="btn-gold">Start Shopping</Link>
                </div>
            ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                    {orders.map((order) => (
                        <div key={order.id} style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: "var(--radius)", overflow: "hidden" }}>
                            {/* Order Header */}
                            <div style={{ padding: "1.25rem 1.5rem", borderBottom: "1px solid var(--border)", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "0.75rem" }}>
                                <div style={{ display: "flex", gap: "2rem" }}>
                                    <div>
                                        <p style={{ fontSize: "0.7rem", color: "var(--muted-foreground)", letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: "0.2rem" }}>Order ID</p>
                                        <p style={{ fontFamily: "monospace", fontSize: "0.875rem" }}>#{order.id.slice(-8).toUpperCase()}</p>
                                    </div>
                                    <div>
                                        <p style={{ fontSize: "0.7rem", color: "var(--muted-foreground)", letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: "0.2rem" }}>Date</p>
                                        <p style={{ fontSize: "0.875rem" }}>{formatDate(order.createdAt)}</p>
                                    </div>
                                    <div>
                                        <p style={{ fontSize: "0.7rem", color: "var(--muted-foreground)", letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: "0.2rem" }}>Total</p>
                                        <p style={{ fontSize: "0.875rem", color: "var(--accent)", fontWeight: 600 }}>{formatPrice(order.total)}</p>
                                    </div>
                                </div>
                                <span className={statusColor[order.status]} style={{ fontSize: "0.7rem", padding: "0.3rem 0.8rem", borderRadius: "999px", fontWeight: 600, letterSpacing: "0.04em" }}>
                                    {order.status}
                                </span>
                            </div>

                            {/* Items */}
                            <div style={{ padding: "1rem 1.5rem", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                                {order.items.map((item) => (
                                    <div key={item.id} style={{ display: "flex", gap: "0.75rem", alignItems: "center" }}>
                                        <div style={{ width: "40px", height: "50px", background: "var(--card-elevated)", borderRadius: "4px", overflow: "hidden", flexShrink: 0 }}>
                                            {item.product.images[0] && <img src={item.product.images[0]} alt={item.product.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />}
                                        </div>
                                        <div style={{ flex: 1 }}>
                                            <p style={{ fontSize: "0.875rem", fontWeight: 500 }}>{item.product.name}</p>
                                            <p style={{ fontSize: "0.75rem", color: "var(--muted-foreground)" }}>Qty: {item.quantity} · {formatPrice(item.price)} each</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
