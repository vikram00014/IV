"use client";

import { addToCart } from "@/actions/cart";
import { formatPrice } from "@/lib/utils";
import { useState, useTransition } from "react";
import { ShoppingBag, Check } from "lucide-react";

interface Product {
    id: string;
    name: string;
    price: number;
    salePrice: number | null;
    description: string;
    images: string[];
    sizes: string[];
    colors: string[];
    stock: number;
    category: { name: string };
}

export default function ProductDetail({ product }: { product: Product }) {
    const [selectedSize, setSelectedSize] = useState<string>(product.sizes[0] || "");
    const [selectedColor, setSelectedColor] = useState<string>(product.colors[0] || "");
    const [selectedImage, setSelectedImage] = useState(0);
    const [isPending, startTransition] = useTransition();
    const [added, setAdded] = useState(false);

    const handleAddToCart = () => {
        startTransition(async () => {
            await addToCart(product.id, 1, selectedSize, selectedColor);
            setAdded(true);
            setTimeout(() => setAdded(false), 2000);
        });
    };

    return (
        <div className="container-site section">
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "5rem" }}>
                {/* Images */}
                <div>
                    <div
                        style={{
                            aspectRatio: "3/4",
                            background: "var(--card)",
                            border: "1px solid var(--border)",
                            borderRadius: "var(--radius)",
                            overflow: "hidden",
                            marginBottom: "1rem",
                        }}
                    >
                        {product.images[selectedImage] ? (
                            <img
                                src={product.images[selectedImage]}
                                alt={product.name}
                                style={{ width: "100%", height: "100%", objectFit: "cover" }}
                            />
                        ) : (
                            <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--muted)", fontFamily: "Cormorant Garamond", fontSize: "2rem" }}>
                                IV FASH
                            </div>
                        )}
                    </div>

                    {/* Thumbnails */}
                    {product.images.length > 1 && (
                        <div style={{ display: "flex", gap: "0.75rem" }}>
                            {product.images.map((img, i) => (
                                <button
                                    key={i}
                                    onClick={() => setSelectedImage(i)}
                                    style={{
                                        width: "70px",
                                        height: "90px",
                                        border: `2px solid ${i === selectedImage ? "var(--accent)" : "var(--border)"}`,
                                        borderRadius: "4px",
                                        overflow: "hidden",
                                        cursor: "pointer",
                                        padding: 0,
                                        background: "none",
                                    }}
                                >
                                    <img src={img} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                {/* Info */}
                <div className="animate-fadeIn">
                    <p style={{ color: "var(--accent)", fontSize: "0.7rem", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "0.75rem" }}>
                        {product.category.name}
                    </p>
                    <h1 className="font-display" style={{ fontSize: "2.4rem", fontWeight: 400, lineHeight: 1.15, marginBottom: "1.5rem" }}>
                        {product.name}
                    </h1>

                    {/* Price */}
                    <div style={{ display: "flex", alignItems: "baseline", gap: "0.75rem", marginBottom: "2rem" }}>
                        <span style={{ fontSize: "1.6rem", color: "var(--accent)", fontWeight: 600 }}>
                            {formatPrice(product.salePrice || product.price)}
                        </span>
                        {product.salePrice && (
                            <span style={{ fontSize: "1.1rem", color: "var(--muted)", textDecoration: "line-through" }}>
                                {formatPrice(product.price)}
                            </span>
                        )}
                    </div>

                    {/* Sizes */}
                    {product.sizes.length > 0 && (
                        <div style={{ marginBottom: "1.5rem" }}>
                            <p style={{ fontSize: "0.75rem", letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--muted-foreground)", marginBottom: "0.75rem" }}>
                                Size: <strong style={{ color: "var(--foreground)" }}>{selectedSize}</strong>
                            </p>
                            <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                                {product.sizes.map((size) => (
                                    <button
                                        key={size}
                                        onClick={() => setSelectedSize(size)}
                                        style={{
                                            minWidth: "44px",
                                            height: "44px",
                                            padding: "0 0.75rem",
                                            border: `1px solid ${selectedSize === size ? "var(--accent)" : "var(--border)"}`,
                                            background: selectedSize === size ? "rgba(201,168,76,0.1)" : "transparent",
                                            color: selectedSize === size ? "var(--accent)" : "var(--muted-foreground)",
                                            cursor: "pointer",
                                            fontSize: "0.85rem",
                                            fontWeight: 500,
                                            borderRadius: "var(--radius)",
                                            transition: "all 0.15s",
                                        }}
                                    >
                                        {size}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Colors */}
                    {product.colors.length > 0 && (
                        <div style={{ marginBottom: "1.5rem" }}>
                            <p style={{ fontSize: "0.75rem", letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--muted-foreground)", marginBottom: "0.75rem" }}>
                                Color: <strong style={{ color: "var(--foreground)" }}>{selectedColor}</strong>
                            </p>
                            <div style={{ display: "flex", gap: "0.5rem" }}>
                                {product.colors.map((color) => (
                                    <button
                                        key={color}
                                        onClick={() => setSelectedColor(color)}
                                        style={{
                                            padding: "0.4rem 1rem",
                                            border: `1px solid ${selectedColor === color ? "var(--accent)" : "var(--border)"}`,
                                            background: "transparent",
                                            color: selectedColor === color ? "var(--accent)" : "var(--muted-foreground)",
                                            cursor: "pointer",
                                            fontSize: "0.85rem",
                                            borderRadius: "var(--radius)",
                                        }}
                                    >
                                        {color}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Stock */}
                    <p style={{ fontSize: "0.8rem", color: product.stock > 0 ? "var(--success)" : "var(--destructive)", marginBottom: "2rem" }}>
                        {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
                    </p>

                    {/* Add to Cart */}
                    <button
                        onClick={handleAddToCart}
                        disabled={isPending || product.stock === 0 || added}
                        className="btn-gold"
                        style={{
                            width: "100%",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            gap: "0.6rem",
                            padding: "1rem 2rem",
                            opacity: product.stock === 0 ? 0.5 : 1,
                            background: added ? "rgba(34,197,94,0.2)" : undefined,
                            color: added ? "var(--success)" : undefined,
                            border: added ? "1px solid var(--success)" : undefined,
                        }}
                    >
                        {added ? (
                            <><Check size={16} /> Added to Cart</>
                        ) : isPending ? (
                            "Adding..."
                        ) : (
                            <><ShoppingBag size={16} /> Add to Cart</>
                        )}
                    </button>

                    {/* Description */}
                    <div style={{ marginTop: "2.5rem", paddingTop: "2rem", borderTop: "1px solid var(--border)" }}>
                        <h3 style={{ fontSize: "0.75rem", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "1rem", color: "var(--muted-foreground)" }}>
                            Description
                        </h3>
                        <p style={{ color: "var(--muted-foreground)", lineHeight: 1.9, fontSize: "0.95rem" }}>
                            {product.description}
                        </p>
                    </div>
                </div>
            </div>

            <style>{`
        @media (max-width: 768px) {
          .container-site > div[style*="grid-template-columns: 1fr 1fr"] {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
          }
        }
      `}</style>
        </div>
    );
}
