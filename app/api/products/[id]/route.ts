import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const product = await prisma.product.findUnique({
      where: { id },
      include: {
        category: true,
        supplier: true,
        stockSnapshot: true,
      },
    });

    if (!product) {
      return NextResponse.json(
        { error: "Producto no encontrado" },
        { status: 404 }
      );
    }

    return NextResponse.json(product);
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Error interno" },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();

    const product = await prisma.product.update({
      where: { id },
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

    return NextResponse.json(product);
  } catch (error: any) {
    console.error("Update Product Error:", error);
    return NextResponse.json(
      { error: error.message || "Error actualizando producto" },
      { status: 400 }
    );
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    await prisma.inventoryMovement.deleteMany({
      where: { productId: id },
    });

    await prisma.stockSnapshot.deleteMany({
      where: { productId: id },
    });

    await prisma.alert.deleteMany({
      where: { productId: id },
    });

    await prisma.product.delete({
      where: { id },
    });

    return NextResponse.json({ message: "Producto eliminado" });
  } catch (error: any) {
    console.error("Delete Product Error:", error);
    return NextResponse.json(
      { error: error.message || "Error eliminando producto" },
      { status: 400 }
    );
  }
}