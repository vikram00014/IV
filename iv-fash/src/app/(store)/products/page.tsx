import { getProducts } from "@/actions/product";
import { getCategories } from "@/actions/category";
import { formatPrice } from "@/lib/utils";
import Link from "next/link";
import { SlidersHorizontal } from "lucide-react";

export default async function ProductsPage({
    searchParams,
}: {
    searchParams: Promise<{ category?: string; search?: string; page?: string }>;
}) {
    const params = await searchParams;
    const page = parseInt(params.page || "1");

    const [{ products, total, pages }, categories] = await Promise.all([
        getProducts({
            category: params.category,
            search: params.search,
            page,
            limit: 12,
        }),
        getCategories(),
    ]);

    return (
        <div className="container-site section">
            {/* Header */}
            <div style={{ marginBottom: "3rem" }}>
                <p style={{ color: "var(--accent)", fontSize: "0.7rem", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "0.5rem" }}>
                    {params.category ? categories.find((c) => c.slug === params.category)?.name || "Collection" : "All"}
                </p>
                <h1 className="font-display" style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 400 }}>
                    {params.search ? `Results for "${params.search}"` : "The Collection"}
                </h1>
                <p style={{ color: "var(--muted-foreground)", marginTop: "0.5rem" }}>{total} pieces</p>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "240px 1fr", gap: "3rem" }}>
                {/* Sidebar Filters */}
                <aside>
                    <div
                        style={{
                            background: "var(--card)",
                            border: "1px solid var(--border)",
                            borderRadius: "var(--radius)",
                            padding: "1.5rem",
                            position: "sticky",
                            top: "90px",
                        }}
                    >
                        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1.5rem" }}>
                            <SlidersHorizontal size={15} style={{ color: "var(--accent)" }} />
                            <h3 style={{ fontSize: "0.75rem", letterSpacing: "0.12em", textTransform: "uppercase", fontFamily: "Inter" }}>
                                Filter
                            </h3>
                        </div>

                        {/* Category filter */}
                        <div style={{ marginBottom: "2rem" }}>
                            <p style={{ fontSize: "0.75rem", color: "var(--muted-foreground)", letterSpacing: "0.08em", marginBottom: "0.75rem", textTransform: "uppercase" }}>
                                Category
                            </p>
                            <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                                <Link
                                    href="/products"
                                    style={{
                                        padding: "0.4rem 0.75rem",
                                        borderRadius: "4px",
                                        fontSize: "0.875rem",
                                        textDecoration: "none",
                                        color: !params.category ? "var(--accent)" : "var(--muted-foreground)",
                                        background: !params.category ? "rgba(201,168,76,0.1)" : "transparent",
                                    }}
                                >
                                    All Pieces
                                </Link>
                                {categories.map((cat) => (
                                    <Link
                                        key={cat.id}
                                        href={`/products?category=${cat.slug}`}
                                        style={{
                                            padding: "0.4rem 0.75rem",
                                            borderRadius: "4px",
                                            fontSize: "0.875rem",
                                            textDecoration: "none",
                                            color: params.category === cat.slug ? "var(--accent)" : "var(--muted-foreground)",
                                            background: params.category === cat.slug ? "rgba(201,168,76,0.1)" : "transparent",
                                        }}
                                    >
                                        {cat.name} ({(cat as { _count?: { products: number } })._count?.products || 0})
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </div>
                </aside>

                {/* Products Grid */}
                <div>
                    {products.length === 0 ? (
                        <div style={{ textAlign: "center", padding: "5rem 0", color: "var(--muted-foreground)" }}>
                            <p style={{ fontSize: "1.1rem", marginBottom: "1rem" }}>No products found</p>
                            <Link href="/products" className="btn-outline">Clear Filters</Link>
                        </div>
                    ) : (
                        <>
                            <div
                                style={{
                                    display: "grid",
                                    gridTemplateColumns: "repeat(3, 1fr)",
                                    gap: "1.5rem",
                                    marginBottom: "3rem",
                                }}
                            >
                                {products.map((product) => (
                                    <Link
                                        key={product.id}
                                        href={`/products/${product.slug}`}
                                        style={{ textDecoration: "none" }}
                                        className="card-hover"
                                    >
                                        <article
                                            style={{
                                                background: "var(--card)",
                                                border: "1px solid var(--border)",
                                                borderRadius: "var(--radius)",
                                                overflow: "hidden",
                                            }}
                                        >
                                            <div style={{ aspectRatio: "3/4", background: "var(--card-elevated)", position: "relative" }}>
                                                {product.images[0] ? (
                                                    <img src={product.images[0]} alt={product.name} style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.4s ease" }} />
                                                ) : (
                                                    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--muted)", fontFamily: "Cormorant Garamond, serif", fontSize: "1.2rem" }}>
                                                        IV FASH
                                                    </div>
                                                )}
                                                {product.salePrice && (
                                                    <span style={{ position: "absolute", top: "0.75rem", left: "0.75rem", background: "var(--accent)", color: "#000", fontSize: "0.7rem", fontWeight: 700, padding: "0.2rem 0.5rem" }}>
                                                        SALE
                                                    </span>
                                                )}
                                                {product.stock === 0 && (
                                                    <span style={{ position: "absolute", top: "0.75rem", right: "0.75rem", background: "rgba(0,0,0,0.7)", color: "var(--muted-foreground)", fontSize: "0.7rem", padding: "0.2rem 0.5rem" }}>
                                                        SOLD OUT
                                                    </span>
                                                )}
                                            </div>
                                            <div style={{ padding: "1rem" }}>
                                                <p style={{ color: "var(--muted-foreground)", fontSize: "0.7rem", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "0.25rem" }}>
                                                    {product.category.name}
                                                </p>
                                                <h2 style={{ fontSize: "0.95rem", fontWeight: 500, marginBottom: "0.5rem", lineHeight: 1.3 }}>{product.name}</h2>
                                                <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
                                                    <span style={{ color: "var(--accent)", fontWeight: 600 }}>{formatPrice(product.salePrice || product.price)}</span>
                                                    {product.salePrice && (
                                                        <span style={{ color: "var(--muted)", textDecoration: "line-through", fontSize: "0.85rem" }}>{formatPrice(product.price)}</span>
                                                    )}
                                                </div>
                                            </div>
                                        </article>
                                    </Link>
                                ))}
                            </div>

                            {/* Pagination */}
                            {pages > 1 && (
                                <div style={{ display: "flex", justifyContent: "center", gap: "0.5rem" }}>
                                    {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (
                                        <Link
                                            key={p}
                                            href={`/products?${new URLSearchParams({ ...(params.category ? { category: params.category } : {}), page: p.toString() })}`}
                                            style={{
                                                width: "36px",
                                                height: "36px",
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "center",
                                                border: "1px solid",
                                                borderColor: p === page ? "var(--accent)" : "var(--border)",
                                                color: p === page ? "var(--accent)" : "var(--muted-foreground)",
                                                textDecoration: "none",
                                                fontSize: "0.85rem",
                                                borderRadius: "var(--radius)",
                                            }}
                                        >
                                            {p}
                                        </Link>
                                    ))}
                                </div>
                            )}
                        </>
                    )}
                </div>
            </div>

            <style>{`
        @media (max-width: 900px) {
          .container-site > div[style*="grid-template-columns: 240px 1fr"] {
            grid-template-columns: 1fr !important;
          }
          aside { display: none; }
        }
        @media (max-width: 600px) {
          div[style*="grid-template-columns: repeat(3, 1fr)"] {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
      `}</style>
        </div>
    );
}
