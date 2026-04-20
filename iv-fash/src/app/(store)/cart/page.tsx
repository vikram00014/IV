"use client";

import { getCart, updateCartItem, removeFromCart } from "@/actions/cart";
import { formatPrice } from "@/lib/utils";
import Link from "next/link";
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import { useEffect, useState, useTransition } from "react";

type CartItem = {
    id: string;
    quantity: number;
    size: string | null;
    color: string | null;
    product: {
        id: string;
        name: string;
        price: number;
        salePrice: number | null;
        images: string[];
        category: { name: string };
    };
};

export default function CartPage() {
    const [items, setItems] = useState<CartItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [isPending, startTransition] = useTransition();

    useEffect(() => {
        getCart().then((cart) => {
            setItems((cart?.items as CartItem[]) || []);
            setLoading(false);
        });
    }, []);

    const total = items.reduce(
        (sum, item) => sum + (item.product.salePrice || item.product.price) * item.quantity,
        0
    );

    const handleUpdate = (itemId: string, quantity: number) => {
        startTransition(async () => {
            await updateCartItem(itemId, quantity);
            if (quantity <= 0) {
                setItems((prev) => prev.filter((i) => i.id !== itemId));
            } else {
                setItems((prev) => prev.map((i) => (i.id === itemId ? { ...i, quantity } : i)));
            }
        });
    };

    const handleRemove = (itemId: string) => {
        startTransition(async () => {
            await removeFromCart(itemId);
            setItems((prev) => prev.filter((i) => i.id !== itemId));
        });
    };

    if (loading) return (
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "60vh" }}>
            <div style={{ width: "32px", height: "32px", border: "2px solid var(--accent)", borderTopColor: "transparent", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />
        </div>
    );

    return (
        <div className="container-site" style={{ paddingTop: "2rem", paddingBottom: "4rem", maxWidth: "960px" }}>
            <h1 className="font-display" style={{ fontSize: "2rem", fontWeight: 400, marginBottom: "0.25rem" }}>Cart</h1>
            <p style={{ color: "var(--muted-foreground)", fontSize: "0.85rem", marginBottom: "2rem" }}>
                {items.length} {items.length === 1 ? "item" : "items"}
            </p>

            {items.length === 0 ? (
                <div style={{ textAlign: "center", padding: "5rem 0" }}>
                    <ShoppingBag size={40} style={{ color: "var(--muted)", margin: "0 auto 1rem", display: "block" }} />
                    <p style={{ color: "var(--muted-foreground)", marginBottom: "1.5rem" }}>Your cart is empty</p>
                    <Link href="/products" className="btn-gold">Start Shopping</Link>
                </div>
            ) : (
                <div style={{ display: "grid", gridTemplateColumns: "1fr 280px", gap: "2rem", alignItems: "start" }}>
                    {/* Items list */}
                    <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                        {items.map((item) => (
                            <div key={item.id} style={{
                                display: "grid",
                                gridTemplateColumns: "72px 1fr auto",
                                gap: "1rem",
                                padding: "1rem",
                                background: "var(--card)",
                                border: "1px solid var(--border)",
                                borderRadius: "var(--radius)",
                                alignItems: "center",
                            }}>
                                {/* Thumbnail */}
                                <div style={{ width: "72px", height: "90px", background: "var(--card-elevated)", borderRadius: "4px", overflow: "hidden", flexShrink: 0 }}>
                                    {item.product.images[0] ? (
                                        <img src={item.product.images[0]} alt={item.product.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                                    ) : (
                                        <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--muted)", fontSize: "0.6rem" }}>IV</div>
                                    )}
                                </div>

                                {/* Info */}
                                <div style={{ minWidth: 0 }}>
                                    <p style={{ color: "var(--muted-foreground)", fontSize: "0.65rem", letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: "0.2rem" }}>
                                        {item.product.category?.name}
                                    </p>
                                    <p style={{ fontSize: "0.9rem", fontWeight: 500, marginBottom: "0.25rem", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                                        {item.product.name}
                                    </p>
                                    <div style={{ display: "flex", gap: "0.5rem", fontSize: "0.75rem", color: "var(--muted-foreground)", marginBottom: "0.5rem" }}>
                                        {item.size && <span>Size: {item.size}</span>}
                                        {item.color && <span>Color: {item.color}</span>}
                                    </div>
                                    <span style={{ color: "var(--accent)", fontWeight: 600, fontSize: "0.9rem" }}>
                                        {formatPrice(item.product.salePrice || item.product.price)}
                                    </span>
                                </div>

                                {/* Controls */}
                                <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "0.75rem" }}>
                                    <button onClick={() => handleRemove(item.id)} style={{ background: "none", border: "none", color: "var(--muted)", cursor: "pointer", padding: "0.2rem", lineHeight: 0 }}>
                                        <Trash2 size={14} />
                                    </button>
                                    <div style={{ display: "flex", alignItems: "center", border: "1px solid var(--border)", borderRadius: "var(--radius)" }}>
                                        <button onClick={() => handleUpdate(item.id, item.quantity - 1)} disabled={isPending} style={{ background: "none", border: "none", color: "var(--foreground)", cursor: "pointer", padding: "0.3rem 0.5rem", lineHeight: 0 }}>
                                            <Minus size={12} />
                                        </button>
                                        <span style={{ fontSize: "0.85rem", minWidth: "20px", textAlign: "center", padding: "0 0.15rem" }}>{item.quantity}</span>
                                        <button onClick={() => handleUpdate(item.id, item.quantity + 1)} disabled={isPending} style={{ background: "none", border: "none", color: "var(--foreground)", cursor: "pointer", padding: "0.3rem 0.5rem", lineHeight: 0 }}>
                                            <Plus size={12} />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Summary */}
                    <div style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: "var(--radius)", padding: "1.5rem", position: "sticky", top: "90px" }}>
                        <h2 style={{ fontSize: "0.7rem", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "1.25rem", color: "var(--muted-foreground)" }}>Order Summary</h2>

                        <div style={{ fontSize: "0.85rem", display: "flex", flexDirection: "column", gap: "0.5rem", marginBottom: "1rem" }}>
                            <div style={{ display: "flex", justifyContent: "space-between" }}>
                                <span style={{ color: "var(--muted-foreground)" }}>Subtotal</span>
                                <span>{formatPrice(total)}</span>
                            </div>
                            <div style={{ display: "flex", justifyContent: "space-between" }}>
                                <span style={{ color: "var(--muted-foreground)" }}>Shipping</span>
                                <span style={{ color: total >= 2999 ? "var(--success)" : "var(--foreground)" }}>
                                    {total >= 2999 ? "Free" : formatPrice(199)}
                                </span>
                            </div>
                        </div>

                        <div style={{ borderTop: "1px solid var(--border)", paddingTop: "1rem", marginBottom: "1.25rem", display: "flex", justifyContent: "space-between", fontWeight: 700 }}>
                            <span>Total</span>
                            <span style={{ color: "var(--accent)" }}>{formatPrice(total < 2999 ? total + 199 : total)}</span>
                        </div>

                        <Link href="/checkout" className="btn-gold" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem", textDecoration: "none", width: "100%", fontSize: "0.8rem" }}>
                            Checkout <ArrowRight size={14} />
                        </Link>
                        <Link href="/products" style={{ display: "block", textAlign: "center", marginTop: "0.75rem", color: "var(--muted-foreground)", fontSize: "0.8rem", textDecoration: "none" }}>
                            Continue Shopping
                        </Link>
                    </div>
                </div>
            )}

            <style>{`
                @keyframes spin { to { transform: rotate(360deg); } }
                @media (max-width: 700px) {
                    .container-site > div[style*="grid-template-columns: 1fr 280px"] {
                        grid-template-columns: 1fr !important;
                    }
                }
            `}</style>
        </div>
    );
}
