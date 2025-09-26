'use client'

import { useState, useRef, useEffect, useCallback, useMemo } from 'react'
import { useRouter } from 'next/navigation'
import { useMutation } from '@tanstack/react-query'
import { useSearchStore } from '@/store/search'
import { useVoiceSearch } from '@/hooks/useVoiceSearch'
import { SearchResult } from '@/types/search'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { SearchResults } from './SearchResults'
import { SearchHistory } from './SearchHistory'
import { 
  Search, 
  Mic, 
  MicOff, 
  X,
  Loader2
} from 'lucide-react'
import { graphqlClient } from '@/lib/graphql-client'
import { gql } from 'graphql-request'
import { 
  SearchAllQuery, 
  SearchAllQueryVariables, 
  SearchResponse 
} from '@/lib/graphql/types'
import { 
  calculateDiscountPercentage, 
  cleanPrice, 
  getProductImageUrl 
} from '@/lib/utils/product'
import clsx from 'clsx'

interface SearchBarQueryProps {
  className?: string
  placeholder?: string
}

// GraphQL запрос для поиска (исправлен для WooCommerce)
const SEARCH_ALL_QUERY = gql`
  query SearchAll($search: String!, $first: Int!) {
    products(first: $first, where: { search: $search }) {
      edges {
        node {
          __typename
          id
          name
          slug
          sku
          description
          shortDescription
          image {
            sourceUrl
          }
          ... on SimpleProduct {
            price
            regularPrice
            salePrice
            onSale
          }
          ... on VariableProduct {
            price
            onSale
          }
        }
      }
    }
    productCategories(first: $first, where: { search: $search }) {
      nodes {
        id
        name
        slug
        description
        image {
          sourceUrl
        }
      }
    }
  }
`

