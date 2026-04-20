"use server";

import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { revalidatePath } from "next/cache";
import { slugify } from "@/lib/utils";

export async function getCategories() {
    return prisma.category.findMany({ include: { _count: { select: { products: true } } } });
}

export async function createCategory(data: { name: string; image?: string }) {
    const session = await auth();
    if (session?.user?.role !== "ADMIN") throw new Error("Unauthorized");

    const slug = slugify(data.name);
    const category = await prisma.category.create({ data: { ...data, slug } });
    revalidatePath("/admin/categories");
    revalidatePath("/");
    return category;
}

export async function updateCategory(id: string, data: { name?: string; image?: string }) {
    const session = await auth();
    if (session?.user?.role !== "ADMIN") throw new Error("Unauthorized");

    const updateData: Record<string, unknown> = { ...data };
    if (data.name) updateData.slug = slugify(data.name);

    const category = await prisma.category.update({ where: { id }, data: updateData });
    revalidatePath("/admin/categories");
    revalidatePath("/");
    return category;
}

export async function deleteCategory(id: string) {
    const session = await auth();
    if (session?.user?.role !== "ADMIN") throw new Error("Unauthorized");

    await prisma.category.delete({ where: { id } });
    revalidatePath("/admin/categories");
}
