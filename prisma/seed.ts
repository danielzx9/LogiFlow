import 'dotenv/config'
import { PrismaClient, UserRole } from '@prisma/client'
import { PrismaPg } from '@prisma/adapter-pg'
import bcrypt from 'bcryptjs'

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
})

const prisma = new PrismaClient({
  adapter,
})

async function main() {
  const passwordHash = await bcrypt.hash('Admin123*', 10)

  const category = await prisma.category.upsert({
    where: { name: 'Herramientas' },
    update: {},
    create: {
      name: 'Herramientas',
      description: 'Productos de ferretería y herramientas',
    },
  })

  const supplier = await prisma.supplier.upsert({
    where: { email: 'proveedor@demo.com' },
    update: {},
    create: {
      name: 'Proveedor Demo',
      email: 'proveedor@demo.com',
      phone: '3000000000',
    },
  })

  const admin = await prisma.user.upsert({
    where: { email: 'admin@LogiFlow.com' },
    update: {},
    create: {
      name: 'Administrador',
      email: 'admin@LogiFlow.com',
      passwordHash,
      role: UserRole.ADMIN,
    },
  })

  const product = await prisma.product.upsert({
    where: { sku: 'HAM-001' },
    update: {},
    create: {
      sku: 'HAM-001',
      name: 'Martillo de acero',
      description: 'Martillo de uso general',
      minStock: 5,
      categoryId: category.id,
      supplierId: supplier.id,
    },
  })

  await prisma.stockSnapshot.upsert({
    where: { productId: product.id },
    update: { currentStock: 20 },
    create: {
      productId: product.id,
      currentStock: 20,
    },
  })

  await prisma.inventoryMovement.create({
    data: {
      productId: product.id,
      userId: admin.id,
      type: 'IN',
      quantity: 20,
      reason: 'Carga inicial de inventario',
    },
  })
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })