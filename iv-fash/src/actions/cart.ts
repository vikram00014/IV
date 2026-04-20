"use server";

import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { revalidatePath } from "next/cache";

export async function getCart() {
    const session = await auth();
    if (!session?.user?.id) return null;

    return prisma.cart.findUnique({
        where: { userId: session.user.id },
        include: { items: { include: { product: { include: { category: true } } } } },
    });
}

export async function addToCart(productId: string, quantity: number = 1, size?: string, color?: string) {
    const session = await auth();
    if (!session?.user?.id) throw new Error("Please login to add items to cart");

    const cart = await prisma.cart.upsert({
        where: { userId: session.user.id },
        create: { userId: session.user.id },
        update: {},
    });

    const existing = await prisma.cartItem.findFirst({
        where: { cartId: cart.id, productId, size, color },
    });

    if (existing) {
        await prisma.cartItem.update({
            where: { id: existing.id },
            data: { quantity: existing.quantity + quantity },
        });
    } else {
        await prisma.cartItem.create({
            data: { cartId: cart.id, productId, quantity, size, color },
        });
    }

    revalidatePath("/cart");
}

export async function updateCartItem(itemId: string, quantity: number) {
    const session = await auth();
    if (!session?.user?.id) throw new Error("Unauthorized");

    if (quantity <= 0) {
        await prisma.cartItem.delete({ where: { id: itemId } });
    } else {
        await prisma.cartItem.update({ where: { id: itemId }, data: { quantity } });
    }

    revalidatePath("/cart");
}

export async function removeFromCart(itemId: string) {
    const session = await auth();
    if (!session?.user?.id) throw new Error("Unauthorized");

    await prisma.cartItem.delete({ where: { id: itemId } });
    revalidatePath("/cart");
}

export async function clearCart() {
    const session = await auth();
    if (!session?.user?.id) throw new Error("Unauthorized");

    const cart = await prisma.cart.findUnique({ where: { userId: session.user.id } });
    if (cart) {
        await prisma.cartItem.deleteMany({ where: { cartId: cart.id } });
    }
    revalidatePath("/cart");
}
