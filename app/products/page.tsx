'use client'
import Link from 'next/link'
import { useEffect, useState } from 'react'

type Product = {
  id: string
  sku: string
  name: string
  description?: string | null
  minStock: number
  active: boolean
  category: {
    name: string
  }
  supplier?: {
    name: string
  } | null
  stockSnapshot?: {
    currentStock: number
  } | null
}

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)

  async function loadProducts() {
    try {
      const res = await fetch('/api/products')
      const data = await res.json()
      setProducts(data)
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  async function handleDelete(id: string) {
    const ok = confirm('¿Seguro que quieres eliminar este producto?')
    if (!ok) return

    const res = await fetch(`/api/products/${id}`, {
      method: 'DELETE',
    })

    if (res.ok) {
      await loadProducts()
    } else {
      const err = await res.json()
      alert(err.error || 'Error al eliminar')
    }
  }

  useEffect(() => {
    loadProducts()
  }, [])

  if (loading) {
    return (
      <div className="container mx-auto p-6">
        <p className="text-muted-foreground">Cargando productos...</p>
      </div>
    )
  }

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Productos</h1>
          <p className="text-muted-foreground">
            Administra el catálogo de productos.
          </p>
        </div>

        <Link
          href="/products/new"
          className="rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        >
          Agregar
        </Link>

      </div>





      <div className="overflow-x-auto rounded-xl border border-border bg-card">
        <table className="w-full text-sm">
          <thead className="bg-muted">
            <tr>
              <th className="p-4 text-left">SKU</th>
              <th className="p-4 text-left">Nombre</th>
              <th className="p-4 text-left">Categoría</th>
              <th className="p-4 text-left">Proveedor</th>
              <th className="p-4 text-left">Stock</th>
              <th className="p-4 text-left">Min</th>
              <th className="p-4 text-left">Estado</th>
              <th className="p-4 text-left">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => {
              const stock = product.stockSnapshot?.currentStock ?? 0
              const lowStock = stock <= product.minStock

              return (
                <tr key={product.id} className="border-t border-border">
                  <td className="p-4">{product.sku}</td>
                  <td className="p-4 font-medium">{product.name}</td>
                  <td className="p-4">{product.category.name}</td>
                  <td className="p-4">{product.supplier?.name ?? 'Sin proveedor'}</td>
                  <td className="p-4">
                    <span
                      className={
                        lowStock
                          ? 'rounded-full bg-red-100 px-2 py-1 text-red-700 dark:bg-red-900/30 dark:text-red-300'
                          : 'rounded-full bg-green-100 px-2 py-1 text-green-700 dark:bg-green-900/30 dark:text-green-300'
                      }
                    >
                      {stock}
                    </span>
                  </td>
                  <td className="p-4">{product.minStock}</td>
                  <td className="p-4">
                    {product.active ? 'Activo' : 'Inactivo'}
                  </td>
                  <td className="p-4">
                    <div className="flex gap-2">
                      <Link
                        href={`/products/${product.id}/edit`}
                        className="rounded-md bg-blue-600 px-3 py-1 text-white hover:bg-blue-700"
                      >
                        Editar
                      </Link>
                      <button
                        onClick={() => handleDelete(product.id)}
                        className="rounded-md bg-red-600 px-3 py-1 text-white hover:bg-red-700"
                      >
                        Eliminar
                      </button>
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}