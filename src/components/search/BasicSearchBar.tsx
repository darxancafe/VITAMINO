'use client'

import { useState, useRef, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { 
  Search, 
  X,
  Loader2
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface BasicSearchBarProps {
  className?: string
  placeholder?: string
}

export const BasicSearchBar: React.FC<BasicSearchBarProps> = ({ 
  className, 
  placeholder = "Поиск товаров и категорий..." 
}) => {
  const router = useRouter()
  const inputRef = useRef<HTMLInputElement>(null)
  const dropdownRef = useRef<HTMLDivElement>(null)
  
  const [query, setQuery] = useState('')
  const [isSearching, setIsSearching] = useState(false)
  const [showDropdown, setShowDropdown] = useState(false)
  const [results, setResults] = useState<any[]>([])
  const [history, setHistory] = useState<string[]>([])

  // Загружаем историю из localStorage при монтировании
  useEffect(() => {
    const savedHistory = localStorage.getItem('search-history')
    if (savedHistory) {
      try {
        setHistory(JSON.parse(savedHistory))
      } catch (e) {
        console.error('Error parsing search history:', e)
      }
    }
  }, [])

  // Сохраняем историю в localStorage
  const saveToHistory = (searchQuery: string) => {
    const trimmedQuery = searchQuery.trim()
    if (!trimmedQuery) return
    
    const newHistory = [trimmedQuery, ...history.filter(item => item !== trimmedQuery)].slice(0, 5)
    setHistory(newHistory)
    localStorage.setItem('search-history', JSON.stringify(newHistory))
  }

  // Обработка изменений в поле поиска
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setQuery(value)

    if (value.length >= 2) {
      setShowDropdown(true)
      // Здесь можно добавить поиск через API
      setResults([]) // Пока пустые результаты
    } else {
      setResults([])
      setShowDropdown(false)
    }
  }

  // Обработка фокуса на поле поиска
  const handleInputFocus = () => {
    if (history.length > 0) {
      setShowDropdown(true)
    }
  }

  // Обработка выбора элемента из истории
  const handleHistorySelect = (historyItem: string) => {
    setQuery(historyItem)
    setShowDropdown(false)
    // Здесь можно добавить поиск
  }

  // Обработка нажатия Enter
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && query.trim()) {
      saveToHistory(query)
      setShowDropdown(false)
      router.push(`/products?search=${encodeURIComponent(query)}`)
    }
  }

  // Очистка поиска
  const handleClear = () => {
    setQuery('')
    setResults([])
    setShowDropdown(false)
    inputRef.current?.focus()
  }

  // Обработка клика вне компонента
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowDropdown(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <div className={cn("relative w-full max-w-2xl", className)} ref={dropdownRef}>
      {/* Поле поиска */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
        
        <Input
          ref={inputRef}
          type="text"
          value={query}
          onChange={handleInputChange}
          onFocus={handleInputFocus}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className="pl-10 pr-20 py-2"
        />
        
        {/* Кнопки управления */}
        <div className="absolute right-2 top-1/2 transform -translate-y-1/2 flex items-center gap-1">
          {query && (
            <Button
              variant="ghost"
              size="sm"
              onClick={handleClear}
              className="h-6 w-6 p-0 text-gray-500 hover:bg-gray-100"
            >
              <X className="h-3 w-3" />
            </Button>
          )}
        </div>
      </div>

      {/* Выпадающий список */}
      {showDropdown && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-50 max-h-96 overflow-y-auto">
          {/* История поиска */}
          {!query && history.length > 0 && (
            <div className="p-2">
              <h3 className="text-xs font-medium text-gray-500 mb-2">Недавние запросы</h3>
              {history.map((item, index) => (
                <button
                  key={index}
                  onClick={() => handleHistorySelect(item)}
                  className="w-full text-left px-3 py-2 text-sm hover:bg-gray-50 rounded"
                >
                  {item}
                </button>
              ))}
            </div>
          )}

          {/* Результаты поиска */}
          {query && (
            <div className="p-2">
              {isSearching ? (
                <div className="flex items-center justify-center py-4">
                  <Loader2 className="h-4 w-4 animate-spin mr-2" />
                  <span className="text-sm text-gray-500">Поиск...</span>
                </div>
              ) : results.length === 0 ? (
                <div className="p-4 text-center text-gray-500 text-sm">
                  Ничего не найдено
                </div>
              ) : (
                <div className="space-y-1">
                  {results.map((result, index) => (
                    <button
                      key={index}
                      className="w-full text-left p-3 hover:bg-gray-50 rounded"
                    >
                      {result.name}
                    </button>
                  ))}
                </div>
              )}
              
              {/* Кнопка "Показать все товары" */}
              {query && (
                <div className="border-t border-gray-100">
                  <button
                    onClick={() => {
                      saveToHistory(query)
                      setShowDropdown(false)
                      router.push(`/products?search=${encodeURIComponent(query)}`)
                    }}
                    className="w-full p-3 text-left hover:bg-gray-50 transition-colors flex items-center justify-between"
                  >
                    <span className="text-sm font-medium text-gray-700">
                      Показать все товары по запросу "{query}"
                    </span>
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