export const SearchBarQuery: React.FC<SearchBarQueryProps> = ({ 
  className, 
  placeholder = "Поиск товаров и категорий..." 
}) => {
  const router = useRouter()
  const inputRef = useRef<HTMLInputElement>(null)
  const dropdownRef = useRef<HTMLDivElement>(null)
  const searchTimeoutRef = useRef<NodeJS.Timeout | null>(null)
  const [mounted, setMounted] = useState(false)
  
  const {
    query,
    results,
    clickedHistory,
    isSearching,
    isVoiceActive,
    showDropdown,
    setQuery,
    setResults,
    setSearching,
    setVoiceActive,
    setShowDropdown,
    addToClickedHistory,
    search
  } = useSearchStore()
  
  // Используем query напрямую для упрощения
  const searchQuery = query || ''

  const { state: voiceState, startListening, stopListening, isSupported } = useVoiceSearch(
    (text: string) => {
      setQuery(text)
      search(text)
    }
  )

  // Эффект для монтирования компонента
  useEffect(() => {
    setMounted(true)
  }, [])

  // Mock данные для fallback
  const mockProducts = [
    {
      id: '1',
      name: 'Витамин D3 1000 МЕ',
      type: 'product' as const,
      slug: 'vitamin-d3-1000',
      sku: 'VD3-1000',
      price: '45 000 сум',
      description: 'Витамин D3 для поддержания иммунитета',
      image: '/api/placeholder/100/100'
    },
    {
      id: '2', 
      name: 'Магний + B6',
      type: 'product' as const,
      slug: 'magnesium-b6',
      sku: 'MG-B6',
      price: '32 000 сум',
      description: 'Магний с витамином B6 для нервной системы',
      image: '/api/placeholder/100/100'
    },
    {
      id: '3',
      name: 'Омега-3',
      type: 'product' as const,
      slug: 'omega-3',
      sku: 'OMG-3',
      price: '78 000 сум',
      description: 'Омега-3 жирные кислоты для сердца',
      image: '/api/placeholder/100/100'
    },
    {
      id: '4',
      name: 'Витамин C 1000мг',
      type: 'product' as const,
      slug: 'vitamin-c-1000',
      sku: 'VC-1000',
      price: '28 000 сум',
      description: 'Витамин C для иммунитета',
      image: '/api/placeholder/100/100'
    },
    {
      id: '5',
      name: 'Витамины',
      type: 'category' as const,
      slug: 'vitamins',
      description: 'Все виды витаминов',
      image: '/api/placeholder/100/100'
    },
    {
      id: '6',
      name: 'Минералы',
      type: 'category' as const,
      slug: 'minerals',
      description: 'Минеральные добавки',
      image: '/api/placeholder/100/100'
    }
  ]

  // Состояние для результатов поиска
  const [searchData, setSearchData] = useState<SearchResponse | null>(null)

  // TanStack Mutation для поиска (оптимизация)
  const searchMutation = useMutation({
    mutationFn: async (variables: SearchAllQueryVariables): Promise<SearchResponse> => {
      try {
        // Пытаемся выполнить GraphQL запрос
        const result = await graphqlClient.request<SearchAllQuery>(SEARCH_ALL_QUERY, variables)
        
        return { data: result, source: 'graphql' }
      } catch (graphqlError) {
        // Если GraphQL недоступен, используем mock данные
        if (process.env.NODE_ENV === 'development') {
          console.warn('GraphQL endpoint недоступен, используем mock данные:', graphqlError)
        }
        
        // Имитируем задержку API
        await new Promise(resolve => setTimeout(resolve, 300))
        
        // Фильтруем mock данные по поисковому запросу
        const filteredResults = mockProducts.filter(item =>
          item.name.toLowerCase().includes(variables.search.toLowerCase()) ||
          item.description?.toLowerCase().includes(variables.search.toLowerCase())
        )
        
        // Возвращаем в формате, совместимом с GraphQL ответом
        return {
          data: {
            products: {
              edges: filteredResults
                .filter(item => item.type === 'product')
                .map(product => ({ node: product as any }))
            },
            productCategories: {
              nodes: filteredResults.filter(item => item.type === 'category') as any[]
            }
          },
          source: 'mock'
        }
      }
    },
    onSuccess: (data) => {
      setSearchData(data)
    },
    retry: 1,
  })

  // Мемоизированная обработка результатов поиска (типизировано)
  const processedResults = useMemo(() => {
    if (!searchData?.data) return []
    
    const searchResults: SearchResult[] = []
    const responseData = searchData.data
    
    // Добавляем категории
    if (responseData.productCategories?.nodes) {
      responseData.productCategories.nodes.forEach((category) => {
        searchResults.push({
          id: category.id,
          name: category.name,
          type: 'category',
          slug: category.slug,
          description: category.description,
          image: category.image?.sourceUrl
        })
      })
    }
    
    // Добавляем товары
    if (responseData.products?.edges) {
      responseData.products.edges.forEach((edge) => {
        const product = edge.node
        
        // Используем утилиту для расчета скидки
        const discountPercentage = calculateDiscountPercentage(product)
        
        searchResults.push({
          id: product.id,
          name: product.name,
          type: 'product',
          slug: product.slug,
          sku: product.sku,
          price: cleanPrice(product.price),
          regularPrice: product.__typename === 'SimpleProduct' ? cleanPrice(product.regularPrice) : undefined,
          salePrice: product.__typename === 'SimpleProduct' ? cleanPrice(product.salePrice) : undefined,
          onSale: product.onSale,
          discountPercentage: discountPercentage > 0 ? discountPercentage : undefined,
          description: product.description,
          shortDescription: product.shortDescription,
          image: getProductImageUrl(product)
        })
      })
    }
    
    return searchResults
  }, [searchData])

  // Обновляем результаты при изменении
  useEffect(() => {
    setResults(processedResults)
  }, [processedResults, setResults])

  // Обработка клика вне компонента
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowDropdown(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [setShowDropdown])

  // Очистка таймера при размонтировании
  useEffect(() => {
    return () => {
      if (searchTimeoutRef.current) {
        clearTimeout(searchTimeoutRef.current)
      }
    }
  }, [])

  // Debounced обработка изменений в поле поиска
  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setQuery(value)
    
    // Очищаем предыдущий таймер
    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current)
    }
    
    if (value.length >= 2) {
      // Debounce поиск на 300ms для оптимизации множественных запросов
      searchTimeoutRef.current = setTimeout(() => {
        searchMutation.mutate({
          search: value,
          first: 10
        })
        search(value)
      }, 300)
    } else {
      setResults([])
      setSearchData(null)
      setShowDropdown(false)
    }
  }, [setQuery, search, setResults, setShowDropdown, searchMutation])

  // Обработка фокуса на поле поиска
  const handleInputFocus = useCallback(() => {
    // Показываем dropdown если есть история или есть запрос
    if (clickedHistory.length > 0 || (query && query.length >= 2)) {
      setShowDropdown(true)
    }
    // Если поле пустое но есть история - тоже показываем
    if (!query && clickedHistory.length > 0) {
      setShowDropdown(true)
    }
  }, [clickedHistory.length, setShowDropdown, query])

  // Обработка выбора из истории
  const handleHistorySelect = useCallback((historyItem: SearchResult) => {
    if (historyItem.type === 'product') {
      router.push(`/products/${historyItem.slug}`)
    } else {
      router.push(`/products?category=${historyItem.slug}`)
    }
    setShowDropdown(false)
  }, [router, setShowDropdown])

  // Обработка выбора результата поиска
  const handleResultSelect = useCallback((result: SearchResult) => {
    addToClickedHistory(result) // Добавляем в историю кликнутых товаров
    setShowDropdown(false)

    if (result.type === 'product') {
      router.push(`/products/${result.slug}`)
    } else {
      router.push(`/products?category=${result.slug}`)
    }
  }, [addToClickedHistory, setShowDropdown, router])

  // Обработка "Показать все товары"
  const handleShowAll = useCallback(() => {
    if (query?.trim()) {
      setShowDropdown(false)
      router.push(`/products?search=${encodeURIComponent(query)}`)
    }
  }, [query, setShowDropdown, router])

  // Обработка голосового поиска
  const handleVoiceSearch = useCallback(async () => {
    if (voiceState.isListening) {
      stopListening()
    } else {
      await startListening()
    }
  }, [voiceState.isListening, startListening, stopListening])

  // Обработка нажатия Enter и кнопки "Найти"
  const handleSearch = useCallback(() => {
    if (query?.trim()) {
      setShowDropdown(false)
      router.push(`/products?search=${encodeURIComponent(query)}`)
    }
  }, [query, setShowDropdown, router])

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch()
    }
  }, [handleSearch])

  // Очистка поиска
  const handleClear = useCallback(() => {
    setQuery('')
    setResults([])
    setSearchData(null)
    setShowDropdown(false)
    inputRef.current?.focus()
  }, [setQuery, setResults, setShowDropdown])

  return (
    <div className={clsx("relative w-full max-w-2xl", className)} ref={dropdownRef}>
      {/* Поле поиска */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
        
        <Input
          ref={inputRef}
          type="text"
          value={query || ''}
          onChange={handleInputChange}
          onFocus={handleInputFocus}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className="pl-10 pr-32 py-3 border-vitablue focus:border-vitablue focus:ring-vitablue/20"
        />
        
        {/* Кнопки управления */}
        <div className="absolute right-2 top-1/2 transform -translate-y-1/2 flex items-center gap-1">
          {/* Индикатор загрузки поиска */}
          {searchMutation.isPending && (
            <Loader2 className="h-4 w-4 text-blue-500 animate-spin" />
          )}
          
          {query && !searchMutation.isPending && (
            <Button
              variant="ghost"
              size="sm"
              onClick={handleClear}
              className="h-6 w-6 p-0 hover:bg-gray-100"
            >
              <X className="h-3 w-3" />
            </Button>
          )}
          
          {isSupported && (
            <Button
              variant="ghost"
              size="sm"
              onClick={handleVoiceSearch}
              disabled={voiceState.isProcessing}
              className={clsx(
                "h-6 w-6 p-0",
                voiceState.isListening 
                  ? "text-red-500 hover:bg-red-50" 
                  : "hover:bg-gray-100"
              )}
            >
              {voiceState.isProcessing ? (
                <Loader2 className="h-3 w-3 animate-spin" />
              ) : voiceState.isListening ? (
                <MicOff className="h-3 w-3" />
              ) : (
                <Mic className="h-3 w-3" />
              )}
            </Button>
          )}
          
          {/* Кнопка "Найти" - всегда видимая */}
          <Button
            onClick={handleSearch}
            size="sm"
            disabled={!query || !query.trim()}
            className={clsx(
              "h-7 px-3 text-xs font-medium",
              query && query.trim()
                ? "bg-blue-500 hover:bg-blue-600 text-white"
                : "bg-gray-300 text-gray-500 cursor-not-allowed"
            )}
          >
            Найти
          </Button>
        </div>
      </div>

      {/* Выпадающий список */}
      {showDropdown && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-50 max-h-96 overflow-y-auto">
          {/* История просмотров */}
          {!query && clickedHistory.length > 0 && (
            <SearchHistory
              history={clickedHistory}
              onHistorySelect={handleHistorySelect}
            />
          )}

          {/* Результаты поиска */}
          {query && (
            <div className="p-2">
              {/* Badge для mock данных */}
              {searchData?.source === 'mock' && (
                <div className="mb-3 px-2">
                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-orange-100 text-orange-800">
                    🧪 Mock data
                  </span>
                </div>
              )}
              
              {/* Ошибка GraphQL */}
              {searchMutation.isError && !searchData && (
                <div className="mb-3 px-2">
                  <div className="text-sm text-amber-600 bg-amber-50 p-2 rounded">
                    ⚠️ Сервис временно недоступен
                  </div>
                </div>
              )}
              
              <SearchResults
                results={results}
                loading={searchMutation.isPending}
                error={null} // Не показываем ошибку, так как есть fallback
                onResultSelect={handleResultSelect}
                onShowAll={handleShowAll}
                searchQuery={query}
              />
            </div>
          )}
        </div>
      )}

      {/* Индикатор голосового поиска */}
      {voiceState.isListening && (
        <div className="absolute -bottom-8 left-0 right-0 text-center">
          <div className="inline-flex items-center gap-2 bg-red-50 text-red-600 px-3 py-1 rounded-full text-xs">
            <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
            Слушаю...
          </div>
        </div>
      )}
    </div>
  )
}
