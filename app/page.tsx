import Link from 'next/link'
import { ThemeToggle } from '@/components/ThemeToggle'

const cards = [
  {
    href: '/products',
    title: 'Productos',
    description: 'Gestiona inventario',
    accent: 'border-l-blue-500',
  },
  {
    href: '/categories',
    title: 'Categorías',
    description: 'Organiza productos',
    accent: 'border-l-green-500',
  },
  {
    href: '/suppliers',
    title: 'Proveedores',
    description: 'Control de compras',
    accent: 'border-l-purple-500',
  },
  {
    href: '/inventory',
    title: 'Inventario',
    description: 'Movimientos stock',
    accent: 'border-l-orange-500',
  },
]

export default function Dashboard() {
  return (
    <div className="container mx-auto p-6 space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-foreground">
          StockFlow Dashboard
        </h1>
        <ThemeToggle />
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => (
          <Link
            key={card.href}
            href={card.href}
            className={`rounded-xl border border-border bg-card p-6 text-card-foreground shadow-sm transition-all hover:bg-accent hover:text-accent-foreground hover:shadow-md ${card.accent} border-l-4`}
          >
            <h2 className="text-2xl font-bold">{card.title}</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              {card.description}
            </p>
          </Link>
        ))}
      </div>
    </div>
  )
}