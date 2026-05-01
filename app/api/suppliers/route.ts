import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";


export async function GET() {
    try {
        const suppliers = await prisma.supplier.findMany({
            orderBy: {
                name: "asc",
            },
        });
        return NextResponse.json(suppliers);
    } catch (error) {
        return NextResponse.json(
            { error: "Error al obtener proveedores" },
            { status: 500 })

    }
}

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { name, email, phone } = body;

        if (!name || !email) {
            return NextResponse.json(
                { error: 'Nombre y email son obligatorios' },
                { status: 400 }
            );
        }

        const supplier = await prisma.supplier.create({
            data: {
                name,
                email,
                phone,
            },
        })
        return NextResponse.json(supplier, { status: 201 });
    } catch (error: any) {
        if (error.code === 'P2002') {
            return NextResponse.json(
                { error: 'El proveedor ya existe' },
                { status: 409 }
            )
        }

        return NextResponse.json(
            { error: 'Error al crear proveedor' },
            { status: 500 }
        )
    }
}