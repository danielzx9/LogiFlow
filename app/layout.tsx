import './globals.css'
import { GeistSans } from 'geist/font/sans'

export const metadata = {
  title: 'StockFlow',
  description: 'Sistema de inventario',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className={`${GeistSans.className} antialiased`}>
        {children}
      </body>
    </html>
  )
}