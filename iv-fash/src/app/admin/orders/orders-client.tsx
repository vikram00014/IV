"use client";

import { useState, useTransition } from "react";
import { updateOrderStatus } from "@/actions/order";
import { formatPrice, formatDate } from "@/lib/utils";
import { ChevronDown } from "lucide-react";

const ORDER_STATUSES = ["PENDING", "PROCESSING", "SHIPPED", "DELIVERED", "CANCELLED"];
const statusColor: Record<string, string> = {
    PENDING: "badge-pending",
    PROCESSING: "badge-processing",
    SHIPPED: "badge-shipped",
    DELIVERED: "badge-delivered",
    CANCELLED: "badge-cancelled",
};

type Order = {
    id: string;
    total: number;
    status: string;
    address: string;
    city: string;
    phone: string;
    createdAt: Date;
    user: { name: string; email: string };
    items: { id: string }[];
};

export default function AdminOrdersClient({ orders: initial }: { orders: Order[] }) {
    const [orders, setOrders] = useState(initial);
    const [isPending, startTransition] = useTransition();
    const [statusFilter, setStatusFilter] = useState("ALL");

    const filtered = statusFilter === "ALL" ? orders : orders.filter((o) => o.status === statusFilter);

    const handleStatusChange = (orderId: string, newStatus: string) => {
        startTransition(async () => {
            await updateOrderStatus(orderId, newStatus);
            setOrders((prev) => prev.map((o) => o.id === orderId ? { ...o, status: newStatus } : o));
        });
    };

    return (
        <div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "2.5rem", flexWrap: "wrap", gap: "1rem" }}>
                <div>
                    <h1 className="font-display" style={{ fontSize: "2rem", fontWeight: 400 }}>Orders</h1>
                    <p style={{ color: "var(--muted-foreground)", fontSize: "0.875rem", marginTop: "0.25rem" }}>{orders.length} total orders</p>
                </div>
                <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                    {["ALL", ...ORDER_STATUSES].map((s) => (
                        <button key={s} onClick={() => setStatusFilter(s)} style={{ padding: "0.4rem 0.8rem", fontSize: "0.7rem", letterSpacing: "0.04em", background: statusFilter === s ? "rgba(201,168,76,0.1)" : "transparent", border: `1px solid ${statusFilter === s ? "var(--accent)" : "var(--border)"}`, color: statusFilter === s ? "var(--accent)" : "var(--muted-foreground)", borderRadius: "999px", cursor: "pointer", textTransform: "uppercase" }}>
                            {s === "ALL" ? "All" : s}
                        </button>
                    ))}
                </div>
            </div>

            <div style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: "var(--radius)", overflow: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", minWidth: "700px" }}>
                    <thead>
                        <tr style={{ borderBottom: "1px solid var(--border)" }}>
                            {["Order ID", "Customer", "Items", "Total", "Status", "Date", "Update Status"].map((h) => (
                                <th key={h} style={{ padding: "0.75rem 1.25rem", textAlign: "left", fontSize: "0.7rem", letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--muted-foreground)", fontWeight: 500, whiteSpace: "nowrap" }}>{h}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {filtered.length === 0 && (
                            <tr><td colSpan={7} style={{ padding: "3rem", textAlign: "center", color: "var(--muted-foreground)" }}>No orders{statusFilter !== "ALL" ? ` with status ${statusFilter}` : " yet"}</td></tr>
                        )}
                        {filtered.map((order) => (
                            <tr key={order.id} style={{ borderBottom: "1px solid var(--border)" }}>
                                <td style={{ padding: "1rem 1.25rem", fontFamily: "monospace", fontSize: "0.8rem", color: "var(--muted-foreground)" }}>#{order.id.slice(-8).toUpperCase()}</td>
                                <td style={{ padding: "1rem 1.25rem" }}>
                                    <p style={{ fontSize: "0.875rem", fontWeight: 500 }}>{order.user.name}</p>
                                    <p style={{ fontSize: "0.75rem", color: "var(--muted-foreground)" }}>{order.city} · {order.phone}</p>
                                </td>
                                <td style={{ padding: "1rem 1.25rem", fontSize: "0.875rem", color: "var(--muted-foreground)" }}>{order.items.length} item{order.items.length !== 1 ? "s" : ""}</td>
                                <td style={{ padding: "1rem 1.25rem", color: "var(--accent)", fontWeight: 600, fontSize: "0.875rem" }}>{formatPrice(order.total)}</td>
                                <td style={{ padding: "1rem 1.25rem" }}>
                                    <span className={statusColor[order.status]} style={{ fontSize: "0.7rem", padding: "0.2rem 0.6rem", borderRadius: "999px", fontWeight: 600 }}>{order.status}</span>
                                </td>
                                <td style={{ padding: "1rem 1.25rem", fontSize: "0.8rem", color: "var(--muted-foreground)", whiteSpace: "nowrap" }}>{formatDate(order.createdAt)}</td>
                                <td style={{ padding: "1rem 1.25rem" }}>
                                    <div style={{ position: "relative", display: "inline-block" }}>
                                        <select value={order.status} onChange={(e) => handleStatusChange(order.id, e.target.value)} disabled={isPending || order.status === "DELIVERED" || order.status === "CANCELLED"} style={{ appearance: "none", background: "var(--card-elevated)", border: "1px solid var(--border)", color: "var(--foreground)", padding: "0.35rem 1.75rem 0.35rem 0.75rem", fontSize: "0.8rem", borderRadius: "var(--radius)", cursor: "pointer" }}>
                                            {ORDER_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                                        </select>
                                        <ChevronDown size={12} style={{ position: "absolute", right: "0.5rem", top: "50%", transform: "translateY(-50%)", pointerEvents: "none", color: "var(--muted)" }} />
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
