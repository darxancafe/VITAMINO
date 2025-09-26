'use client'

import { History, Package, Tag } from 'lucide-react'
import { SearchResult } from '@/types/search'

interface SearchHistoryProps {
  history: SearchResult[]
  onHistorySelect: (item: SearchResult) => void
}

export const SearchHistory: React.FC<SearchHistoryProps> = ({
  history,
  onHistorySelect
}) => {
  if (history.length === 0) {
    return null
  }

  return (
    <div className="p-2">
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
        <History className="h-4 w-4" />
        <span>Недавно просмотренные</span>
      </div>
      {history.map((item, index) => (
        <button
          key={item.id}
          onClick={() => onHistorySelect(item)}
          className="w-full text-left p-3 hover:bg-gray-50 rounded-md flex items-center gap-3"
        >
          <div className="flex-shrink-0 relative">
            {item.image ? (
              <img
                src={item.image}
                alt={item.name}
                className="h-8 w-8 rounded-sm object-cover"
              />
            ) : (
              <div className="h-8 w-8 rounded-sm bg-gray-100 flex items-center justify-center">
                {item.type === 'product' ? (
                  <Package className="h-4 w-4 text-gray-400" />
                ) : (
                  <Tag className="h-4 w-4 text-gray-400" />
                )}
              </div>
            )}
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="text-sm font-medium text-gray-900 truncate">
              {item.name}
            </div>
            {item.type === 'product' && item.price && (
              <div className="text-xs text-gray-500">
                {item.price}
              </div>
            )}
            {item.type === 'category' && (
              <div className="text-xs text-blue-600">
                Категория
              </div>
            )}
          </div>
        </button>
      ))}
    </div>
  )
}
