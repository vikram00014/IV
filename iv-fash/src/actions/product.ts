"use server";

import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { revalidatePath } from "next/cache";
import { slugify } from "@/lib/utils";

export async function getProducts(params?: {
    category?: string;
    featured?: boolean;
    search?: string;
    page?: number;
    limit?: number;
}) {
    const { category, featured, search, page = 1, limit = 12 } = params || {};
    const skip = (page - 1) * limit;

    const where: Record<string, unknown> = { isActive: true };
    if (category) where.category = { slug: category };
    if (featured !== undefined) where.isFeatured = featured;
    if (search) {
        where.OR = [
            { name: { contains: search, mode: "insensitive" } },
            { description: { contains: search, mode: "insensitive" } },
        ];
    }

    const [products, total] = await Promise.all([
        prisma.product.findMany({
            where,
            include: { category: true },
            orderBy: { createdAt: "desc" },
            skip,
            take: limit,
        }),
        prisma.product.count({ where }),
    ]);

    return { products, total, pages: Math.ceil(total / limit) };
}

export async function getProductBySlug(slug: string) {
    return prisma.product.findUnique({
        where: { slug },
        include: { category: true },
    });
}

export async function createProduct(data: {
    name: string;
    description: string;
    price: number;
    salePrice?: number;
    stock: number;
    images: string[];
    sizes: string[];
    colors: string[];
    categoryId: string;
    isFeatured: boolean;
}) {
    const session = await auth();
    if (session?.user?.role !== "ADMIN") throw new Error("Unauthorized");

    const slug = slugify(data.name);
    const product = await prisma.product.create({
        data: { ...data, slug },
    });

    revalidatePath("/admin/products");
    revalidatePath("/products");
    return product;
}

export async function updateProduct(id: string, data: {
    name?: string;
    description?: string;
    price?: number;
    salePrice?: number | null;
    stock?: number;
    images?: string[];
    sizes?: string[];
    colors?: string[];
    categoryId?: string;
    isFeatured?: boolean;
    isActive?: boolean;
}) {
    const session = await auth();
    if (session?.user?.role !== "ADMIN") throw new Error("Unauthorized");

    const updateData: Record<string, unknown> = { ...data };
    if (data.name) updateData.slug = slugify(data.name);

    const product = await prisma.product.update({
        where: { id },
        data: updateData,
    });

    revalidatePath("/admin/products");
    revalidatePath("/products");
    revalidatePath(`/products/${product.slug}`);
    return product;
}

export async function deleteProduct(id: string) {
    const session = await auth();
    if (session?.user?.role !== "ADMIN") throw new Error("Unauthorized");

    await prisma.product.delete({ where: { id } });
    revalidatePath("/admin/products");
    revalidatePath("/products");
}
