"use client";

import { useState, useTransition } from "react";
import { createCategory, updateCategory, deleteCategory } from "@/actions/category";
import { Plus, Pencil, Trash2, X, Check, Tag } from "lucide-react";

interface Category {
    id: string;
    name: string;
    slug: string;
    image: string | null;
    _count?: { products: number };
}

export default function AdminCategoriesClientPage({ initCategories }: { initCategories: Category[] }) {
    const [categories, setCategories] = useState(initCategories);
    const [showForm, setShowForm] = useState(false);
    const [editCat, setEditCat] = useState<Category | null>(null);
    const [isPending, startTransition] = useTransition();
    const [success, setSuccess] = useState("");
    const [imageUrl, setImageUrl] = useState("");

    const openAdd = () => { setEditCat(null); setImageUrl(""); setShowForm(true); };
    const openEdit = (c: Category) => { setEditCat(c); setImageUrl(c.image || ""); setShowForm(true); };
    const closeForm = () => { setShowForm(false); setEditCat(null); };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const form = e.currentTarget;
        const name = (form.elements.namedItem("name") as HTMLInputElement).value;
        startTransition(async () => {
            if (editCat) {
                const updated = await updateCategory(editCat.id, { name, image: imageUrl || undefined });
                setCategories((prev) => prev.map((c) => c.id === editCat.id ? { ...c, ...updated } : c));
                setSuccess("Category updated!");
            } else {
                const created = await createCategory({ name, image: imageUrl || undefined });
                setCategories((prev) => [...prev, { ...created, _count: { products: 0 } }]);
                setSuccess("Category created!");
            }
            closeForm();
            setTimeout(() => setSuccess(""), 3000);
        });
    };

    const handleDelete = (id: string) => {
        if (!confirm("Delete this category?")) return;
        startTransition(async () => {
            await deleteCategory(id);
            setCategories((prev) => prev.filter((c) => c.id !== id));
        });
    };

    const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const fd = new FormData();
        fd.append("file", file);
        const res = await fetch("/api/upload", { method: "POST", body: fd });
        const data = await res.json();
        if (data.url) setImageUrl(data.url);
    };

    return (
        <div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "2.5rem" }}>
                <div>
                    <h1 className="font-display" style={{ fontSize: "2rem", fontWeight: 400 }}>Categories</h1>
                    <p style={{ color: "var(--muted-foreground)", fontSize: "0.875rem", marginTop: "0.25rem" }}>{categories.length} total</p>
                </div>
                <button onClick={openAdd} className="btn-gold" style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    <Plus size={15} /> Add Category
                </button>
            </div>

            {success && (
                <div style={{ padding: "0.75rem 1rem", background: "rgba(34,197,94,0.1)", border: "1px solid var(--success)", borderRadius: "var(--radius)", color: "var(--success)", fontSize: "0.85rem", marginBottom: "1.5rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    <Check size={15} /> {success}
                </div>
            )}

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "1.25rem" }}>
                {categories.length === 0 && (
                    <div style={{ gridColumn: "1/-1", padding: "3rem", textAlign: "center", color: "var(--muted-foreground)", background: "var(--card)", border: "1px solid var(--border)", borderRadius: "var(--radius)" }}>
                        No categories yet. Create one!
                    </div>
                )}
                {categories.map((cat) => (
                    <div key={cat.id} style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: "var(--radius)", overflow: "hidden" }}>
                        <div style={{ height: "120px", background: "var(--card-elevated)", position: "relative", overflow: "hidden" }}>
                            {cat.image ? (
                                <img src={cat.image} alt={cat.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                            ) : (
                                <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--muted)" }}>
                                    <Tag size={28} />
                                </div>
                            )}
                        </div>
                        <div style={{ padding: "1rem" }}>
                            <h3 style={{ fontWeight: 600, fontSize: "0.95rem", marginBottom: "0.25rem" }}>{cat.name}</h3>
                            <p style={{ fontSize: "0.75rem", color: "var(--muted-foreground)", marginBottom: "0.75rem" }}>
                                {cat._count?.products || 0} products
                            </p>
                            <div style={{ display: "flex", gap: "0.5rem" }}>
                                <button onClick={() => openEdit(cat)} style={{ flex: 1, padding: "0.35rem", background: "none", border: "1px solid var(--border)", borderRadius: "var(--radius)", color: "var(--muted-foreground)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "0.3rem", fontSize: "0.75rem" }}>
                                    <Pencil size={11} /> Edit
                                </button>
                                <button onClick={() => handleDelete(cat.id)} style={{ padding: "0.35rem 0.5rem", background: "none", border: "1px solid rgba(239,68,68,0.3)", borderRadius: "var(--radius)", color: "var(--destructive)", cursor: "pointer" }}>
                                    <Trash2 size={11} />
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {showForm && (
                <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: "2rem" }} onClick={(e) => e.target === e.currentTarget && closeForm()}>
                    <div style={{ background: "var(--card-elevated)", border: "1px solid var(--border)", borderRadius: "var(--radius)", width: "100%", maxWidth: "380px" }}>
                        <div style={{ padding: "1.5rem", borderBottom: "1px solid var(--border)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                            <h2 className="font-display" style={{ fontSize: "1.4rem", fontWeight: 400 }}>{editCat ? "Edit" : "New"} Category</h2>
                            <button onClick={closeForm} style={{ background: "none", border: "none", color: "var(--muted)", cursor: "pointer" }}><X size={20} /></button>
                        </div>
                        <form onSubmit={handleSubmit} style={{ padding: "1.5rem", display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                            <div>
                                <label style={{ display: "block", fontSize: "0.75rem", color: "var(--muted-foreground)", marginBottom: "0.4rem" }}>Category Name *</label>
                                <input name="name" required className="input" defaultValue={editCat?.name} placeholder="Women's Dresses" />
                            </div>
                            <div>
                                <label style={{ display: "block", fontSize: "0.75rem", color: "var(--muted-foreground)", marginBottom: "0.4rem" }}>Image</label>
                                {imageUrl && <img src={imageUrl} alt="" style={{ width: "100%", height: "80px", objectFit: "cover", borderRadius: "var(--radius)", marginBottom: "0.5rem", border: "1px solid var(--border)" }} />}
                                <label style={{ display: "flex", alignItems: "center", gap: "0.5rem", padding: "0.65rem 1rem", border: "1px dashed var(--border)", borderRadius: "var(--radius)", cursor: "pointer", fontSize: "0.8rem", color: "var(--muted-foreground)" }}>
                                    Click to upload
                                    <input type="file" accept="image/*" onChange={handleImageUpload} style={{ display: "none" }} />
                                </label>
                            </div>
                            <div style={{ display: "flex", gap: "0.75rem" }}>
                                <button type="submit" disabled={isPending} className="btn-gold" style={{ flex: 1 }}>{isPending ? "Saving..." : editCat ? "Update" : "Create"}</button>
                                <button type="button" onClick={closeForm} className="btn-outline" style={{ flex: 1 }}>Cancel</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
