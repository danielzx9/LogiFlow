'use client'

import { useEffect, useState } from 'react'

interface Category {
  id: number
  name: string
  description: string | null
}

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([])
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [loading, setLoading] = useState(false)

  async function loadCategories() {
    const res = await fetch('/api/categories')
    const data = await res.json()
    setCategories(data)
  }

  useEffect(() => {
    loadCategories()
  }, [])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)

    const res = await fetch('/api/categories', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, description }),
    })

    if (res.ok) {
      setName('')
      setDescription('')
      await loadCategories()
    } else {
      const error = await res.json()
      alert(error.error || 'Error al crear categoría')
    }

    setLoading(false)
  }

  return (
    <div className="container mx-auto p-6 space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Categorías</h1>
        <p className="mt-2 text-muted-foreground">
          Administra las categorías de productos.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="rounded-xl border border-border bg-card p-6 space-y-4"
      >
        <div>
          <label className="mb-2 block text-sm font-medium text-foreground">
            Nombre
          </label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-md border border-border bg-background px-3 py-2 text-foreground outline-none"
            placeholder="Ej: Ferretería"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-foreground">
            Descripción
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full rounded-md border border-border bg-background px-3 py-2 text-foreground outline-none"
            placeholder="Descripción de la categoría"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="rounded-md bg-primary px-4 py-2 text-primary-foreground"
        >
          {loading ? 'Guardando...' : 'Crear categoría'}
        </button>
      </form>

      <div className="rounded-xl border border-border bg-card p-6">
        <h2 className="mb-4 text-xl font-semibold text-foreground">
          Lista de categorías
        </h2>

        <div className="space-y-3">
          {categories.map((category) => (
            <div
              key={category.id}
              className="rounded-lg border border-border bg-background p-4"
            >
              <h3 className="font-semibold text-foreground">{category.name}</h3>
              <p className="text-sm text-muted-foreground">
                {category.description || 'Sin descripción'}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}