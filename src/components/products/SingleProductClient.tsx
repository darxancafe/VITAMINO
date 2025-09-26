'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  ArrowLeft, 
  ShoppingCart, 
  Heart, 
  Share2, 
  Package, 
  Shield, 
  Truck,
  Star,
  Plus,
  Minus,
  Check
} from 'lucide-react'

interface Product {
  id: string
  name: string
  slug: string
  sku: string
  price: string
  regularPrice?: string
  salePrice?: string
  onSale: boolean
  description: string
  shortDescription: string
  stockStatus: string
  stockQuantity?: number
  images: Array<{
    id: string
    sourceUrl: string
    altText: string
  }>
  categories: Array<{
    id: string
    name: string
    slug: string
  }>
  attributes: Array<{
    id: string
    name: string
    options: string[]
  }>
}

interface SingleProductClientProps {
  product: Product
  relatedProducts: Product[]
}

export function SingleProductClient({ product, relatedProducts }: SingleProductClientProps) {
  const router = useRouter()
  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [addedToCart, setAddedToCart] = useState(false)
  const [addedToWishlist, setAddedToWishlist] = useState(false)

  // Вычисляем процент скидки
  const discountPercentage = product.onSale && product.regularPrice && product.salePrice 
    ? Math.round(((parseFloat(product.regularPrice.replace(/[^\d.]/g, '')) - parseFloat(product.salePrice.replace(/[^\d.]/g, ''))) / parseFloat(product.regularPrice.replace(/[^\d.]/g, ''))) * 100)
    : 0

  // Обработчики
  const handleAddToCart = () => {
    setAddedToCart(true)
    setTimeout(() => setAddedToCart(false), 2000)
  }

  const handleAddToWishlist = () => {
    setAddedToWishlist(true)
    setTimeout(() => setAddedToWishlist(false), 2000)
  }

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: product.name,
          text: product.shortDescription,
          url: window.location.href,
        })
      } catch (error) {
        console.log('Sharing failed:', error)
      }
    } else {
      // Fallback - копирование в буфер обмена
      navigator.clipboard.writeText(window.location.href)
    }
  }

  return (
    <div className="container mx-auto px-4 py-6">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-600 mb-6">
        <Link href="/" className="hover:text-gray-900">Главная</Link>
        <span>/</span>
        <Link href="/products" className="hover:text-gray-900">Товары</Link>
        <span>/</span>
        {product.categories[0] && (
          <>
            <Link 
              href={`/products?category=${product.categories[0].slug}`}
              className="hover:text-gray-900"
            >
              {product.categories[0].name}
            </Link>
            <span>/</span>
          </>
        )}
        <span className="text-gray-900">{product.name}</span>
      </div>

      {/* Back Button */}
      <Button 
        variant="ghost" 
        onClick={() => router.back()}
        className="mb-6 flex items-center gap-2"
      >
        <ArrowLeft className="h-4 w-4" />
        Назад
      </Button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        {/* Product Gallery */}
        <div className="space-y-4">
          {/* Main Image */}
          <div className="relative aspect-square bg-white rounded-lg overflow-hidden border">
            {product.images[selectedImage] ? (
              <Image
                src={product.images[selectedImage].sourceUrl}
                alt={product.images[selectedImage].altText}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-gray-100">
                <Package className="h-24 w-24 text-gray-400" />
              </div>
            )}
            
            {/* Discount Badge */}
            {product.onSale && discountPercentage > 0 && (
              <Badge className="absolute top-4 left-4 bg-red-500 text-white text-lg px-3 py-1">
                -{discountPercentage}%
              </Badge>
            )}
          </div>

          {/* Thumbnail Gallery */}
          {product.images.length > 1 && (
            <div className="flex gap-2 overflow-x-auto">
              {product.images.map((image, index) => (
                <button
                  key={image.id}
                  onClick={() => setSelectedImage(index)}
                  className={`relative w-20 h-20 rounded-md overflow-hidden border-2 flex-shrink-0 ${
                    selectedImage === index ? 'border-blue-500' : 'border-gray-200'
                  }`}
                >
                  <Image
                    src={image.sourceUrl}
                    alt={image.altText}
                    fill
                    className="object-cover"
                    sizes="80px"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          {/* Title and SKU */}
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              {product.name}
            </h1>
            <p className="text-sm text-gray-500">
              Артикул: {product.sku}
            </p>
          </div>

          {/* Categories */}
          <div className="flex flex-wrap gap-2">
            {product.categories.map((category) => (
              <Link key={category.id} href={`/products?category=${category.slug}`}>
                <Badge variant="secondary" className="hover:bg-gray-200">
                  {category.name}
                </Badge>
              </Link>
            ))}
          </div>

          {/* Price */}
          <div className="space-y-2">
            {product.onSale && product.salePrice ? (
              <div className="flex items-center gap-3">
                <span className="text-3xl font-bold text-green-600">
                  {product.salePrice.replace(/&nbsp;/g, ' ')}
                </span>
                <span className="text-xl text-gray-500 line-through">
                  {product.regularPrice?.replace(/&nbsp;/g, ' ')}
                </span>
              </div>
            ) : (
              <span className="text-3xl font-bold text-gray-900">
                {product.price.replace(/&nbsp;/g, ' ')}
              </span>
            )}
            <p className="text-sm text-gray-600">
              Цена указана за упаковку
            </p>
          </div>

          {/* Stock Status */}
          <div className="flex items-center gap-2">
            {product.stockStatus === 'IN_STOCK' ? (
              <>
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-green-700 font-medium">В наличии</span>
                {product.stockQuantity && (
                  <span className="text-gray-500">({product.stockQuantity} шт.)</span>
                )}
              </>
            ) : (
              <>
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <span className="text-red-700 font-medium">Нет в наличии</span>
              </>
            )}
          </div>

          {/* Short Description */}
          <p className="text-gray-700 leading-relaxed">
            {product.shortDescription}
          </p>

          {/* Attributes */}
          {product.attributes.length > 0 && (
            <div className="space-y-3">
              {product.attributes.map((attribute) => (
                <div key={attribute.id}>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">
                    {attribute.name}:
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {attribute.options.map((option) => (
                      <Badge key={option} variant="outline">
                        {option}
                      </Badge>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Quantity Selector */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">
              Количество:
            </label>
            <div className="flex items-center gap-3">
              <div className="flex items-center border rounded-md">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={quantity <= 1}
                  className="rounded-r-none"
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <div className="w-16 text-center py-2 border-x">
                  {quantity}
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setQuantity(quantity + 1)}
                  disabled={product.stockQuantity ? quantity >= product.stockQuantity : false}
                  className="rounded-l-none"
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
              <span className="text-sm text-gray-500">
                шт. в наличии: {product.stockQuantity || 0}
              </span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3">
            <Button
              size="lg"
              onClick={handleAddToCart}
              disabled={product.stockStatus !== 'IN_STOCK'}
              className="w-full flex items-center gap-2"
            >
              {addedToCart ? (
                <>
                  <Check className="h-5 w-5" />
                  Добавлено в корзину!
                </>
              ) : (
                <>
                  <ShoppingCart className="h-5 w-5" />
                  Добавить в корзину
                </>
              )}
            </Button>

            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={handleAddToWishlist}
                className="flex-1 flex items-center gap-2"
              >
                {addedToWishlist ? (
                  <>
                    <Check className="h-4 w-4" />
                    В избранном!
                  </>
                ) : (
                  <>
                    <Heart className="h-4 w-4" />
                    В избранное
                  </>
                )}
              </Button>
              
              <Button
                variant="outline"
                onClick={handleShare}
                className="flex items-center gap-2"
              >
                <Share2 className="h-4 w-4" />
                Поделиться
              </Button>
            </div>
          </div>

          {/* Trust Indicators */}
          <div className="grid grid-cols-3 gap-4 pt-6 border-t">
            <div className="text-center">
              <Shield className="h-8 w-8 mx-auto text-green-600 mb-2" />
              <div className="text-xs font-medium">Гарантия качества</div>
            </div>
            <div className="text-center">
              <Truck className="h-8 w-8 mx-auto text-blue-600 mb-2" />
              <div className="text-xs font-medium">Быстрая доставка</div>
            </div>
            <div className="text-center">
              <Star className="h-8 w-8 mx-auto text-yellow-600 mb-2" />
              <div className="text-xs font-medium">Высокий рейтинг</div>
            </div>
          </div>
        </div>
      </div>

      {/* Product Details Tabs */}
      <div className="mb-12">
        <Tabs defaultValue="description" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="description">Описание</TabsTrigger>
            <TabsTrigger value="specifications">Характеристики</TabsTrigger>
            <TabsTrigger value="reviews">Отзывы</TabsTrigger>
          </TabsList>
          
          <TabsContent value="description" className="mt-6">
            <Card>
              <CardContent className="p-6">
                <div 
                  className="prose max-w-none"
                  dangerouslySetInnerHTML={{ __html: product.description }}
                />
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="specifications" className="mt-6">
            <Card>
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">Основная информация</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Артикул:</span>
                          <span className="font-medium">{product.sku}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Статус:</span>
                          <span className="font-medium">
                            {product.stockStatus === 'IN_STOCK' ? 'В наличии' : 'Нет в наличии'}
                          </span>
                        </div>
                        {product.stockQuantity && (
                          <div className="flex justify-between">
                            <span className="text-gray-600">Количество:</span>
                            <span className="font-medium">{product.stockQuantity} шт.</span>
                          </div>
                        )}
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">Характеристики</h4>
                      <div className="space-y-2 text-sm">
                        {product.attributes.map((attribute) => (
                          <div key={attribute.id} className="flex justify-between">
                            <span className="text-gray-600">{attribute.name}:</span>
                            <span className="font-medium">{attribute.options.join(', ')}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="reviews" className="mt-6">
            <Card>
              <CardContent className="p-6">
                <div className="text-center py-12">
                  <Star className="h-16 w-16 mx-auto text-gray-400 mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    Отзывы скоро появятся
                  </h3>
                  <p className="text-gray-600">
                    Система отзывов находится в разработке
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Похожие товары
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {relatedProducts.map((relatedProduct) => (
              <Card key={relatedProduct.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <Link href={`/products/${relatedProduct.slug}`}>
                    <div className="relative aspect-square mb-3">
                      {relatedProduct.images[0] ? (
                        <Image
                          src={relatedProduct.images[0].sourceUrl}
                          alt={relatedProduct.images[0].altText}
                          fill
                          className="object-cover rounded-md"
                          sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, 25vw"
                        />
                      ) : (
                        <div className="w-full h-full bg-gray-100 rounded-md flex items-center justify-center">
                          <Package className="h-8 w-8 text-gray-400" />
                        </div>
                      )}
                    </div>
                    
                    <h3 className="font-medium text-gray-900 line-clamp-2 mb-2">
                      {relatedProduct.name}
                    </h3>
                    
                    <div className="text-lg font-bold text-gray-900">
                      {relatedProduct.onSale && relatedProduct.salePrice 
                        ? relatedProduct.salePrice.replace(/&nbsp;/g, ' ')
                        : relatedProduct.price.replace(/&nbsp;/g, ' ')
                      }
                    </div>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
