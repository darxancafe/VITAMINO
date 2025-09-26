'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Tag, X } from 'lucide-react'

interface Category {
  id: string
  name: string
  slug: string
  count: number
}

interface ProductFiltersProps {
  categories: Category[]
  currentCategory: string
  onCategoryChange: (category: string) => void
}

export function ProductFilters({
  categories,
  currentCategory,
  onCategoryChange,
}: ProductFiltersProps) {
  const handleCategoryClick = (categorySlug: string) => {
    if (currentCategory === categorySlug) {
      onCategoryChange('')
    } else {
      onCategoryChange(categorySlug)
    }
  }

  return (
    <div className="space-y-6">
      {/* Categories */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <Tag className="h-5 w-5" />
            Категории
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-64">
            <div className="space-y-2">
              {/* All Categories */}
              <Button
                variant={!currentCategory ? 'default' : 'ghost'}
                className="w-full justify-start"
                onClick={() => onCategoryChange('')}
              >
                Все категории
              </Button>
              
              <Separator />
              
              {/* Category List */}
              {categories.map((category) => (
                <Button
                  key={category.id}
                  variant={currentCategory === category.slug ? 'default' : 'ghost'}
                  className="w-full justify-between"
                  onClick={() => handleCategoryClick(category.slug)}
                >
                  <span className="truncate">{category.name}</span>
                  <Badge variant="secondary" className="ml-2">
                    {category.count || 0}
                  </Badge>
                </Button>
              ))}
            </div>
          </ScrollArea>
        </CardContent>
      </Card>

      {/* Price Range */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Цена</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-2">
              <input
                type="number"
                placeholder="От"
                className="px-3 py-2 border rounded-md text-sm"
              />
              <input
                type="number"
                placeholder="До"
                className="px-3 py-2 border rounded-md text-sm"
              />
            </div>
            <Button variant="outline" className="w-full" disabled>
              Применить
              <span className="text-xs text-gray-500 ml-2">(скоро)</span>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Quick Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Быстрые фильтры</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <Button variant="outline" className="w-full justify-start" disabled>
              🔥 Скидки
              <span className="text-xs text-gray-500 ml-2">(скоро)</span>
            </Button>
            <Button variant="outline" className="w-full justify-start" disabled>
              ⭐ Популярные
              <span className="text-xs text-gray-500 ml-2">(скоро)</span>
            </Button>
            <Button variant="outline" className="w-full justify-start" disabled>
              🆕 Новинки
              <span className="text-xs text-gray-500 ml-2">(скоро)</span>
            </Button>
            <Button variant="outline" className="w-full justify-start" disabled>
              📦 В наличии
              <span className="text-xs text-gray-500 ml-2">(скоро)</span>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Active Filters */}
      {currentCategory && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Активные фильтры</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary" className="flex items-center gap-1">
                {categories.find(c => c.slug === currentCategory)?.name || currentCategory}
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-4 w-4 p-0 hover:bg-transparent"
                  onClick={() => onCategoryChange('')}
                >
                  <X className="h-3 w-3" />
                </Button>
              </Badge>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
