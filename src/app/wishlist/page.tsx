'use client';

import { useWishlistStore } from '@/store/wishlist';
import { useCartStore } from '@/store/cart';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { 
  Heart, 
  Trash2, 
  ShoppingCart,
  Plus,
  ArrowLeft
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function WishlistPage() {
  const { 
    items, 
    removeItem, 
    clearWishlist, 
    getTotalItems
  } = useWishlistStore();

  const { addItem } = useCartStore();

  const totalItems = getTotalItems();

  const handleAddToCart = (item: { id: string; name: string; price: number; image?: string; description?: string }) => {
    addItem({
      id: item.id,
      name: item.name,
      price: item.price,
      image: item.image,
      description: item.description,
    });
    toast.success(`Товар ${item.name} добавлен в корзину!`, {
      duration: 3000,
    });
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12">
                <Heart className="h-16 w-16 text-gray-300 mb-4" />
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  Список желаний пуст
                </h2>
                <p className="text-gray-600 mb-6 text-center">
                  Добавьте товары в избранное, чтобы не потерять их
                </p>
                <Button asChild>
                  <Link href="/products">
                    Перейти к товарам
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="flex items-center gap-4 mb-8">
            <Button variant="outline" size="icon" asChild>
              <Link href="/products">
                <ArrowLeft className="h-4 w-4" />
              </Link>
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Список желаний
              </h1>
              <p className="text-gray-600">
                {totalItems} товаров в избранном
              </p>
            </div>
          </div>

          {/* Wishlist Items */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {items.map((item) => (
              <Card key={item.id} className="group hover:shadow-lg transition-all duration-200">
                <CardHeader className="p-0">
                  <div className="relative aspect-square overflow-hidden rounded-t-lg">
                    {item.image ? (
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                        <Heart className="h-16 w-16 text-gray-400" />
                      </div>
                    )}
                    
                    <div className="absolute top-3 right-3">
                      <Button
                        size="icon"
                        variant="secondary"
                        className="h-8 w-8 text-vitacrimson bg-vitacrimson-50 hover:bg-vitacrimson-100"
                        onClick={() => removeItem(item.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent className="p-4">
                  <h3 className="font-semibold line-clamp-2 mb-2 group-hover:text-primary transition-colors">
                    {item.name}
                  </h3>
                  
                  {item.description && (
                    <p className="text-sm text-gray-600 line-clamp-3 mb-3">
                      {item.description}
                    </p>
                  )}
                  
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-lg font-bold text-primary">
                      {(item.price || 0).toLocaleString()} сум
                    </span>
                  </div>
                  
                  <Button 
                    className="w-full" 
                    onClick={() => handleAddToCart(item)}
                  >
                    <ShoppingCart className="h-4 w-4 mr-2" />
                    В корзину
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Actions */}
          {items.length > 0 && (
            <div className="mt-12">
              <Card>
                <CardContent className="p-6">
                  <div className="flex flex-col sm:flex-row gap-4 justify-between items-center">
                    <div className="text-center sm:text-left">
                      <h3 className="text-lg font-semibold text-gray-900 mb-1">
                        {totalItems} товаров в избранном
                      </h3>
                      <p className="text-gray-600">
                        Добавьте товары в корзину для покупки
                      </p>
                    </div>
                    
                    <div className="flex gap-3">
                      <Button 
                        variant="outline" 
                        onClick={clearWishlist}
                        className="flex items-center gap-2"
                      >
                        <Trash2 className="h-4 w-4" />
                        Очистить список
                      </Button>
                      
                      <Button asChild>
                        <Link href="/products" className="flex items-center gap-2">
                          <Plus className="h-4 w-4" />
                          Добавить еще
                        </Link>
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
