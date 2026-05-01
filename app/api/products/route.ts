import { NextResponse } from "next/server";
import { prisma } from '@/lib/prisma'

export async function GET() {
    try {
        const products = await prisma.product.findMany({
            include: {
                category: true,
                supplier: true,
                stockSnapshot: true,
            },
            orderBy: {
                createdAt: "desc",
            },

        })
        return NextResponse.json(products);
    } catch (error: any) {
        console.error("Products API Error:", error);
        return NextResponse.json(
            { error: error.message || "Error interno" },
            { status: 500 }
        );
    }

}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const product = await prisma.product.create({
      data: {
        sku: body.sku,
        name: body.name,
        description: body.description || null,
        minStock: Number(body.minStock) || 0,
        active: body.active ?? true,
        categoryId: body.categoryId,
        supplierId: body.supplierId || null,
      },
      include: {
        category: true,
        supplier: true,
        stockSnapshot: true,
      },
    });

    await prisma.stockSnapshot.create({
      data: {
        productId: product.id,
        currentStock: 0,
      },
    });

    return NextResponse.json(product, { status: 201 });
  } catch (error: any) {
    console.error("Create Product Error:", error);
    return NextResponse.json(
      { error: error.message || "Error creating product" },
      { status: 400 }
    );
  }
}
