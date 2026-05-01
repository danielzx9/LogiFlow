import { notFound } from 'next/navigation'
import ProductForm from '@/components/ProductForm'
import { prisma } from '@/lib/prisma'

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params

  const product = await prisma.product.findUnique({
    where: { id },
  })

  if (!product) {
    notFound()
  }

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Editar producto</h1>
        <p className="text-muted-foreground">
          Actualiza la información del producto.
        </p>
      </div>

      <ProductForm
        mode="edit"
        productId={product.id}
        initialValues={{
          sku: product.sku,
          name: product.name,
          description: product.description,
          minStock: product.minStock,
          active: product.active,
          categoryId: product.categoryId,
          supplierId: product.supplierId,
        }}
      />
    </div>
  )
}