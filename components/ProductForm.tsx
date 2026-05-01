'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'

type Category = {
  id: string
  name: string
}

type Supplier = {
  id: string
  name: string
}

type ProductFormValues = {
  sku: string
  name: string
  description?: string | null
  minStock: number
  active: boolean
  categoryId: string
  supplierId?: string | null
}

type Props = {
  mode: 'create' | 'edit'
  productId?: string
  initialValues?: ProductFormValues
}

export default function ProductForm({
  mode,
  productId,
  initialValues,
}: Props) {
  const router = useRouter()

  const [categories, setCategories] = useState<Category[]>([])
  const [suppliers, setSuppliers] = useState<Supplier[]>([])

  const [sku, setSku] = useState(initialValues?.sku ?? '')
  const [name, setName] = useState(initialValues?.name ?? '')
  const [description, setDescription] = useState(initialValues?.description ?? '')
  const [minStock, setMinStock] = useState(initialValues?.minStock ?? 0)
  const [active, setActive] = useState(initialValues?.active ?? true)
  const [categoryId, setCategoryId] = useState(initialValues?.categoryId ?? '')
  const [supplierId, setSupplierId] = useState(initialValues?.supplierId ?? '')

  const [loading, setLoading] = useState(false)

  useEffect(() => {
    async function loadOptions() {
      try {
        const [categoriesRes, suppliersRes] = await Promise.all([
          fetch('/api/categories'),
          fetch('/api/suppliers'),
        ])

        const categoriesData = await categoriesRes.json()
        const suppliersData = await suppliersRes.json()

        setCategories(categoriesData)
        setSuppliers(suppliersData)
      } catch (error) {
        console.error(error)
      }
    }

    loadOptions()
  }, [])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)

    const payload = {
      sku,
      name,
      description,
      minStock: Number(minStock),
      active,
      categoryId,
      supplierId: supplierId || null,
    }

    const url =
      mode === 'create' ? '/api/products' : `/api/products/${productId}`

    const method = mode === 'create' ? 'POST' : 'PUT'

    const res = await fetch(url, {
      method,
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    })

    const data = await res.json()

    if (!res.ok) {
      alert(data.error || 'Ocurrió un error')
      setLoading(false)
      return
    }

    router.push('/products')
    router.refresh()
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 rounded-xl border border-border bg-card p-6"
    >
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-medium text-foreground">
            SKU
          </label>
          <input
            value={sku}
            onChange={(e) => setSku(e.target.value)}
            required
            className="w-full rounded-md border border-border bg-background px-3 py-2 text-foreground"
            placeholder="Ej: HAM-001"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-foreground">
            Nombre
          </label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full rounded-md border border-border bg-background px-3 py-2 text-foreground"
            placeholder="Ej: Martillo de acero"
          />
        </div>
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-foreground">
          Descripción
        </label>
        <textarea
          value={description ?? ''}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full rounded-md border border-border bg-background px-3 py-2 text-foreground"
          placeholder="Descripción opcional"
        />
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div>
          <label className="mb-2 block text-sm font-medium text-foreground">
            Stock mínimo
          </label>
          <input
            type="number"
            min={0}
            value={minStock}
            onChange={(e) => setMinStock(Number(e.target.value))}
            className="w-full rounded-md border border-border bg-background px-3 py-2 text-foreground"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-foreground">
            Categoría
          </label>
          <select
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
            required
            className="w-full rounded-md border border-border bg-background px-3 py-2 text-foreground"
          >
            <option value="">Selecciona una categoría</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-foreground">
            Proveedor
          </label>
          <select
            value={supplierId ?? ''}
            onChange={(e) => setSupplierId(e.target.value)}
            className="w-full rounded-md border border-border bg-background px-3 py-2 text-foreground"
          >
            <option value="">Sin proveedor</option>
            {suppliers.map((supplier) => (
              <option key={supplier.id} value={supplier.id}>
                {supplier.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <input
          id="active"
          type="checkbox"
          checked={active}
          onChange={(e) => setActive(e.target.checked)}
        />
        <label htmlFor="active" className="text-sm text-foreground">
          Producto activo
        </label>
      </div>

      <div className="flex gap-3">
        <button
          type="submit"
          disabled={loading}
          className="rounded-md bg-primary px-4 py-2 text-primary-foreground hover:opacity-90"
        >
          {loading
            ? 'Guardando...'
            : mode === 'create'
            ? 'Crear producto'
            : 'Guardar cambios'}
        </button>

        <button
          type="button"
          onClick={() => router.push('/products')}
          className="rounded-md border border-border px-4 py-2 text-foreground"
        >
          Cancelar
        </button>
      </div>
    </form>
  )
}