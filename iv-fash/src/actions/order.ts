"use server";

import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { revalidatePath } from "next/cache";
import { clearCart } from "./cart";

export async function createOrder(data: {
    address: string;
    city: string;
    postalCode: string;
    phone: string;
}) {
    const session = await auth();
    if (!session?.user?.id) throw new Error("Please login to place an order");

    const cart = await prisma.cart.findUnique({
        where: { userId: session.user.id },
        include: { items: { include: { product: true } } },
    });

    if (!cart || cart.items.length === 0) throw new Error("Cart is empty");

    const total = cart.items.reduce(
        (sum, item) =>
            sum + (item.product.salePrice || item.product.price) * item.quantity,
        0
    );

    const order = await prisma.order.create({
        data: {
            userId: session.user.id,
            total,
            ...data,
            items: {
                create: cart.items.map((item) => ({
                    productId: item.productId,
                    quantity: item.quantity,
                    size: item.size,
                    color: item.color,
                    price: item.product.salePrice || item.product.price,
                })),
            },
        },
    });

    await clearCart();
    revalidatePath("/orders");
    return order;
}

export async function getUserOrders() {
    const session = await auth();
    if (!session?.user?.id) return [];

    return prisma.order.findMany({
        where: { userId: session.user.id },
        include: { items: { include: { product: { select: { name: true, images: true } } } } },
        orderBy: { createdAt: "desc" },
    });
}

export async function getAllOrders(params?: { status?: string; page?: number }) {
    const session = await auth();
    if (session?.user?.role !== "ADMIN") throw new Error("Unauthorized");

    const { status, page = 1 } = params || {};
    const limit = 20;
    const skip = (page - 1) * limit;

    const where: Record<string, unknown> = {};
    if (status) where.status = status;

    const [orders, total] = await Promise.all([
        prisma.order.findMany({
            where,
            include: { user: { select: { name: true, email: true } }, items: true },
            orderBy: { createdAt: "desc" },
            skip,
            take: limit,
        }),
        prisma.order.count({ where }),
    ]);

    return { orders, total, pages: Math.ceil(total / limit) };
}

export async function updateOrderStatus(id: string, status: string) {
    const session = await auth();
    if (session?.user?.role !== "ADMIN") throw new Error("Unauthorized");

    const order = await prisma.order.update({
        where: { id },
        data: { status: status as never },
    });

    revalidatePath("/admin/orders");
    return order;
}

export async function getDashboardStats() {
    const session = await auth();
    if (session?.user?.role !== "ADMIN") throw new Error("Unauthorized");

    const [totalOrders, totalProducts, totalUsers, revenueData, recentOrders] =
        await Promise.all([
            prisma.order.count(),
            prisma.product.count({ where: { isActive: true } }),
            prisma.user.count({ where: { role: "USER" } }),
            prisma.order.aggregate({ _sum: { total: true }, where: { status: "DELIVERED" } }),
            prisma.order.findMany({
                take: 5,
                orderBy: { createdAt: "desc" },
                include: { user: { select: { name: true, email: true } } },
            }),
        ]);

    return {
        totalOrders,
        totalProducts,
        totalUsers,
        totalRevenue: revenueData._sum.total || 0,
        recentOrders,
    };
}
