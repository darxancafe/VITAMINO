import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Package, Heart } from 'lucide-react';

/* eslint-disable @typescript-eslint/no-explicit-any */
interface ServerProductCardProps {
  product: any;
}

export function ServerProductCard({ product }: ServerProductCardProps) {
  const mainImage = product.images?.nodes?.[0];
  const price = product.onSale && product.salePrice ? product.salePrice : product.price;
  const regularPrice = product.regularPrice;
  const discountPercentage = product.onSale && regularPrice && price 
    ? Math.round(((parseFloat(regularPrice) - parseFloat(price)) / parseFloat(regularPrice)) * 100)
    : 0;

  return (
    <div className="group hover:shadow-lg transition-all duration-300 cursor-pointer border rounded-lg overflow-hidden bg-white">
      <div className="relative aspect-square overflow-hidden">
        {mainImage ? (
          <Image
            src={mainImage.sourceUrl}
            alt={mainImage.altText || product.name}
            fill
            className="object-cover"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
            <Package className="h-12 w-12 text-gray-400" />
          </div>
        )}
        
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {product.onSale && (
            <Badge className="bg-vitacrimson text-white font-semibold text-xs">
              -{discountPercentage}%
            </Badge>
          )}
        </div>
        
        <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md">
            <Heart className="h-4 w-4 text-gray-600" />
          </div>
        </div>
      </div>
      
      <div className="p-4">
        <h3 className="font-semibold line-clamp-2 mb-2 group-hover:text-primary transition-colors">
          {product.name}
        </h3>
        
        {product.shortDescription && (
          <p className="text-sm text-gray-600 line-clamp-2 mb-3">
            {product.shortDescription}
          </p>
        )}
        
        <div className="flex items-center gap-2 mb-3">
          <span className="text-lg font-bold text-primary">{price} сум</span>
          {product.onSale && regularPrice !== price && (
            <span className="text-sm text-gray-500 line-through">{regularPrice} сум</span>
          )}
        </div>
        
        <div className="flex items-center justify-between text-sm">
          <Badge 
            variant={product.stockStatus === 'IN_STOCK' ? 'default' : 'destructive'}
            className="text-xs"
          >
            {product.stockStatus === 'IN_STOCK' ? 'В наличии' : 'Нет в наличии'}
          </Badge>
          {product.stockQuantity && (
            <span className="text-gray-600">Остаток: {product.stockQuantity}</span>
          )}
        </div>
      </div>
    </div>
  );
}
