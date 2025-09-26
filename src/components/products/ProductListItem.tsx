'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { ShoppingCart, Heart, Package } from 'lucide-react'

interface Product {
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

interface ProductListItemProps {
  product: Product
}

export function ProductListItem({ product }: ProductListItemProps) {
  const discountPercentage = product.onSale && product.regularPrice && product.salePrice 
    ? Math.round(((parseFloat(product.regularPrice.replace(/[^\d.]/g, '')) - parseFloat(product.salePrice.replace(/[^\d.]/g, ''))) / parseFloat(product.regularPrice.replace(/[^\d.]/g, ''))) * 100)
    : 0

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-4">
        <div className="flex gap-4">
          {/* Product Image */}
          <div className="relative w-24 h-24 sm:w-32 sm:h-32 flex-shrink-0">
            <Link href={`/products/${product.slug}`}>
              {product.image?.sourceUrl ? (
                <Image
                  src={product.image.sourceUrl}
                  alt={product.name}
                  fill
                  className="object-cover rounded-lg"
                  sizes="(max-width: 640px) 96px, 128px"
                />
              ) : (
                <div className="w-full h-full bg-gray-100 rounded-lg flex items-center justify-center">
                  <Package className="h-8 w-8 text-gray-400" />
                </div>
              )}
            </Link>
            
            {/* Discount Badge */}
            {product.onSale && discountPercentage > 0 && (
              <Badge className="absolute -top-2 -right-2 bg-red-500 text-white text-xs">
                -{discountPercentage}%
              </Badge>
            )}
          </div>

          {/* Product Info */}
          <div className="flex-1 min-w-0">
            <div className="flex flex-col sm:flex-row sm:justify-between gap-2">
              <div className="flex-1 min-w-0">
                <Link 
                  href={`/products/${product.slug}`}
                  className="block"
                >
                  <h3 className="font-semibold text-gray-900 hover:text-blue-600 transition-colors line-clamp-2 mb-2">
                    {product.name}
                  </h3>
                </Link>

                {/* Categories */}
                {product.productCategories?.nodes && product.productCategories.nodes.length > 0 && (
                  <div className="flex flex-wrap gap-1 mb-2">
                    {product.productCategories.nodes.slice(0, 2).map((category) => (
                      <Link
                        key={category.slug}
                        href={`/products?category=${category.slug}`}
                      >
                        <Badge variant="secondary" className="text-xs hover:bg-gray-200">
                          {category.name}
                        </Badge>
                      </Link>
                    ))}
                  </div>
                )}

                {/* Short Description */}
                {product.shortDescription && (
                  <p className="text-sm text-gray-600 line-clamp-2 mb-3">
                    {product.shortDescription.replace(/<[^>]*>/g, '')}
                  </p>
                )}

                {/* Price */}
                <div className="flex items-center gap-2 mb-3">
                  {product.onSale && product.salePrice ? (
                    <>
                      <span className="text-lg font-bold text-green-600">
                        {product.salePrice.replace(/&nbsp;/g, ' ')}
                      </span>
                      <span className="text-sm text-gray-500 line-through">
                        {product.regularPrice?.replace(/&nbsp;/g, ' ')}
                      </span>
                    </>
                  ) : (
                    <span className="text-lg font-bold text-gray-900">
                      {product.price.replace(/&nbsp;/g, ' ')}
                    </span>
                  )}
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col gap-2 sm:items-end">
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" className="flex items-center gap-1">
                    <Heart className="h-4 w-4" />
                    <span className="hidden sm:inline">В избранное</span>
                  </Button>
                  <Button size="sm" className="flex items-center gap-1">
                    <ShoppingCart className="h-4 w-4" />
                    <span className="hidden sm:inline">В корзину</span>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
