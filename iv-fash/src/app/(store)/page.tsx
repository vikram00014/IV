"use client";

import { getProducts } from "@/actions/product";
import { getCategories } from "@/actions/category";
import { formatPrice } from "@/lib/utils";
import Link from "next/link";
import { ArrowRight, Sparkles, Shield, Truck } from "lucide-react";
import { useEffect, useState } from "react";

export default function HomePage() {
    const [featured, setFeatured] = useState<any[]>([]);
    const [categories, setCategories] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        Promise.all([
            getProducts({ featured: true, limit: 8 }),
            getCategories(),
        ]).then(([{ products }, cats]) => {
            setFeatured(products || []);
            setCategories(cats || []);
            setLoading(false);
        });
    }, []);

    if (loading) {
        return <div className="min-h-screen flex items-center justify-center bg-background"><div className="w-8 h-8 rounded-full border-2 border-accent border-t-transparent animate-spin" /></div>;
    }

    return (
        <>
            {/* HERO */}
            <section
                style={{
                    minHeight: "80vh",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    position: "relative",
                    overflow: "hidden",
                    background: "linear-gradient(135deg, #0a0a0a 0%, #111111 50%, #0d0d0d 100%)",
                }}
            >
                {/* Decorative gold circle */}
                <div
                    style={{
                        position: "absolute",
                        top: "50%",
                        left: "50%",
                        transform: "translate(-50%, -50%)",
                        width: "600px",
                        height: "600px",
                        borderRadius: "50%",
                        border: "1px solid rgba(201,168,76,0.08)",
                        pointerEvents: "none",
                    }}
                />
                <div
                    style={{
                        position: "absolute",
                        top: "50%",
                        left: "50%",
                        transform: "translate(-50%, -50%)",
                        width: "900px",
                        height: "900px",
                        borderRadius: "50%",
                        border: "1px solid rgba(201,168,76,0.04)",
                        pointerEvents: "none",
                    }}
                />

                {/* Hero content */}
                <div className="container-site animate-fadeIn" style={{ textAlign: "center", zIndex: 1 }}>
                    <p
                        style={{
                            fontSize: "0.7rem",
                            letterSpacing: "0.3em",
                            textTransform: "uppercase",
                            color: "var(--accent)",
                            marginBottom: "1.5rem",
                            fontWeight: 500,
                        }}
                    >
                        New Collection 2026
                    </p>
                    <h1
                        className="font-display"
                        style={{
                            fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
                            fontWeight: 300,
                            lineHeight: 1.1,
                            letterSpacing: "-0.02em",
                            marginBottom: "1.5rem",
                            color: "var(--foreground)",
                        }}
                    >
                        Wear the
                        <br />
                        <em className="text-gold-gradient" style={{ fontStyle: "italic" }}>Extraordinary</em>
                    </h1>
                    <p
                        style={{
                            color: "var(--muted-foreground)",
                            fontSize: "0.95rem",
                            maxWidth: "460px",
                            margin: "0 auto 2rem",
                            lineHeight: 1.8,
                        }}
                    >
                        Curated fashion for the modern wardrobe. Each piece crafted with intention and timeless elegance.
                    </p>
                    <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
                        <Link href="/products" className="btn-gold" style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem" }}>
                            Shop Collection <ArrowRight size={15} />
                        </Link>
                        <Link href="/products?featured=true" className="btn-outline">
                            Explore Looks
                        </Link>
                    </div>
                </div>

                {/* Bottom fade */}
                <div
                    style={{
                        position: "absolute",
                        bottom: 0,
                        left: 0,
                        right: 0,
                        height: "200px",
                        background: "linear-gradient(transparent, var(--background))",
                        pointerEvents: "none",
                    }}
                />
            </section>

            {/* TRUST BADGES */}
            <section style={{ borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
                <div className="container-site">
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "0" }}>
                        {[
                            { icon: Truck, title: "Free Shipping", subtitle: "On orders above ₹2,999" },
                            { icon: Shield, title: "Authentic Quality", subtitle: "Every piece verified" },
                            { icon: Sparkles, title: "Easy Returns", subtitle: "30-day hassle-free returns" },
                        ].map(({ icon: Icon, title, subtitle }, i) => (
                            <div
                                key={i}
                                style={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "0.75rem",
                                    padding: "1rem 1.5rem",
                                    borderRight: i < 2 ? "1px solid var(--border)" : "none",
                                }}
                            >
                                <Icon size={22} style={{ color: "var(--accent)", flexShrink: 0 }} />
                                <div>
                                    <p style={{ fontWeight: 600, fontSize: "0.8rem", marginBottom: "0.1rem" }}>{title}</p>
                                    <p style={{ color: "var(--muted-foreground)", fontSize: "0.75rem" }}>{subtitle}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CATEGORIES */}
            {categories.length > 0 && (
                <section className="section">
                    <div className="container-site">
                        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
                            <p style={{ fontSize: "0.7rem", letterSpacing: "0.25em", color: "var(--accent)", textTransform: "uppercase", marginBottom: "0.5rem" }}>Browse</p>
                            <h2 className="font-display" style={{ fontSize: "clamp(1.6rem, 3vw, 2.2rem)", fontWeight: 400 }}>Shop by Category</h2>
                        </div>
                        <div
                            style={{
                                display: "grid",
                                gridTemplateColumns: `repeat(${Math.min(categories.length, 4)}, 1fr)`,
                                gap: "1.5rem",
                            }}
                        >
                            {categories.map((cat) => (
                                <Link
                                    key={cat.id}
                                    href={`/products?category=${cat.slug}`}
                                    style={{ textDecoration: "none" }}
                                    className="card-hover"
                                >
                                    <div
                                        style={{
                                            background: "var(--card)",
                                            border: "1px solid var(--border)",
                                            borderRadius: "var(--radius)",
                                            overflow: "hidden",
                                            aspectRatio: "4/5",
                                            display: "flex",
                                            flexDirection: "column",
                                            justifyContent: "flex-end",
                                            position: "relative",
                                        }}
                                    >
                                        {cat.image ? (
                                            <img
                                                src={cat.image}
                                                alt={cat.name}
                                                style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
                                            />
                                        ) : (
                                            <div
                                                style={{
                                                    position: "absolute",
                                                    inset: 0,
                                                    background: `linear-gradient(135deg, hsl(${40 + (cat.name.charCodeAt(0) % 20)}deg 30% 15%), hsl(${cat.name.charCodeAt(0) % 30}deg 20% 8%))`,
                                                }}
                                            />
                                        )}
                                        <div
                                            style={{
                                                position: "relative",
                                                padding: "1.5rem",
                                                background: "linear-gradient(transparent, rgba(0,0,0,0.85))",
                                            }}
                                        >
                                            <h3 className="font-display" style={{ fontSize: "1.4rem", fontWeight: 400, color: "#fff" }}>
                                                {cat.name}
                                            </h3>
                                            <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.8rem", marginTop: "0.25rem" }}>
                                                {(cat as { _count?: { products: number } })._count?.products || 0} Items
                                            </p>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* FEATURED PRODUCTS */}
            {featured.length > 0 && (
                <section className="section" style={{ paddingTop: 0 }}>
                    <div className="container-site">
                        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "2rem" }}>
                            <div>
                                <p style={{ fontSize: "0.7rem", letterSpacing: "0.25em", color: "var(--accent)", textTransform: "uppercase", marginBottom: "0.5rem" }}>Handpicked</p>
                                <h2 className="font-display" style={{ fontSize: "clamp(1.6rem, 3vw, 2.2rem)", fontWeight: 400 }}>Featured Pieces</h2>
                            </div>
                            <Link href="/products" className="btn-outline" style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem" }}>
                                View All <ArrowRight size={14} />
                            </Link>
                        </div>

                        <div
                            style={{
                                display: "grid",
                                gridTemplateColumns: "repeat(4, 1fr)",
                                gap: "1rem",
                            }}
                        >
                            {featured.map((product) => (
                                <Link
                                    key={product.id}
                                    href={`/products/${product.slug}`}
                                    style={{ textDecoration: "none" }}
                                    className="card-hover"
                                >
                                    <article style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: "var(--radius)", overflow: "hidden" }}>
                                        {/* Image */}
                                        <div style={{ aspectRatio: "3/4", background: "var(--card-elevated)", position: "relative", overflow: "hidden" }}>
                                            {product.images[0] ? (
                                                <img
                                                    src={product.images[0]}
                                                    alt={product.name}
                                                    style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.4s ease" }}
                                                />
                                            ) : (
                                                <div
                                                    style={{
                                                        width: "100%",
                                                        height: "100%",
                                                        display: "flex",
                                                        alignItems: "center",
                                                        justifyContent: "center",
                                                        color: "var(--muted)",
                                                        fontSize: "0.8rem",
                                                    }}
                                                >
                                                    IV FASH
                                                </div>
                                            )}
                                            {product.salePrice && (
                                                <span
                                                    style={{
                                                        position: "absolute",
                                                        top: "0.75rem",
                                                        left: "0.75rem",
                                                        background: "var(--accent)",
                                                        color: "#000",
                                                        fontSize: "0.7rem",
                                                        fontWeight: 700,
                                                        padding: "0.2rem 0.5rem",
                                                        letterSpacing: "0.05em",
                                                    }}
                                                >
                                                    SALE
                                                </span>
                                            )}
                                        </div>

                                        {/* Info */}
                                        <div style={{ padding: "1rem" }}>
                                            <p style={{ color: "var(--muted-foreground)", fontSize: "0.7rem", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "0.3rem" }}>
                                                {product.category.name}
                                            </p>
                                            <h3 style={{ fontSize: "0.95rem", fontWeight: 500, marginBottom: "0.5rem", lineHeight: 1.3 }}>
                                                {product.name}
                                            </h3>
                                            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                                                <span style={{ color: "var(--accent)", fontWeight: 600, fontSize: "0.95rem" }}>
                                                    {formatPrice(product.salePrice || product.price)}
                                                </span>
                                                {product.salePrice && (
                                                    <span style={{ color: "var(--muted)", textDecoration: "line-through", fontSize: "0.85rem" }}>
                                                        {formatPrice(product.price)}
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                    </article>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section >
            )
            }

            {/* EMPTY STATE */}
            {
                featured.length === 0 && (
                    <section className="section" style={{ textAlign: "center" }}>
                        <div className="container-site">
                            <div
                                style={{
                                    border: "1px solid var(--border)",
                                    borderRadius: "var(--radius)",
                                    padding: "5rem 2rem",
                                    maxWidth: "500px",
                                    margin: "0 auto",
                                }}
                            >
                                <h2 className="font-display" style={{ fontSize: "2rem", marginBottom: "1rem", color: "var(--muted-foreground)" }}>
                                    Coming Soon
                                </h2>
                                <p style={{ color: "var(--muted)", marginBottom: "2rem" }}>
                                    Our collection is being curated. Add products from the admin panel to showcase them here.
                                </p>
                                <Link href="/admin/products" className="btn-gold">
                                    Add First Product
                                </Link>
                            </div>
                        </div>
                    </section>
                )
            }

            {/* BANNER */}
            <section
                style={{
                    margin: "0",
                    padding: "5rem 0",
                    background: "linear-gradient(135deg, rgba(201,168,76,0.08) 0%, transparent 60%)",
                    borderTop: "1px solid var(--border)",
                    borderBottom: "1px solid var(--border)",
                    textAlign: "center",
                }}
            >
                <div className="container-site">
                    <p style={{ fontSize: "0.7rem", letterSpacing: "0.3em", color: "var(--accent)", textTransform: "uppercase", marginBottom: "1rem" }}>
                        Limited Time
                    </p>
                    <h2 className="font-display" style={{ fontSize: "clamp(2rem, 5vw, 4rem)", fontWeight: 300, marginBottom: "1rem" }}>
                        New Season. New You.
                    </h2>
                    <p style={{ color: "var(--muted-foreground)", marginBottom: "2.5rem", maxWidth: "400px", margin: "0 auto 2.5rem" }}>
                        Get 20% off your first order with code{" "}
                        <strong style={{ color: "var(--accent)" }}>IVFASH20</strong>
                    </p>
                    <Link href="/products" className="btn-gold">
                        Shop Now
                    </Link>
                </div>
            </section>

            <style>{`
        @media (max-width: 900px) {
          section [style*="grid-template-columns: repeat(4, 1fr)"] {
            grid-template-columns: repeat(2, 1fr) !important;
          }
          section [style*="grid-template-columns: repeat(3, 1fr)"] {
            grid-template-columns: 1fr !important;
          }
        }
        @media (max-width: 600px) {
          section [style*="grid-template-columns: repeat(2, 1fr)"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
        </>
    );
}
