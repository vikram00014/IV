"use server";

import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { signIn } from "@/auth";
import { z } from "zod";
import { AuthError } from "next-auth";

const registerSchema = z.object({
    name: z.string().min(2),
    email: z.string().email(),
    password: z.string().min(6),
});

export async function register(formData: {
    name: string;
    email: string;
    password: string;
}) {
    const parsed = registerSchema.safeParse(formData);
    if (!parsed.success) {
        return { error: "Invalid form data" };
    }

    const { name, email, password } = parsed.data;

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) return { error: "Email already in use" };

    const hashedPassword = await bcrypt.hash(password, 10);

    await prisma.user.create({
        data: { name, email, password: hashedPassword },
    });

    return { success: true };
}

export async function login(formData: { email: string; password: string }) {
    try {
        await signIn("credentials", {
            email: formData.email,
            password: formData.password,
            redirect: false,
        });
        return { success: true };
    } catch (error) {
        if (error instanceof AuthError) {
            return { error: "Invalid email or password" };
        }
        throw error;
    }
}
