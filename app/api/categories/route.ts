import { NextResponse } from "next/server";
import { prisma } from '@/lib/prisma';

export async function GET() {
    try {
        const categories = await prisma.category.findMany({
            orderBy: { name: 'asc' },
        })

        return NextResponse.json(categories)
    } catch {
        return NextResponse.json(
            { error: 'Error al obtener categorias' },
            { status: 500 }
        )
    }
}

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { name, description } = body;

        if (!name) {
            return NextResponse.json(
                { error: 'El nombre es obligatorio' },
                { status: 400 }
            )
        }

        const category = await prisma.category.create({
            data: {
                name, description,
            },
        })

        return NextResponse.json(category, { status: 201 })
    } catch (error: any) {
        if (error.code === 'P2002') {
            return NextResponse.json(
                { error: 'Error la categoria ya existe' },
                { status: 409 }
            )
        }

        return NextResponse.json(
            { error: 'Error al crear categoria' },
            { status: 500 }
        )
    }
}


