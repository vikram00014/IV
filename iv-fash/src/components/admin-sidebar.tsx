"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import {
    LayoutDashboard,
    Package,
    Tag,
    ShoppingBag,
    Users,
    LogOut,
    ChevronRight,
} from "lucide-react";

const navItems = [
    { href: "/admin", icon: LayoutDashboard, label: "Dashboard" },
    { href: "/admin/products", icon: Package, label: "Products" },
    { href: "/admin/categories", icon: Tag, label: "Categories" },
    { href: "/admin/orders", icon: ShoppingBag, label: "Orders" },
    { href: "/admin/users", icon: Users, label: "Users" },
];

export default function AdminSidebar() {
    const pathname = usePathname();

    return (
        <aside
            style={{
                width: "240px",
                minHeight: "100vh",
                background: "var(--card)",
                borderRight: "1px solid var(--border)",
                display: "flex",
                flexDirection: "column",
                position: "fixed",
                left: 0,
                top: 0,
                bottom: 0,
                zIndex: 50,
            }}
        >
            {/* Logo */}
            <div style={{ padding: "1.75rem 1.5rem", borderBottom: "1px solid var(--border)" }}>
                <Link href="/" style={{ textDecoration: "none" }}>
                    <h1 className="font-display text-gold-gradient" style={{ fontSize: "1.5rem", fontWeight: 600, letterSpacing: "0.08em" }}>
                        IV FASH
                    </h1>
                </Link>
                <p style={{ fontSize: "0.7rem", color: "var(--muted)", marginTop: "0.25rem", letterSpacing: "0.1em", textTransform: "uppercase" }}>
                    Admin Panel
                </p>
            </div>

            {/* Nav */}
            <nav style={{ flex: 1, padding: "1rem 0.75rem" }}>
                {navItems.map(({ href, icon: Icon, label }) => {
                    const isActive = pathname === href || (href !== "/admin" && pathname.startsWith(href));
                    return (
                        <Link
                            key={href}
                            href={href}
                            style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "0.75rem",
                                padding: "0.65rem 0.75rem",
                                borderRadius: "var(--radius)",
                                textDecoration: "none",
                                marginBottom: "0.25rem",
                                color: isActive ? "var(--accent)" : "var(--muted-foreground)",
                                background: isActive ? "rgba(201,168,76,0.1)" : "transparent",
                                fontSize: "0.875rem",
                                fontWeight: isActive ? 500 : 400,
                                transition: "all 0.15s",
                                justifyContent: "space-between",
                            }}
                        >
                            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                                <Icon size={16} />
                                {label}
                            </div>
                            {isActive && <ChevronRight size={13} />}
                        </Link>
                    );
                })}
            </nav>

            {/* Bottom */}
            <div style={{ padding: "1rem 0.75rem", borderTop: "1px solid var(--border)" }}>
                <Link
                    href="/"
                    style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "0.75rem",
                        padding: "0.65rem 0.75rem",
                        borderRadius: "var(--radius)",
                        textDecoration: "none",
                        color: "var(--muted-foreground)",
                        fontSize: "0.875rem",
                        marginBottom: "0.25rem",
                    }}
                >
                    <Package size={16} />
                    View Store
                </Link>
                <button
                    onClick={() => signOut({ callbackUrl: "/login" })}
                    style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "0.75rem",
                        padding: "0.65rem 0.75rem",
                        borderRadius: "var(--radius)",
                        width: "100%",
                        background: "none",
                        border: "none",
                        color: "var(--muted-foreground)",
                        fontSize: "0.875rem",
                        cursor: "pointer",
                        textAlign: "left",
                    }}
                >
                    <LogOut size={16} />
                    Sign Out
                </button>
            </div>
        </aside>
    );
}
