import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { ArrowLeft, Package, Search } from 'lucide-react'

export default function ProductsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center gap-4 mb-4">
            <Link href="/">
              <Button variant="ghost" size="sm" className="flex items-center gap-2">
                <ArrowLeft className="h-4 w-4" />
                На главную
              </Button>
            </Link>
          </div>
          
          <h1 className="text-3xl font-bold text-gray-900">
            Каталог товаров
          </h1>
          <p className="text-gray-600 mt-1">
            Временная страница - скоро будет подключен WooCommerce GraphQL
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <Card>
          <CardContent className="p-12 text-center">
            <Package className="h-16 w-16 mx-auto text-gray-400 mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Страница в разработке
            </h3>
            <p className="text-gray-600 mb-6">
              Apollo Client + WooCommerce GraphQL интеграция будет добавлена после исправления проблем с контекстом
            </p>
            <div className="flex gap-4 justify-center">
              <Link href="/products/vitamin-d3-5000">
                <Button>Демо товар: Витамин D3</Button>
              </Link>
              <Link href="/products/omega-3-1000">
                <Button variant="outline">Демо товар: Омега-3</Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}