'use client'

import { useState, useEffect, useMemo } from 'react'
import { useRouter, useSearchParams, usePathname } from 'next/navigation'
import { ProductGrid } from './ProductGrid'
import { ProductFilters } from './ProductFilters'
import { ProductPagination } from './ProductPagination'
import { ProductSorting } from './ProductSorting'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Package, Filter, Grid, List } from 'lucide-react'

interface Product {
  node: {
    id: string
    name: string
    slug: string
    price: string
    regularPrice?: string
    salePrice?: string
    onSale: boolean
    shortDescription?: string
    image?: {
      sourceUrl: string
    }
    productCategories?: {
      nodes: Array<{
        name: string
        slug: string
      }>
    }
  }
}

interface Category {
  id: string
  name: string
  slug: string
  count: number
}

interface ProductsPageClientProps {
  initialProducts: Product[]
  categories: Category[]
  hasNextPage: boolean
  hasPreviousPage: boolean
  totalCount: number
  initialParams: {
    search?: string
    category?: string
    sort?: string
    page?: string
    limit?: string
  }
}

export function ProductsPageClient({
  initialProducts,
  categories,
  hasNextPage,
  hasPreviousPage,
  totalCount,
  initialParams,
}: ProductsPageClientProps) {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  
  // Состояние
  const [products] = useState(initialProducts)
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [showFilters, setShowFilters] = useState(false)
  
  // Параметры из URL
  const currentPage = parseInt(initialParams.page || '1')
  const currentLimit = parseInt(initialParams.limit || '12')
  const currentSort = initialParams.sort || 'DATE'
  const currentCategory = initialParams.category || ''
  const currentSearch = initialParams.search || ''

  // Обновление URL
  const updateURL = (newParams: Record<string, string>) => {
    const params = new URLSearchParams(searchParams.toString())
    
    Object.entries(newParams).forEach(([key, value]) => {
      if (value) {
        params.set(key, value)
      } else {
        params.delete(key)
      }
    })
    
    // Сбрасываем страницу при изменении фильтров
    if (newParams.category !== undefined || newParams.search !== undefined || newParams.sort !== undefined) {
      params.delete('page')
    }
    
    router.push(`${pathname}?${params.toString()}`)
  }

  // Обработчики
  const handleCategoryChange = (category: string) => {
    updateURL({ category })
  }

  const handleSortChange = (sort: string) => {
    updateURL({ sort })
  }

  const handlePageChange = (page: number) => {
    updateURL({ page: page.toString() })
  }

  const handleLimitChange = (limit: number) => {
    updateURL({ limit: limit.toString(), page: '1' })
  }

  const clearFilters = () => {
    router.push(pathname)
  }

  // Мемоизированные значения
  const hasActiveFilters = useMemo(() => {
    return currentCategory || currentSearch || currentSort !== 'DATE'
  }, [currentCategory, currentSearch, currentSort])

  const totalPages = Math.ceil(totalCount / currentLimit)

  return (
    <div className="space-y-6">
      {/* Toolbar */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center gap-4">
              {/* Toggle Filters */}
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-2"
              >
                <Filter className="h-4 w-4" />
                Фильтры
              </Button>

              {/* Clear Filters */}
              {hasActiveFilters && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={clearFilters}
                  className="text-red-600 hover:text-red-700"
                >
                  Очистить фильтры
                </Button>
              )}
            </div>

            <div className="flex items-center gap-4">
              {/* View Mode Toggle */}
              <div className="flex items-center border rounded-md">
                <Button
                  variant={viewMode === 'grid' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('grid')}
                  className="rounded-r-none"
                >
                  <Grid className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === 'list' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('list')}
                  className="rounded-l-none"
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>

              {/* Sorting */}
              <ProductSorting
                currentSort={currentSort}
                onSortChange={handleSortChange}
              />

              {/* Items per page */}
              <select
                value={currentLimit}
                onChange={(e) => handleLimitChange(parseInt(e.target.value))}
                className="px-3 py-2 border rounded-md text-sm"
              >
                <option value={12}>12 на странице</option>
                <option value={24}>24 на странице</option>
                <option value={48}>48 на странице</option>
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Sidebar Filters */}
        {showFilters && (
          <div className="w-full lg:w-80 space-y-6">
            <ProductFilters
              categories={categories}
              currentCategory={currentCategory}
              onCategoryChange={handleCategoryChange}
            />
          </div>
        )}

        {/* Products Grid */}
        <div className="flex-1">
          {products.length > 0 ? (
            <div className="space-y-6">
              <ProductGrid
                products={products}
                viewMode={viewMode}
              />

              {/* Pagination */}
              <ProductPagination
                currentPage={currentPage}
                totalPages={totalPages}
                hasNextPage={hasNextPage}
                hasPreviousPage={hasPreviousPage}
                onPageChange={handlePageChange}
              />
            </div>
          ) : (
            <Card>
              <CardContent className="p-12 text-center">
                <Package className="h-16 w-16 mx-auto text-gray-400 mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Товары не найдены
                </h3>
                <p className="text-gray-600 mb-6">
                  Попробуйте изменить параметры поиска или очистить фильтры
                </p>
                {hasActiveFilters && (
                  <Button onClick={clearFilters}>
                    Очистить фильтры
                  </Button>
                )}
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
