import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Package, ArrowLeft, Search } from 'lucide-react'

export default function ProductNotFound() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="container mx-auto px-4 py-12">
        <Card className="max-w-2xl mx-auto">
          <CardContent className="p-12 text-center">
            <Package className="h-24 w-24 mx-auto text-gray-400 mb-6" />
            
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              Товар не найден
            </h1>
            
            <p className="text-gray-600 mb-8 leading-relaxed">
              К сожалению, запрашиваемый товар не существует или был удален. 
              Возможно, вы перешли по устаревшей ссылке или в URL есть ошибка.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/products">
                <Button className="flex items-center gap-2">
                  <Search className="h-4 w-4" />
                  Посмотреть все товары
                </Button>
              </Link>
              
              <Link href="/">
                <Button variant="outline" className="flex items-center gap-2">
                  <ArrowLeft className="h-4 w-4" />
                  На главную
                </Button>
              </Link>
            </div>
            
            <div className="mt-8 pt-8 border-t">
              <h3 className="font-semibold text-gray-900 mb-4">
                Популярные категории:
              </h3>
              
              <div className="flex flex-wrap gap-2 justify-center">
                <Link href="/products?category=vitamins">
                  <Button variant="outline" size="sm">Витамины</Button>
                </Link>
                <Link href="/products?category=supplements">
                  <Button variant="outline" size="sm">БАДы</Button>
                </Link>
                <Link href="/products?category=minerals">
                  <Button variant="outline" size="sm">Минералы</Button>
                </Link>
                <Link href="/products?category=immunity">
                  <Button variant="outline" size="sm">Иммунитет</Button>
                </Link>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
