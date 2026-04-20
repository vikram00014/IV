"use client";

import { createOrder } from "@/actions/order";
import { formatPrice } from "@/lib/utils";
import { getCart } from "@/actions/cart";
import { useEffect, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { MapPin, Phone, Building } from "lucide-react";

type Cart = Awaited<ReturnType<typeof getCart>>;

export default function CheckoutPage() {
    const [cart, setCart] = useState<Cart>(null);
    const [isPending, startTransition] = useTransition();
    const [error, setError] = useState("");
    const router = useRouter();

    useEffect(() => {
        getCart().then(setCart);
    }, []);

    const total = cart?.items.reduce(
        (sum, item) => sum + ((item.product as { salePrice: number | null; price: number }).salePrice || (item.product as { price: number }).price) * item.quantity,
        0
    ) || 0;

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const form = e.currentTarget;
        const data = {
            address: (form.elements.namedItem("address") as HTMLInputElement).value,
            city: (form.elements.namedItem("city") as HTMLInputElement).value,
            postalCode: (form.elements.namedItem("postalCode") as HTMLInputElement).value,
            phone: (form.elements.namedItem("phone") as HTMLInputElement).value,
        };

        startTransition(async () => {
            try {
                const order = await createOrder(data);
                router.push(`/orders?success=${order.id}`);
            } catch (err) {
                setError(err instanceof Error ? err.message : "Something went wrong");
            }
        });
    };

    if (!cart || cart.items.length === 0) {
        router.push("/cart");
        return null;
    }

    return (
        <div className="container-site section">
            <h1 className="font-display" style={{ fontSize: "clamp(2rem, 5vw, 3rem)", fontWeight: 400, marginBottom: "3rem" }}>
                Checkout
            </h1>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 380px", gap: "3rem", alignItems: "start" }}>
                {/* Form */}
                <form onSubmit={handleSubmit}>
                    <div
                        style={{
                            background: "var(--card)",
                            border: "1px solid var(--border)",
                            borderRadius: "var(--radius)",
                            padding: "2rem",
                            marginBottom: "1.5rem",
                        }}
                    >
                        <h2 style={{ fontSize: "0.75rem", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "1.5rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                            <MapPin size={14} style={{ color: "var(--accent)" }} /> Shipping Details
                        </h2>

                        <div style={{ display: "grid", gap: "1rem" }}>
                            <div>
                                <label style={{ display: "block", fontSize: "0.75rem", color: "var(--muted-foreground)", marginBottom: "0.4rem", letterSpacing: "0.06em" }}>
                                    Street Address *
                                </label>
                                <input name="address" required className="input" placeholder="123 Fashion Street, Area" />
                            </div>

                            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                                <div>
                                    <label style={{ display: "block", fontSize: "0.75rem", color: "var(--muted-foreground)", marginBottom: "0.4rem", letterSpacing: "0.06em" }}>
                                        City *
                                    </label>
                                    <input name="city" required className="input" placeholder="Mumbai" />
                                </div>
                                <div>
                                    <label style={{ display: "block", fontSize: "0.75rem", color: "var(--muted-foreground)", marginBottom: "0.4rem", letterSpacing: "0.06em" }}>
                                        PIN Code *
                                    </label>
                                    <input name="postalCode" required className="input" placeholder="400001" />
                                </div>
                            </div>

                            <div>
                                <label style={{ display: "block", fontSize: "0.75rem", color: "var(--muted-foreground)", marginBottom: "0.4rem", letterSpacing: "0.06em" }}>
                                    <Phone size={12} style={{ display: "inline", marginRight: "0.3rem" }} />Phone *
                                </label>
                                <input name="phone" required className="input" placeholder="+91 98765 43210" />
                            </div>
                        </div>
                    </div>

                    {/* Payment */}
                    <div
                        style={{
                            background: "var(--card)",
                            border: "1px solid var(--border)",
                            borderRadius: "var(--radius)",
                            padding: "2rem",
                        }}
                    >
                        <h2 style={{ fontSize: "0.75rem", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "1rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                            <Building size={14} style={{ color: "var(--accent)" }} /> Payment
                        </h2>
                        <div
                            style={{
                                border: "1px solid var(--accent)",
                                borderRadius: "var(--radius)",
                                padding: "1rem",
                                display: "flex",
                                alignItems: "center",
                                gap: "0.75rem",
                                background: "rgba(201,168,76,0.05)",
                            }}
                        >
                            <div style={{ width: "16px", height: "16px", borderRadius: "50%", border: "2px solid var(--accent)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                                <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: "var(--accent)" }} />
                            </div>
                            <div>
                                <p style={{ fontSize: "0.9rem", fontWeight: 500 }}>Cash on Delivery</p>
                                <p style={{ fontSize: "0.8rem", color: "var(--muted-foreground)" }}>Pay when your order arrives</p>
                            </div>
                        </div>
                    </div>

                    {error && (
                        <div style={{ marginTop: "1rem", padding: "1rem", background: "rgba(239,68,68,0.1)", border: "1px solid var(--destructive)", borderRadius: "var(--radius)", color: "var(--destructive)", fontSize: "0.85rem" }}>
                            {error}
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={isPending}
                        className="btn-gold"
                        style={{ marginTop: "1.5rem", width: "100%", padding: "1rem", fontSize: "0.9rem" }}
                    >
                        {isPending ? "Placing Order..." : `Place Order • ${formatPrice(total < 2999 ? total + 199 : total)}`}
                    </button>
                </form>

                {/* Order Summary */}
                <div
                    style={{
                        background: "var(--card)",
                        border: "1px solid var(--border)",
                        borderRadius: "var(--radius)",
                        padding: "2rem",
                        position: "sticky",
                        top: "90px",
                    }}
                >
                    <h2 style={{ fontSize: "0.75rem", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "1.5rem", color: "var(--muted-foreground)" }}>
                        Your Order
                    </h2>
                    <div style={{ display: "flex", flexDirection: "column", gap: "1rem", marginBottom: "1.5rem" }}>
                        {cart.items.map((item) => {
                            const p = item.product as { name: string; price: number; salePrice: number | null; images: string[] };
                            return (
                                <div key={item.id} style={{ display: "flex", gap: "0.75rem", alignItems: "center" }}>
                                    <div style={{ width: "50px", height: "65px", background: "var(--card-elevated)", borderRadius: "4px", overflow: "hidden", flexShrink: 0 }}>
                                        {p.images[0] && <img src={p.images[0]} alt={p.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />}
                                    </div>
                                    <div style={{ flex: 1, minWidth: 0 }}>
                                        <p style={{ fontSize: "0.85rem", fontWeight: 500, marginBottom: "0.2rem", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{p.name}</p>
                                        <p style={{ fontSize: "0.75rem", color: "var(--muted-foreground)" }}>Qty: {item.quantity}</p>
                                    </div>
                                    <span style={{ fontSize: "0.9rem", fontWeight: 600, color: "var(--accent)" }}>
                                        {formatPrice((p.salePrice || p.price) * item.quantity)}
                                    </span>
                                </div>
                            );
                        })}
                    </div>
                    <div style={{ borderTop: "1px solid var(--border)", paddingTop: "1rem", fontSize: "0.85rem" }}>
                        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.5rem" }}>
                            <span style={{ color: "var(--muted-foreground)" }}>Subtotal</span>
                            <span>{formatPrice(total)}</span>
                        </div>
                        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "1rem" }}>
                            <span style={{ color: "var(--muted-foreground)" }}>Shipping</span>
                            <span>{total >= 2999 ? "Free" : formatPrice(199)}</span>
                        </div>
                        <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 700, fontSize: "1.05rem" }}>
                            <span>Total</span>
                            <span style={{ color: "var(--accent)" }}>{formatPrice(total < 2999 ? total + 199 : total)}</span>
                        </div>
                    </div>
                </div>
            </div>

            <style>{`
        @media (max-width: 900px) {
          .container-site > div[style*="grid-template-columns: 1fr 380px"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
        </div>
    );
}
