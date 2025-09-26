'use client'

import { ProductCard } from '@/components/ProductCard'
import { ProductListItem } from './ProductListItem'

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

interface ProductGridProps {
  products: Product[]
  viewMode: 'grid' | 'list'
}

export function ProductGrid({ products, viewMode }: ProductGridProps) {
  if (viewMode === 'list') {
    return (
      <div className="space-y-4">
        {products.map((product) => (
          <ProductListItem
            key={product.node.id}
            product={product.node}
          />
        ))}
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {products.map((product) => (
        <ProductCard
          key={product.node.id}
          product={product.node}
        />
      ))}
    </div>
  )
}
