'use client'

import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { ChevronLeft, ChevronRight, MoreHorizontal } from 'lucide-react'

interface ProductPaginationProps {
  currentPage: number
  totalPages: number
  hasNextPage: boolean
  hasPreviousPage: boolean
  onPageChange: (page: number) => void
}

export function ProductPagination({
  currentPage,
  totalPages,
  hasNextPage,
  hasPreviousPage,
  onPageChange,
}: ProductPaginationProps) {
  if (totalPages <= 1) return null

  // Генерируем номера страниц для отображения
  const getPageNumbers = () => {
    const delta = 2 // Количество страниц показать с каждой стороны от текущей
    const range = []
    const rangeWithDots = []

    for (
      let i = Math.max(2, currentPage - delta);
      i <= Math.min(totalPages - 1, currentPage + delta);
      i++
    ) {
      range.push(i)
    }

    if (currentPage - delta > 2) {
      rangeWithDots.push(1, '...')
    } else {
      rangeWithDots.push(1)
    }

    rangeWithDots.push(...range)

    if (currentPage + delta < totalPages - 1) {
      rangeWithDots.push('...', totalPages)
    } else {
      rangeWithDots.push(totalPages)
    }

    return rangeWithDots
  }

  const pageNumbers = getPageNumbers()

  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Page Info */}
          <div className="text-sm text-gray-600">
            Страница {currentPage} из {totalPages}
          </div>

          {/* Pagination Controls */}
          <div className="flex items-center gap-1">
            {/* Previous Button */}
            <Button
              variant="outline"
              size="sm"
              onClick={() => onPageChange(currentPage - 1)}
              disabled={!hasPreviousPage}
              className="flex items-center gap-1"
            >
              <ChevronLeft className="h-4 w-4" />
              <span className="hidden sm:inline">Назад</span>
            </Button>

            {/* Page Numbers */}
            <div className="hidden sm:flex items-center gap-1">
              {pageNumbers.map((pageNumber, index) => {
                if (pageNumber === '...') {
                  return (
                    <div key={`dots-${index}`} className="px-2">
                      <MoreHorizontal className="h-4 w-4 text-gray-400" />
                    </div>
                  )
                }

                const page = pageNumber as number
                const isCurrentPage = page === currentPage

                return (
                  <Button
                    key={page}
                    variant={isCurrentPage ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => onPageChange(page)}
                    className="w-9 h-9"
                  >
                    {page}
                  </Button>
                )
              })}
            </div>

            {/* Mobile Page Input */}
            <div className="sm:hidden flex items-center gap-2">
              <input
                type="number"
                min={1}
                max={totalPages}
                value={currentPage}
                onChange={(e) => {
                  const page = parseInt(e.target.value)
                  if (page >= 1 && page <= totalPages) {
                    onPageChange(page)
                  }
                }}
                className="w-16 px-2 py-1 text-center border rounded text-sm"
              />
              <span className="text-sm text-gray-600">/ {totalPages}</span>
            </div>

            {/* Next Button */}
            <Button
              variant="outline"
              size="sm"
              onClick={() => onPageChange(currentPage + 1)}
              disabled={!hasNextPage}
              className="flex items-center gap-1"
            >
              <span className="hidden sm:inline">Вперед</span>
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
