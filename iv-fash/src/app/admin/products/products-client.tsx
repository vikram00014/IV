"use client";

import { useState, useTransition } from "react";
import { createProduct, updateProduct, deleteProduct } from "@/actions/product";
import { formatPrice, formatDate } from "@/lib/utils";
import Link from "next/link";
import { Plus, Pencil, Trash2, X, Upload, Check } from "lucide-react";

interface Category { id: string; name: string }
interface Product {
    id: string;
    name: string;
    price: number;
    salePrice: number | null;
    stock: number;
    images: string[];
    sizes: string[];
    colors: string[];
    isFeatured: boolean;
    isActive: boolean;
    categoryId: string;
    description: string;
    createdAt: Date;
    category: { name: string };
}

export default function ProductsClient({ products, categories }: { products: Product[]; categories: Category[] }) {
    const [showForm, setShowForm] = useState(false);
    const [editProduct, setEditProduct] = useState<Product | null>(null);
    const [isPending, startTransition] = useTransition();
    const [uploading, setUploading] = useState(false);
    const [images, setImages] = useState<string[]>([]);
    const [sizes, setSizes] = useState("");
    const [colors, setColors] = useState("");
    const [success, setSuccess] = useState("");

    const openAdd = () => { setEditProduct(null); setImages([]); setSizes(""); setColors(""); setShowForm(true); };
    const openEdit = (p: Product) => { setEditProduct(p); setImages(p.images); setSizes(p.sizes.join(", ")); setColors(p.colors.join(", ")); setShowForm(true); };
    const closeForm = () => { setShowForm(false); setEditProduct(null); };

    const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (!files) return;
        setUploading(true);
        for (const file of Array.from(files)) {
            const fd = new FormData();
            fd.append("file", file);
            const res = await fetch("/api/upload", { method: "POST", body: fd });
            const data = await res.json();
            if (data.url) setImages((prev) => [...prev, data.url]);
        }
        setUploading(false);
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const form = e.currentTarget;
        const data = {
            name: (form.elements.namedItem("name") as HTMLInputElement).value,
            description: (form.elements.namedItem("description") as HTMLTextAreaElement).value,
            price: parseFloat((form.elements.namedItem("price") as HTMLInputElement).value),
            salePrice: (form.elements.namedItem("salePrice") as HTMLInputElement).value
                ? parseFloat((form.elements.namedItem("salePrice") as HTMLInputElement).value)
                : undefined,
            stock: parseInt((form.elements.namedItem("stock") as HTMLInputElement).value),
            categoryId: (form.elements.namedItem("categoryId") as HTMLSelectElement).value,
            isFeatured: (form.elements.namedItem("isFeatured") as HTMLInputElement).checked,
            images,
            sizes: sizes.split(",").map((s) => s.trim()).filter(Boolean),
            colors: colors.split(",").map((c) => c.trim()).filter(Boolean),
        };

        startTransition(async () => {
            if (editProduct) {
                await updateProduct(editProduct.id, data);
                setSuccess("Product updated!");
            } else {
                await createProduct(data);
                setSuccess("Product created!");
            }
            closeForm();
            setTimeout(() => setSuccess(""), 3000);
        });
    };

    const handleDelete = (id: string) => {
        if (!confirm("Delete this product?")) return;
        startTransition(async () => { await deleteProduct(id); });
    };

    return (
        <div>
            {/* Header */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "2.5rem" }}>
                <div>
                    <h1 className="font-display" style={{ fontSize: "2rem", fontWeight: 400 }}>Products</h1>
                    <p style={{ color: "var(--muted-foreground)", fontSize: "0.875rem", marginTop: "0.25rem" }}>{products.length} total</p>
                </div>
                <button onClick={openAdd} className="btn-gold" style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    <Plus size={15} /> Add Product
                </button>
            </div>

            {success && (
                <div style={{ padding: "0.75rem 1rem", background: "rgba(34,197,94,0.1)", border: "1px solid var(--success)", borderRadius: "var(--radius)", color: "var(--success)", fontSize: "0.85rem", marginBottom: "1.5rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    <Check size={15} /> {success}
                </div>
            )}

            {/* Table */}
            <div style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: "var(--radius)", overflow: "hidden" }}>
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                    <thead>
                        <tr style={{ borderBottom: "1px solid var(--border)" }}>
                            {["Product", "Category", "Price", "Stock", "Status", "Added", ""].map((h) => (
                                <th key={h} style={{ padding: "0.75rem 1.25rem", textAlign: "left", fontSize: "0.7rem", letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--muted-foreground)", fontWeight: 500 }}>
                                    {h}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {products.length === 0 && (
                            <tr><td colSpan={7} style={{ padding: "3rem", textAlign: "center", color: "var(--muted-foreground)" }}>No products yet. Add your first product!</td></tr>
                        )}
                        {products.map((p) => (
                            <tr key={p.id} style={{ borderBottom: "1px solid var(--border)" }}>
                                <td style={{ padding: "1rem 1.25rem" }}>
                                    <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                                        <div style={{ width: "40px", height: "50px", background: "var(--card-elevated)", borderRadius: "4px", overflow: "hidden", flexShrink: 0 }}>
                                            {p.images[0] && <img src={p.images[0]} alt={p.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />}
                                        </div>
                                        <div>
                                            <p style={{ fontSize: "0.875rem", fontWeight: 500 }}>{p.name}</p>
                                            {p.isFeatured && <span style={{ fontSize: "0.65rem", color: "var(--accent)", letterSpacing: "0.05em" }}>★ FEATURED</span>}
                                        </div>
                                    </div>
                                </td>
                                <td style={{ padding: "1rem 1.25rem", fontSize: "0.85rem", color: "var(--muted-foreground)" }}>{p.category.name}</td>
                                <td style={{ padding: "1rem 1.25rem" }}>
                                    <div>
                                        <p style={{ fontSize: "0.875rem", color: "var(--accent)", fontWeight: 600 }}>{formatPrice(p.salePrice || p.price)}</p>
                                        {p.salePrice && <p style={{ fontSize: "0.75rem", color: "var(--muted)", textDecoration: "line-through" }}>{formatPrice(p.price)}</p>}
                                    </div>
                                </td>
                                <td style={{ padding: "1rem 1.25rem", fontSize: "0.875rem", color: p.stock === 0 ? "var(--destructive)" : p.stock < 5 ? "#f59e0b" : "var(--foreground)" }}>
                                    {p.stock}
                                </td>
                                <td style={{ padding: "1rem 1.25rem" }}>
                                    <span style={{ fontSize: "0.7rem", padding: "0.2rem 0.6rem", borderRadius: "999px", background: p.isActive ? "rgba(34,197,94,0.1)" : "rgba(239,68,68,0.1)", color: p.isActive ? "var(--success)" : "var(--destructive)", fontWeight: 600 }}>
                                        {p.isActive ? "Active" : "Hidden"}
                                    </span>
                                </td>
                                <td style={{ padding: "1rem 1.25rem", fontSize: "0.8rem", color: "var(--muted-foreground)" }}>{formatDate(p.createdAt)}</td>
                                <td style={{ padding: "1rem 1.25rem" }}>
                                    <div style={{ display: "flex", gap: "0.5rem" }}>
                                        <button onClick={() => openEdit(p)} style={{ background: "none", border: "1px solid var(--border)", color: "var(--muted-foreground)", cursor: "pointer", padding: "0.35rem 0.5rem", borderRadius: "var(--radius)" }}>
                                            <Pencil size={13} />
                                        </button>
                                        <button onClick={() => handleDelete(p.id)} style={{ background: "none", border: "1px solid rgba(239,68,68,0.3)", color: "var(--destructive)", cursor: "pointer", padding: "0.35rem 0.5rem", borderRadius: "var(--radius)" }}>
                                            <Trash2 size={13} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Modal Form */}
            {showForm && (
                <div
                    style={{
                        position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", zIndex: 1000,
                        display: "flex", alignItems: "center", justifyContent: "center", padding: "2rem",
                    }}
                    onClick={(e) => e.target === e.currentTarget && closeForm()}
                >
                    <div
                        style={{
                            background: "var(--card-elevated)", border: "1px solid var(--border)",
                            borderRadius: "var(--radius)", width: "100%", maxWidth: "640px",
                            maxHeight: "90vh", overflow: "auto",
                        }}
                    >
                        {/* Modal Header */}
                        <div style={{ padding: "1.5rem", borderBottom: "1px solid var(--border)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                            <h2 className="font-display" style={{ fontSize: "1.4rem", fontWeight: 400 }}>
                                {editProduct ? "Edit Product" : "New Product"}
                            </h2>
                            <button onClick={closeForm} style={{ background: "none", border: "none", color: "var(--muted)", cursor: "pointer" }}>
                                <X size={20} />
                            </button>
                        </div>

                        {/* Form */}
                        <form onSubmit={handleSubmit} style={{ padding: "1.5rem", display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                                <div style={{ gridColumn: "1 / -1" }}>
                                    <label style={{ display: "block", fontSize: "0.75rem", color: "var(--muted-foreground)", marginBottom: "0.4rem" }}>Product Name *</label>
                                    <input name="name" required className="input" defaultValue={editProduct?.name} placeholder="Silk Evening Gown" />
                                </div>

                                <div>
                                    <label style={{ display: "block", fontSize: "0.75rem", color: "var(--muted-foreground)", marginBottom: "0.4rem" }}>Price (₹) *</label>
                                    <input name="price" type="number" step="0.01" required className="input" defaultValue={editProduct?.price} placeholder="2999" />
                                </div>

                                <div>
                                    <label style={{ display: "block", fontSize: "0.75rem", color: "var(--muted-foreground)", marginBottom: "0.4rem" }}>Sale Price (₹)</label>
                                    <input name="salePrice" type="number" step="0.01" className="input" defaultValue={editProduct?.salePrice || ""} placeholder="Optional" />
                                </div>

                                <div>
                                    <label style={{ display: "block", fontSize: "0.75rem", color: "var(--muted-foreground)", marginBottom: "0.4rem" }}>Stock *</label>
                                    <input name="stock" type="number" required className="input" defaultValue={editProduct?.stock} placeholder="50" />
                                </div>

                                <div>
                                    <label style={{ display: "block", fontSize: "0.75rem", color: "var(--muted-foreground)", marginBottom: "0.4rem" }}>Category *</label>
                                    <select name="categoryId" required className="input" defaultValue={editProduct?.categoryId}>
                                        <option value="">Select category</option>
                                        {categories.map((c) => (
                                            <option key={c.id} value={c.id}>{c.name}</option>
                                        ))}
                                    </select>
                                </div>

                                <div style={{ gridColumn: "1 / -1" }}>
                                    <label style={{ display: "block", fontSize: "0.75rem", color: "var(--muted-foreground)", marginBottom: "0.4rem" }}>Description *</label>
                                    <textarea name="description" required className="input" rows={3} defaultValue={editProduct?.description} placeholder="Premium quality..." style={{ resize: "vertical" }} />
                                </div>

                                <div>
                                    <label style={{ display: "block", fontSize: "0.75rem", color: "var(--muted-foreground)", marginBottom: "0.4rem" }}>Sizes (comma-separated)</label>
                                    <input className="input" value={sizes} onChange={(e) => setSizes(e.target.value)} placeholder="XS, S, M, L, XL" />
                                </div>

                                <div>
                                    <label style={{ display: "block", fontSize: "0.75rem", color: "var(--muted-foreground)", marginBottom: "0.4rem" }}>Colors (comma-separated)</label>
                                    <input className="input" value={colors} onChange={(e) => setColors(e.target.value)} placeholder="Black, White, Gold" />
                                </div>
                            </div>

                            {/* Image Upload */}
                            <div>
                                <label style={{ display: "block", fontSize: "0.75rem", color: "var(--muted-foreground)", marginBottom: "0.75rem" }}>
                                    Product Images
                                </label>
                                <label
                                    style={{
                                        display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column",
                                        gap: "0.5rem", padding: "2rem", border: "2px dashed var(--border)", borderRadius: "var(--radius)",
                                        cursor: "pointer", background: uploading ? "rgba(201,168,76,0.05)" : "transparent",
                                        transition: "all 0.2s",
                                    }}
                                >
                                    <Upload size={20} style={{ color: "var(--muted)" }} />
                                    <span style={{ fontSize: "0.85rem", color: "var(--muted-foreground)" }}>
                                        {uploading ? "Uploading..." : "Click to upload images"}
                                    </span>
                                    <input type="file" multiple accept="image/*" onChange={handleImageUpload} style={{ display: "none" }} />
                                </label>
                                {images.length > 0 && (
                                    <div style={{ display: "flex", gap: "0.5rem", marginTop: "0.75rem", flexWrap: "wrap" }}>
                                        {images.map((img, i) => (
                                            <div key={i} style={{ position: "relative", width: "60px", height: "75px" }}>
                                                <img src={img} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "4px", border: "1px solid var(--border)" }} />
                                                <button
                                                    type="button"
                                                    onClick={() => setImages((prev) => prev.filter((_, idx) => idx !== i))}
                                                    style={{ position: "absolute", top: "-6px", right: "-6px", background: "var(--destructive)", border: "none", color: "#fff", borderRadius: "50%", width: "18px", height: "18px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}
                                                >
                                                    <X size={10} />
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>

                            {/* Featured */}
                            <label style={{ display: "flex", alignItems: "center", gap: "0.75rem", cursor: "pointer" }}>
                                <input name="isFeatured" type="checkbox" defaultChecked={editProduct?.isFeatured} style={{ accentColor: "var(--accent)", width: "16px", height: "16px" }} />
                                <span style={{ fontSize: "0.875rem" }}>Feature on homepage</span>
                            </label>

                            <div style={{ display: "flex", gap: "0.75rem", paddingTop: "0.5rem" }}>
                                <button type="submit" disabled={isPending} className="btn-gold" style={{ flex: 1 }}>
                                    {isPending ? "Saving..." : editProduct ? "Update Product" : "Create Product"}
                                </button>
                                <button type="button" onClick={closeForm} className="btn-outline" style={{ flex: 1 }}>
                                    Cancel
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
