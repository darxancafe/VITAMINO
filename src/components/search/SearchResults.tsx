'use client'

import { SearchResult } from '@/types/search'
import { Badge } from '@/components/ui/badge'
import { Package, Tag, Loader2, Percent } from 'lucide-react'
import { Skeleton } from '@/components/ui/skeleton'

interface SearchResultsProps {
  results: SearchResult[]
  loading: boolean
  error?: string
  onResultSelect: (result: SearchResult) => void
  onShowAll?: () => void
  searchQuery?: string
}

export const SearchResults: React.FC<SearchResultsProps> = ({
  results,
  loading,
  error,
  onResultSelect,
  onShowAll,
  searchQuery
}) => {
  if (loading) {
    return (
      <div className="space-y-3">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="flex items-center gap-4 p-3">
                <Skeleton className="h-12 w-12 rounded-lg" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-3 w-1/2" />
                  <Skeleton className="h-3 w-1/4" />
                </div>
              </div>
            ))}
      </div>
    )
  }

  if (error) {
    return (
      <div className="p-4 text-center text-red-500 text-sm">
        Ошибка загрузки результатов
      </div>
    )
  }

  if (results.length === 0) {
    return (
      <div className="p-4 text-center text-gray-500 text-sm">
        Ничего не найдено
      </div>
    )
  }

      return (
        <div className="space-y-0">
          {results.map((result, index) => (
            <div key={result.id}>
              <button
                onClick={() => onResultSelect(result)}
                className="w-full text-left p-4 hover:bg-gray-50 flex items-center gap-4 transition-colors"
              >
          <div className="flex-shrink-0 relative">
                {result.image ? (
                  <img
                    src={result.image}
                    alt={result.name}
                    className="h-12 w-12 rounded-sm object-cover"
                  />
                ) : (
                  <div className="h-12 w-12 rounded-sm bg-gray-100 flex items-center justify-center">
                    {result.type === 'product' ? (
                      <Package className="h-5 w-5 text-gray-400" />
                    ) : (
                      <Tag className="h-5 w-5 text-gray-400" />
                    )}
                  </div>
                )}
            
          </div>
          
          <div className="flex-1 min-w-0 flex items-center justify-between">
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-sm text-gray-900 truncate">
                    {result.name}
                  </h3>
                  
                  {/* Артикул для товаров */}
                  {result.type === 'product' && result.sku && (
                    <p className="text-xs text-gray-500 mt-1">
                      {result.sku}
                    </p>
                  )}
                  
                  {/* Описание только для категорий */}
                  {result.type === 'category' && result.description && (
                    <p className="text-xs text-gray-500 line-clamp-2 mt-1">
                      {result.description}
                    </p>
                  )}
                </div>
            
                {/* Бейдж категории */}
                {result.type === 'category' && (
                  <Badge variant="secondary" className="text-xs ml-2">
                    Категория
                  </Badge>
                )}
              </div>
            </div>
            
            {/* Цены для товаров справа */}
            {result.type === 'product' && result.price && (
              <div className="flex flex-col sm:flex-row sm:items-center items-end gap-1 sm:gap-2 ml-4">
                {result.onSale && result.regularPrice ? (
                  <>
                    <span className="text-sm font-semibold text-green-600">
                      {result.salePrice || result.price}
                    </span>
                    <span className="text-xs text-gray-900 line-through decoration-red-500">
                      {result.regularPrice}
                    </span>
                    {/* Badge скидки в конце блока цен */}
                    {result.discountPercentage && (
                      <span className="bg-red-500 text-white text-xs font-bold px-1.5 py-0.5 rounded-full">
                        -{result.discountPercentage}%
                      </span>
                    )}
                  </>
                ) : (
                  <span className="text-sm font-semibold text-gray-900">
                    {result.price}
                  </span>
                )}
              </div>
            )}
          </div>
        </button>
        
        {/* Разделитель между элементами */}
        {index < results.length - 1 && (
          <div className="border-b border-gray-100 mx-4"></div>
        )}
      </div>
    ))}
    
    {/* Фиксированная кнопка "Показать все товары" */}
    {results.length > 0 && onShowAll && searchQuery && (
      <div className="sticky bottom-0 bg-white border-t border-gray-200">
        <button
          onClick={onShowAll}
          className="w-full p-4 text-center hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
        >
          <span className="text-sm font-semibold text-blue-600">
            Показать все товары
          </span>
          <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
            {results.length} найдено
          </span>
        </button>
      </div>
    )}
  </div>
  )
}
