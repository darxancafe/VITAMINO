'use client';

import { useState, useEffect } from 'react';
import { useCartStore } from '@/store/cart';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle, DrawerTrigger } from '@/components/ui/drawer';
import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  Plus, 
  Minus, 
  Trash2, 
  ShoppingBag,
  X
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export function MiniCart() {
  const { 
    items, 
    isOpen,
    removeItem, 
    updateQuantity, 
    clearCart, 
    getTotalPrice, 
    getTotalItems,
    openCart,
    closeCart
  } = useCartStore();

  const [totalPrice, setTotalPrice] = useState(0);
  const [totalItems, setTotalItems] = useState(0);
  const [isClient, setIsClient] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsClient(true);
    const price = getTotalPrice();
    const items = getTotalItems();
    setTotalPrice(price || 0);
    setTotalItems(items || 0);
    
    // Определяем мобильное устройство
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    // Слушатель для открытия корзины из TabBar
    const handleOpenCart = () => {
      openCart();
    };
    
    window.addEventListener('openCart', handleOpenCart);
    
    return () => {
      window.removeEventListener('resize', checkMobile);
      window.removeEventListener('openCart', handleOpenCart);
    };
  }, [getTotalPrice, getTotalItems, items, openCart]);

  const handleQuantityChange = (id: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      const item = items.find(item => item.id === id);
      removeItem(id);
      if (item) {
        toast.error(`Товар ${item.name} удален из корзины!`, {
          duration: 3000,
        });
      }
    } else {
      updateQuantity(id, newQuantity);
    }
  };

  // Общий контент корзины
  const cartContent = (
    <div className="flex flex-col h-full">
      {items.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center text-center py-12">
          <ShoppingBag className="h-16 w-16 text-gray-300 mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Корзина пуста
          </h3>
          <p className="text-gray-600 mb-6">
            Добавьте товары, чтобы начать покупки
          </p>
          <Button onClick={() => closeCart()} asChild>
            <Link href="/products">
              Перейти к товарам
            </Link>
          </Button>
        </div>
      ) : (
        <>
          <ScrollArea className="h-[400px] -mx-6 px-6">
            <div className="space-y-4 py-4">
              {items.map((item) => (
                <div key={item.id} className="flex gap-4 p-4 border rounded-lg">
                  <div className="relative w-16 h-16 flex-shrink-0">
                    {item.image ? (
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover rounded"
                      />
                    ) : (
                      <div className="w-full h-full bg-gray-200 rounded flex items-center justify-center">
                        <ShoppingBag className="h-6 w-6 text-gray-400" />
                      </div>
                    )}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-sm line-clamp-2 mb-1">
                      {item.name}
                    </h4>
                    <p className="text-sm text-gray-600 mb-2">
                      {(item.price || 0).toLocaleString()} UZS
                    </p>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                        >
                          <Minus className="h-3 w-3" />
                        </Button>
                        
                        <span className="text-sm font-medium w-8 text-center">
                          {item.quantity}
                        </span>
                        
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                        >
                          <Plus className="h-3 w-3" />
                        </Button>
                      </div>
                      
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-vitacrimson hover:text-vitacrimson-700"
                        onClick={() => removeItem(item.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
          
          {/* Блок "Итого" */}
          <div className={`bg-white pt-8 pb-8 ${!isMobile ? 'border-t mt-auto' : ''}`}>
            <div className="space-y-4">
              <div className="flex items-center justify-between text-lg font-semibold">
                <span>Итого:</span>
                <span>{(totalPrice || 0).toLocaleString()} UZS</span>
              </div>
              
              <div className="flex gap-2">
                <Button 
                  variant="outline" 
                  className="flex-1"
                  onClick={() => {
                    clearCart();
                    toast.error('Корзина очищена', {
                      description: 'Все товары удалены из корзины',
                      duration: 3000,
                    });
                  }}
                >
                  <X className="h-4 w-4 mr-2" />
                  Очистить
                </Button>
                
                <Button 
                  className="flex-1"
                  onClick={() => closeCart()}
                  asChild
                >
                  <Link href="/checkout">
                    Оформить заказ
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );

  const triggerButton = (
    <Button 
      variant="ghost" 
      className="flex flex-col items-center gap-1 p-2 h-auto border-0 hover:bg-gray-50 group"
    >
      <div className="relative">
        <ShoppingBag
          size={24} 
          strokeWidth={2} 
          style={{ width: '24px', height: '24px' }}
          className="text-black transition-colors group-hover:text-[#265bf6]"
        />
        {isClient && totalItems > 0 && (
            <Badge 
              variant="vitacrimson"
              className="absolute -top-2 -right-3 h-4 w-4 flex items-center justify-center p-0 text-[10px]"
            >
            {totalItems}
          </Badge>
        )}
      </div>
      <span className="text-xs text-center text-black group-hover:text-[#265bf6] transition-colors">Корзина</span>
    </Button>
  );


  const headerContent = (
    <div className="flex items-center gap-2">
      <span>Корзина</span>
    </div>
  );

  // Для мобильных устройств используем Drawer
  if (isClient && isMobile) {
    return (
      <Drawer open={isOpen} onOpenChange={(open) => open ? openCart() : closeCart()}>
        <DrawerTrigger asChild>
          {triggerButton}
        </DrawerTrigger>
        <DrawerContent className="max-h-[85vh] drawer-custom-radius">
          <DrawerHeader className="pb-4">
            <DrawerTitle>
              {headerContent}
            </DrawerTitle>
          </DrawerHeader>
          <div className="px-4 pb-4">
            {cartContent}
          </div>
        </DrawerContent>
      </Drawer>
    );
  }

  // Для десктопа используем Sheet
  return (
    <Sheet open={isOpen} onOpenChange={(open) => open ? openCart() : closeCart()}>
      <SheetTrigger asChild>
        {triggerButton}
      </SheetTrigger>
      <SheetContent className="w-[400px] sm:w-[540px]">
        <SheetHeader>
          <SheetTitle>
            {headerContent}
          </SheetTitle>
        </SheetHeader>
        {cartContent}
      </SheetContent>
    </Sheet>
  );
}

// Экспортируем CartContent для использования в TabBar
export { MiniCart as CartContent };
