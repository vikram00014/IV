import { getProductBySlug } from "@/actions/product";
import ProductDetail from "@/components/product-detail";
import { notFound } from "next/navigation";

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const product = await getProductBySlug(slug);
    if (!product) notFound();

    return <ProductDetail product={product} />;
}
