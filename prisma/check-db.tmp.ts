import { PrismaClient } from "@prisma/client";

const p = new PrismaClient();

async function main() {
  console.log("products", await p.product.count());
  console.log("categories", await p.category.count());
  console.log("byType", await p.product.groupBy({ by: ["type"], _count: true }));
  console.log("reviews", await p.review.count());
  console.log("replies", await p.reviewReply.count());
  console.log("orders", await p.order.count());
  console.log("users", await p.user.findMany({ select: { email: true, role: true } }));
  console.log(
    "edu sample",
    await p.product.findMany({
      where: { type: "educational" },
      select: { slug: true, name: true, price: true, grade: true, field: true, subject: true, resourceType: true },
      take: 6,
    })
  );
}

main().finally(() => p.$disconnect());
