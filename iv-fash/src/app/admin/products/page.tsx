import { getProducts } from "@/actions/product";
import { getCategories } from "@/actions/category";
import ProductsClient from "./products-client";

export default async function AdminProductsPage() {
    const [{ products }, categories] = await Promise.all([
        getProducts({ limit: 100 }),
        getCategories(),
    ]);

    return <ProductsClient products={products as never} categories={categories} />;
}
