'use client'
import { useEffect, useState } from 'react'

interface Product {
  id: number
  sku: string
  name: string
  minStock: number
  currentStock?: number
}

export default function Products() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/products')
      .then(res => res.json())
      .then(setProducts)
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <div>Cargando...</div>

  return (
  <div className="container mx-auto p-6">
    <div className="mb-6 flex items-center justify-between">
      <h1 className="text-3xl font-bold">Productos</h1>
      <button className="rounded-md bg-blue-500 px-4 py-2 text-white hover:bg-blue-600">
        + Nuevo
      </button>
    </div>

    <div className="overflow-x-auto rounded-xl border-2 border-indigo-500 bg-card shadow-sm overflow-hidden">
      <table className="w-full border-separate border-spacing-0">
        <thead>
          <tr>
            <th className="bg-muted px-4 py-3 text-left text-sm font-semibold border-0">SKU</th>
            <th className="bg-muted px-4 py-3 text-left text-sm font-semibold border-0">Nombre</th>
            <th className="bg-muted px-4 py-3 text-left text-sm font-semibold border-0">Stock</th>
            <th className="bg-muted px-4 py-3 text-left text-sm font-semibold border-0">Mínimo</th>
            <th className="bg-muted px-4 py-3 text-center text-sm font-semibold border-0">Acciones</th>
          </tr>
        </thead>

        <tbody>
          {products.map((product) => (
            <tr key={product.id} className="hover:bg-muted/20">
              <td className="px-4 py-3 text-sm">{product.sku}</td>
              <td className="px-4 py-3 text-sm">{product.name}</td>
              <td className="px-4 py-3 text-sm">{product.currentStock || 0}</td>
              <td className="px-4 py-3 text-sm">{product.minStock}</td>
              <td className="px-4 py-3 text-center text-sm">
                <button className="mr-3 text-blue-500 hover:text-blue-700">Editar</button>
                <button className="text-red-500 hover:text-red-700">Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
)
}