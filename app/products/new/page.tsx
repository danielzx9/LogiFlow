import ProductForm from '@/components/ProductForm'

export default function NewProductPage() {
  return (
    <div className="container mx-auto p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Nuevo producto</h1>
        <p className="text-muted-foreground">
          Crea un nuevo producto para tu inventario.
        </p>
      </div>

      <ProductForm mode="create" />
    </div>
  )
}