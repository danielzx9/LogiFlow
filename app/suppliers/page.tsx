'use client'

import { useEffect, useState } from 'react'

interface Supplier {
  id: number
  name: string
  email: string
  phone: string | null
}

export default function SuppliersPage() {
  const [suppliers, setSuppliers] = useState<Supplier[]>([])
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [loading, setLoading] = useState(false)

  async function loadSuppliers() {
    const res = await fetch('/api/suppliers')
    const data = await res.json()
    setSuppliers(data)
  }

  useEffect(() => {
    loadSuppliers()
  }, [])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)

    const res = await fetch('/api/suppliers', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, phone }),
    })

    if (res.ok) {
      setName('')
      setEmail('')
      setPhone('')
      await loadSuppliers()
    } else {
      const error = await res.json()
      alert(error.error || 'Error al crear proveedor')
    }

    setLoading(false)
  }

  return (
    <div className="container mx-auto p-6 space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Proveedores</h1>
        <p className="mt-2 text-muted-foreground">
          Administra los proveedores del inventario.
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
            placeholder="Ej: Proveedor ABC"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-foreground">
            Email
          </label>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-md border border-border bg-background px-3 py-2 text-foreground outline-none"
            placeholder="proveedor@email.com"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-foreground">
            Teléfono
          </label>
          <input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full rounded-md border border-border bg-background px-3 py-2 text-foreground outline-none"
            placeholder="3001234567"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="rounded-md bg-primary px-4 py-2 text-primary-foreground"
        >
          {loading ? 'Guardando...' : 'Crear proveedor'}
        </button>
      </form>

      <div className="rounded-xl border border-border bg-card p-6">
        <h2 className="mb-4 text-xl font-semibold text-foreground">
          Lista de proveedores
        </h2>

        <div className="space-y-3">
          {suppliers.map((supplier) => (
            <div
              key={supplier.id}
              className="rounded-lg border border-border bg-background p-4"
            >
              <h3 className="font-semibold text-foreground">{supplier.name}</h3>
              <p className="text-sm text-muted-foreground">{supplier.email}</p>
              <p className="text-sm text-muted-foreground">
                {supplier.phone || 'Sin teléfono'}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}