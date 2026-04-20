import { getCategories } from "@/actions/category";
import AdminCategoriesClientPage from "./categories-client";

export default async function AdminCategoriesPage() {
    const categories = await getCategories();
    return <AdminCategoriesClientPage initCategories={categories as never} />;
}
