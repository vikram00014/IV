import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import * as bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
    console.log("🌱 Seeding database...");

    // Create admin user
    const adminPassword = await bcrypt.hash("Admin123!", 10);
    const admin = await prisma.user.upsert({
        where: { email: "admin@ivfash.com" },
        update: {},
        create: {
            name: "Admin",
            email: "admin@ivfash.com",
            password: adminPassword,
            role: "ADMIN",
        },
    });
    console.log("✅ Admin created:", admin.email);

    // Create categories
    const categories = [
        { name: "Women", slug: "women" },
        { name: "Men", slug: "men" },
        { name: "Accessories", slug: "accessories" },
        { name: "New Arrivals", slug: "new-arrivals" },
        { name: "Sale", slug: "sale" },
    ];

    for (const cat of categories) {
        await prisma.category.upsert({
            where: { slug: cat.slug },
            update: {},
            create: cat,
        });
    }
    console.log("✅ Categories seeded:", categories.length);

    // Get women category for sample products
    const womenCat = await prisma.category.findUnique({ where: { slug: "women" } });
    const newArrivalsCat = await prisma.category.findUnique({ where: { slug: "new-arrivals" } });

    if (womenCat && newArrivalsCat) {
        const products = [
            {
                name: "Silk Evening Gown",
                slug: "silk-evening-gown",
                description: "A stunning silk evening gown crafted from premium Italian silk. Features an elegant drape and timeless silhouette perfect for formal occasions.",
                price: 12999,
                salePrice: 9999,
                stock: 15,
                images: [],
                sizes: ["XS", "S", "M", "L", "XL"],
                colors: ["Black", "Ivory", "Navy"],
                isFeatured: true,
                categoryId: womenCat.id,
            },
            {
                name: "Structured Blazer",
                slug: "structured-blazer",
                description: "A perfectly structured blazer that transitions seamlessly from office to evening. Made from premium wool blend.",
                price: 7999,
                stock: 25,
                images: [],
                sizes: ["XS", "S", "M", "L"],
                colors: ["Charcoal", "Camel", "Black"],
                isFeatured: true,
                categoryId: newArrivalsCat.id,
            },
            {
                name: "Cashmere Wrap Coat",
                slug: "cashmere-wrap-coat",
                description: "Luxurious cashmere wrap coat in a timeless silhouette. The ultimate investment piece for a sophisticated wardrobe.",
                price: 24999,
                salePrice: 18999,
                stock: 8,
                images: [],
                sizes: ["S", "M", "L"],
                colors: ["Camel", "Cream"],
                isFeatured: true,
                categoryId: womenCat.id,
            },
        ];

        for (const product of products) {
            await prisma.product.upsert({
                where: { slug: product.slug },
                update: {},
                create: product,
            });
        }
        console.log("✅ Sample products seeded:", products.length);
    }

    console.log("\n🎉 Seed complete!");
    console.log("Admin credentials: admin@ivfash.com / Admin123!");
}

main()
    .catch((e) => { console.error(e); process.exit(1); })
    .finally(async () => { await prisma.$disconnect(); });
