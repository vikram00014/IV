import { prisma } from "@/lib/prisma";
import { formatDate } from "@/lib/utils";

type UserWithCount = {
    id: string;
    name: string;
    email: string;
    role: string;
    createdAt: Date;
    _count: { orders: number };
};

export default async function AdminUsersPage() {
    const users = await prisma.user.findMany({
        orderBy: { createdAt: "desc" },
        include: { _count: { select: { orders: true } } },
    });

    return (
        <div>
            <div style={{ marginBottom: "2.5rem" }}>
                <h1 className="font-display" style={{ fontSize: "2rem", fontWeight: 400 }}>Users</h1>
                <p style={{ color: "var(--muted-foreground)", fontSize: "0.875rem", marginTop: "0.25rem" }}>{users.length} registered users</p>
            </div>

            <div style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: "var(--radius)", overflow: "hidden" }}>
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                    <thead>
                        <tr style={{ borderBottom: "1px solid var(--border)" }}>
                            {["User", "Email", "Role", "Orders", "Joined"].map((h) => (
                                <th key={h} style={{ padding: "0.75rem 1.25rem", textAlign: "left", fontSize: "0.7rem", letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--muted-foreground)", fontWeight: 500 }}>
                                    {h}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {users.length === 0 && (
                            <tr><td colSpan={5} style={{ padding: "3rem", textAlign: "center", color: "var(--muted-foreground)" }}>No users yet</td></tr>
                        )}
                        {users.map((user: UserWithCount) => (
                            <tr key={user.id} style={{ borderBottom: "1px solid var(--border)" }}>
                                <td style={{ padding: "1rem 1.25rem" }}>
                                    <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                                        <div style={{ width: "36px", height: "36px", borderRadius: "50%", background: "rgba(201,168,76,0.15)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--accent)", fontSize: "0.9rem", fontWeight: 700 }}>
                                            {user.name.charAt(0).toUpperCase()}
                                        </div>
                                        <span style={{ fontSize: "0.875rem", fontWeight: 500 }}>{user.name}</span>
                                    </div>
                                </td>
                                <td style={{ padding: "1rem 1.25rem", fontSize: "0.875rem", color: "var(--muted-foreground)" }}>{user.email}</td>
                                <td style={{ padding: "1rem 1.25rem" }}>
                                    <span style={{ fontSize: "0.7rem", padding: "0.2rem 0.6rem", borderRadius: "999px", fontWeight: 600, background: user.role === "ADMIN" ? "rgba(201,168,76,0.15)" : "rgba(107,107,107,0.15)", color: user.role === "ADMIN" ? "var(--accent)" : "var(--muted-foreground)" }}>
                                        {user.role}
                                    </span>
                                </td>
                                <td style={{ padding: "1rem 1.25rem", fontSize: "0.875rem", color: "var(--muted-foreground)" }}>
                                    {user._count.orders}
                                </td>
                                <td style={{ padding: "1rem 1.25rem", fontSize: "0.8rem", color: "var(--muted-foreground)" }}>
                                    {formatDate(user.createdAt)}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
