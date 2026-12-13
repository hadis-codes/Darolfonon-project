import { AdminProducts } from "@/components/admin/AdminProducts";
import { requireSession } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { productToView } from "@/lib/queries";

export const dynamic = "force-dynamic";

export default async function AdminProductsPage() {
  await requireSession(["admin"]);
  const products = await prisma.product.findMany({ orderBy: [{ type: "asc" }, { soldCount: "desc" }] });
  return <AdminProducts initialProducts={products.map(productToView)} />;
}
