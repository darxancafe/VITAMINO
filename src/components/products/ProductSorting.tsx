'use client'

import { Button } from '@/components/ui/button'
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu'
import { ArrowUpDown, Check } from 'lucide-react'

interface ProductSortingProps {
  currentSort: string
  onSortChange: (sort: string) => void
}

const sortOptions = [
  { value: 'DATE', label: 'По дате добавления' },
  { value: 'TITLE', label: 'По названию (А-Я)' },
  { value: 'TITLE_DESC', label: 'По названию (Я-А)' },
  { value: 'PRICE', label: 'По цене (возрастание)' },
  { value: 'PRICE_DESC', label: 'По цене (убывание)' },
  { value: 'POPULARITY', label: 'По популярности' },
  { value: 'RATING', label: 'По рейтингу' },
]

export function ProductSorting({ currentSort, onSortChange }: ProductSortingProps) {
  const currentOption = sortOptions.find(option => option.value === currentSort)

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="sm" className="flex items-center gap-2">
          <ArrowUpDown className="h-4 w-4" />
          <span className="hidden sm:inline">
            {currentOption?.label || 'Сортировка'}
          </span>
          <span className="sm:hidden">Сортировка</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48">
        {sortOptions.map((option) => (
          <DropdownMenuItem
            key={option.value}
            onClick={() => onSortChange(option.value)}
            className="flex items-center justify-between cursor-pointer"
          >
            <span>{option.label}</span>
            {currentSort === option.value && (
              <Check className="h-4 w-4 text-green-600" />
            )}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
