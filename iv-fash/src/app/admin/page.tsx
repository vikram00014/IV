import { getDashboardStats } from "@/actions/order";
import { formatPrice, formatDate } from "@/lib/utils";
import { Package, ShoppingBag, Users, TrendingUp, Clock } from "lucide-react";

export default async function AdminDashboard() {
    const stats = await getDashboardStats();

    const cards = [
        { label: "Total Revenue", value: formatPrice(stats.totalRevenue), icon: TrendingUp, color: "var(--accent)" },
        { label: "Total Orders", value: stats.totalOrders, icon: ShoppingBag, color: "#60a5fa" },
        { label: "Active Products", value: stats.totalProducts, icon: Package, color: "#a78bfa" },
        { label: "Customers", value: stats.totalUsers, icon: Users, color: "#4ade80" },
    ];

    const statusColor: Record<string, string> = {
        PENDING: "badge-pending",
        PROCESSING: "badge-processing",
        SHIPPED: "badge-shipped",
        DELIVERED: "badge-delivered",
        CANCELLED: "badge-cancelled",
    };

    return (
        <div>
            {/* Header */}
            <div style={{ marginBottom: "2.5rem" }}>
                <h1 className="font-display" style={{ fontSize: "2rem", fontWeight: 400 }}>Dashboard</h1>
                <p style={{ color: "var(--muted-foreground)", marginTop: "0.25rem", fontSize: "0.875rem" }}>
                    Welcome back, Admin
                </p>
            </div>

            {/* Stats Cards */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "1.25rem", marginBottom: "3rem" }}>
                {cards.map(({ label, value, icon: Icon, color }) => (
                    <div
                        key={label}
                        style={{
                            background: "var(--card)",
                            border: "1px solid var(--border)",
                            borderRadius: "var(--radius)",
                            padding: "1.5rem",
                        }}
                    >
                        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1rem" }}>
                            <p style={{ fontSize: "0.75rem", color: "var(--muted-foreground)", letterSpacing: "0.06em", textTransform: "uppercase" }}>{label}</p>
                            <div style={{ width: "36px", height: "36px", borderRadius: "var(--radius)", background: `${color}18`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                                <Icon size={16} style={{ color }} />
                            </div>
                        </div>
                        <p style={{ fontSize: "1.75rem", fontWeight: 700, color }}>{value}</p>
                    </div>
                ))}
            </div>

            {/* Recent Orders */}
            <div
                style={{
                    background: "var(--card)",
                    border: "1px solid var(--border)",
                    borderRadius: "var(--radius)",
                    overflow: "hidden",
                }}
            >
                <div style={{ padding: "1.5rem", borderBottom: "1px solid var(--border)", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    <Clock size={16} style={{ color: "var(--accent)" }} />
                    <h2 style={{ fontSize: "0.85rem", fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase" }}>
                        Recent Orders
                    </h2>
                </div>

                {stats.recentOrders.length === 0 ? (
                    <div style={{ padding: "3rem", textAlign: "center", color: "var(--muted-foreground)" }}>
                        No orders yet
                    </div>
                ) : (
                    <table style={{ width: "100%", borderCollapse: "collapse" }}>
                        <thead>
                            <tr style={{ borderBottom: "1px solid var(--border)" }}>
                                {["Order ID", "Customer", "Amount", "Status", "Date"].map((h) => (
                                    <th key={h} style={{ padding: "0.75rem 1.5rem", textAlign: "left", fontSize: "0.7rem", letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--muted-foreground)", fontWeight: 500 }}>
                                        {h}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {stats.recentOrders.map((order) => (
                                <tr key={order.id} style={{ borderBottom: "1px solid var(--border)" }}>
                                    <td style={{ padding: "1rem 1.5rem", fontSize: "0.85rem", fontFamily: "monospace", color: "var(--muted-foreground)" }}>
                                        #{order.id.slice(-8).toUpperCase()}
                                    </td>
                                    <td style={{ padding: "1rem 1.5rem" }}>
                                        <p style={{ fontSize: "0.875rem", fontWeight: 500 }}>{order.user.name}</p>
                                        <p style={{ fontSize: "0.75rem", color: "var(--muted-foreground)" }}>{order.user.email}</p>
                                    </td>
                                    <td style={{ padding: "1rem 1.5rem", fontSize: "0.875rem", fontWeight: 600, color: "var(--accent)" }}>
                                        {formatPrice(order.total)}
                                    </td>
                                    <td style={{ padding: "1rem 1.5rem" }}>
                                        <span className={statusColor[order.status]} style={{ fontSize: "0.7rem", padding: "0.2rem 0.6rem", borderRadius: "999px", fontWeight: 600, letterSpacing: "0.04em" }}>
                                            {order.status}
                                        </span>
                                    </td>
                                    <td style={{ padding: "1rem 1.5rem", fontSize: "0.8rem", color: "var(--muted-foreground)" }}>
                                        {formatDate(order.createdAt)}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
}
