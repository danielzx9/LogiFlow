import { NextResponse } from "next/server";
import { prisma } from '@/lib/prisma'

export async function GET() {
    const products = await prisma.product.findMany({
        include: {
            category: true,
            supplier: true,
            stockSnapshots: {
                take: 1,
                orderBy: {
                    createdAt: "desc",

                }
            }
        }
    })
    return NextResponse.json(products);
}

export async function POST(request: Request) {
    try {
        const data = await request.json();
        const product = await prisma.product.create({
            data,
            include: {
                category: true, supplier: true
            }})
        return NextResponse.json(product, { status: 201 });
    } catch (error) {
        return NextResponse.json({ error: 'Error creating product' }, { status: 400 });
    }
}
