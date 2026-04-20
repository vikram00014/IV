"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { useState, useEffect } from "react";
import { ShoppingBag, Menu, X, User, LogOut, Settings, Package } from "lucide-react";

export default function Navbar() {
    const { data: session } = useSession();
    const [menuOpen, setMenuOpen] = useState(false);
    const [userMenuOpen, setUserMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { href: "/", label: "Home" },
        { href: "/products", label: "Shop" },
        { href: "/products?category=new-arrivals", label: "New Arrivals" },
        { href: "/products?category=sale", label: "Sale" },
    ];

    return (
        <header
            style={{
                position: "fixed",
                top: 0,
                left: 0,
                right: 0,
                zIndex: 100,
                transition: "all 0.3s ease",
                background: scrolled ? "rgba(10,10,10,0.95)" : "transparent",
                backdropFilter: scrolled ? "blur(12px)" : "none",
                borderBottom: scrolled ? "1px solid rgba(42,42,42,0.8)" : "none",
            }}
        >
            <div className="container-site">
                <nav style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: "72px" }}>
                    {/* Logo */}
                    <Link href="/" style={{ textDecoration: "none" }}>
                        <span className="font-display text-gold-gradient" style={{ fontSize: "1.8rem", fontWeight: 600, letterSpacing: "0.08em" }}>
                            IV FASH
                        </span>
                    </Link>

                    {/* Desktop Nav */}
                    <ul style={{ display: "flex", gap: "2.5rem", listStyle: "none", alignItems: "center" }} className="desktop-nav">
                        {navLinks.map((link) => (
                            <li key={link.href}>
                                <Link
                                    href={link.href}
                                    style={{
                                        textDecoration: "none",
                                        color: "var(--muted-foreground)",
                                        fontSize: "0.8rem",
                                        letterSpacing: "0.08em",
                                        textTransform: "uppercase",
                                        fontWeight: 500,
                                        transition: "color 0.2s",
                                    }}
                                    onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent)")}
                                    onMouseLeave={(e) => (e.currentTarget.style.color = "var(--muted-foreground)")}
                                >
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                    </ul>

                    {/* Right Icons */}
                    <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                        {/* Cart */}
                        <Link
                            href="/cart"
                            style={{
                                display: "flex",
                                alignItems: "center",
                                color: "var(--foreground)",
                                textDecoration: "none",
                                position: "relative",
                                padding: "0.5rem",
                            }}
                        >
                            <ShoppingBag size={20} strokeWidth={1.5} />
                        </Link>

                        {/* User */}
                        {session ? (
                            <div style={{ position: "relative" }}>
                                <button
                                    onClick={() => setUserMenuOpen(!userMenuOpen)}
                                    style={{
                                        display: "flex",
                                        alignItems: "center",
                                        gap: "0.5rem",
                                        background: "none",
                                        border: "1px solid var(--border)",
                                        color: "var(--foreground)",
                                        padding: "0.4rem 0.8rem",
                                        cursor: "pointer",
                                        borderRadius: "var(--radius)",
                                        fontSize: "0.8rem",
                                        transition: "border-color 0.2s",
                                    }}
                                    onMouseEnter={(e) => (e.currentTarget.style.borderColor = "var(--accent)")}
                                    onMouseLeave={(e) => (e.currentTarget.style.borderColor = "var(--border)")}
                                >
                                    <User size={15} />
                                    <span>{session.user?.name?.split(" ")[0]}</span>
                                </button>

                                {userMenuOpen && (
                                    <div
                                        className="glass"
                                        style={{
                                            position: "absolute",
                                            right: 0,
                                            top: "calc(100% + 8px)",
                                            minWidth: "180px",
                                            borderRadius: "var(--radius)",
                                            overflow: "hidden",
                                            zIndex: 200,
                                        }}
                                    >
                                        {session.user?.role === "ADMIN" && (
                                            <Link
                                                href="/admin"
                                                onClick={() => setUserMenuOpen(false)}
                                                style={{
                                                    display: "flex",
                                                    alignItems: "center",
                                                    gap: "0.75rem",
                                                    padding: "0.75rem 1rem",
                                                    color: "var(--accent)",
                                                    textDecoration: "none",
                                                    fontSize: "0.85rem",
                                                    borderBottom: "1px solid var(--border)",
                                                }}
                                            >
                                                <Settings size={14} />
                                                Admin Panel
                                            </Link>
                                        )}
                                        <Link
                                            href="/orders"
                                            onClick={() => setUserMenuOpen(false)}
                                            style={{
                                                display: "flex",
                                                alignItems: "center",
                                                gap: "0.75rem",
                                                padding: "0.75rem 1rem",
                                                color: "var(--foreground)",
                                                textDecoration: "none",
                                                fontSize: "0.85rem",
                                                borderBottom: "1px solid var(--border)",
                                            }}
                                        >
                                            <Package size={14} />
                                            My Orders
                                        </Link>
                                        <button
                                            onClick={() => { signOut(); setUserMenuOpen(false); }}
                                            style={{
                                                display: "flex",
                                                alignItems: "center",
                                                gap: "0.75rem",
                                                padding: "0.75rem 1rem",
                                                width: "100%",
                                                background: "none",
                                                border: "none",
                                                color: "var(--muted-foreground)",
                                                cursor: "pointer",
                                                fontSize: "0.85rem",
                                                textAlign: "left",
                                            }}
                                        >
                                            <LogOut size={14} />
                                            Sign Out
                                        </button>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <div style={{ display: "flex", gap: "0.5rem" }}>
                                <Link href="/login" className="btn-outline" style={{ padding: "0.4rem 1rem", fontSize: "0.75rem" }}>
                                    Login
                                </Link>
                                <Link href="/register" className="btn-gold" style={{ padding: "0.4rem 1rem", fontSize: "0.75rem" }}>
                                    Sign Up
                                </Link>
                            </div>
                        )}

                        {/* Mobile menu button */}
                        <button
                            onClick={() => setMenuOpen(!menuOpen)}
                            style={{
                                display: "none",
                                background: "none",
                                border: "none",
                                color: "var(--foreground)",
                                cursor: "pointer",
                                padding: "0.5rem",
                            }}
                            className="mobile-menu-btn"
                        >
                            {menuOpen ? <X size={22} /> : <Menu size={22} />}
                        </button>
                    </div>
                </nav>

                {/* Mobile Menu */}
                {menuOpen && (
                    <div
                        className="glass"
                        style={{
                            padding: "1.5rem",
                            borderTop: "1px solid var(--border)",
                        }}
                    >
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                onClick={() => setMenuOpen(false)}
                                style={{
                                    display: "block",
                                    padding: "0.75rem 0",
                                    color: "var(--foreground)",
                                    textDecoration: "none",
                                    fontSize: "0.9rem",
                                    letterSpacing: "0.05em",
                                    borderBottom: "1px solid var(--border)",
                                }}
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>
                )}
            </div>

            <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
      `}</style>
        </header>
    );
}
