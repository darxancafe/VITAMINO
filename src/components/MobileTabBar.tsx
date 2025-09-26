'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Badge } from '@/components/ui/badge';
import { ProfileDrawer } from './ProfileDrawer';
import { 
  Home, 
  Menu, 
  Heart, 
  ShoppingCart, 
  User,
  Package,
  Star,
  Settings,
  HelpCircle
} from 'lucide-react';

export function MobileTabBar() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const isActive = (path: string) => pathname === path;

  const navigationItems = [
    { name: 'Главная', href: '/', icon: Home },
    { name: 'Меню', href: '#', icon: Menu, isMenu: true },
    { name: 'Избранное', href: '/wishlist', icon: Heart, isWishlist: true },
    { name: 'Корзина', href: '#', icon: ShoppingCart, isCart: true },
    { name: 'Профиль', href: '#', icon: User, isProfile: true },
  ];

  const menuItems = [
    { name: 'Каталог товаров', href: '/products', icon: Package },
    { name: 'Новинки', href: '/', icon: Star },
    { name: 'Настройки', href: '/settings', icon: Settings },
    { name: 'Помощь', href: '/help', icon: HelpCircle },
  ];

  return (
    <>
      {/* TabBar */}
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 md:hidden">
        <div className="flex items-center justify-around py-2">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isItemActive = isActive(item.href);
            
            if (item.isMenu) {
              return (
                <Sheet key={item.name} open={isMenuOpen} onOpenChange={setIsMenuOpen}>
                  <SheetTrigger asChild>
                    <Button
                      variant="ghost"
                      size="sm"
                      className={`flex flex-col items-center gap-1 h-auto py-2 px-3 ${
                        isItemActive ? 'text-vitacrimson' : 'text-gray-600'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                      <span className="text-xs">{item.name}</span>
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="left" className="w-80">
                    <SheetHeader>
                      <SheetTitle className="flex items-center gap-2">
                        <Menu className="h-5 w-5" />
                        Меню навигации
                      </SheetTitle>
                    </SheetHeader>
                    <div className="mt-6 space-y-2">
                      {menuItems.map((menuItem) => {
                        const MenuIcon = menuItem.icon;
                        return (
                          <Button
                            key={menuItem.name}
                            variant="ghost"
                            className="w-full justify-start gap-3 h-12"
                            asChild
                            onClick={() => setIsMenuOpen(false)}
                          >
                            <Link href={menuItem.href}>
                              <MenuIcon className="h-5 w-5" />
                              {menuItem.name}
                            </Link>
                          </Button>
                        );
                      })}
                    </div>
                  </SheetContent>
                </Sheet>
              );
            }

            if (item.isWishlist) {
              return (
                <Button
                  key={item.name}
                  variant="ghost"
                  size="sm"
                  className={`flex flex-col items-center gap-1 h-auto py-2 px-3 ${
                    isItemActive ? 'text-vitacrimson' : 'text-gray-600'
                  }`}
                  asChild
                >
                  <Link href={item.href}>
                    <div className="relative">
                      <Icon className="h-5 w-5" />
                      <Badge 
                        variant="destructive" 
                        className="absolute -top-2 -right-2 h-4 w-4 flex items-center justify-center p-0 text-xs"
                      >
                        0
                      </Badge>
                    </div>
                    <span className="text-xs">{item.name}</span>
                  </Link>
                </Button>
              );
            }

            if (item.isCart) {
              return (
                <div key={item.name} className="flex flex-col items-center gap-1">
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="flex flex-col items-center gap-1 h-auto py-2 px-3 text-gray-600"
                    onClick={() => {
                      // Открываем корзину через глобальное состояние
                      const event = new CustomEvent('openCart');
                      window.dispatchEvent(event);
                    }}
                  >
                    <div className="relative">
                      <ShoppingCart className="h-5 w-5" />
                      <Badge 
                        variant="destructive" 
                        className="absolute -top-2 -right-2 h-4 w-4 flex items-center justify-center p-0 text-xs"
                      >
                        0
                      </Badge>
                    </div>
                    <span className="text-xs">Корзина</span>
                  </Button>
                </div>
              );
            }

            if (item.isProfile) {
              return (
                <ProfileDrawer key={item.name}>
                  <Button
                    variant="ghost"
                    size="sm"
                    className={`flex flex-col items-center gap-1 h-auto py-2 px-3 ${
                      isItemActive ? 'text-vitacrimson' : 'text-gray-600'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                    <span className="text-xs">{item.name}</span>
                  </Button>
                </ProfileDrawer>
              );
            }

            return (
              <Button
                key={item.name}
                variant="ghost"
                size="sm"
                className={`flex flex-col items-center gap-1 h-auto py-2 px-3 ${
                  isItemActive ? 'text-vitacrimson' : 'text-gray-600'
                }`}
                asChild
              >
                <Link href={item.href}>
                  <Icon className="h-5 w-5" />
                  <span className="text-xs">{item.name}</span>
                </Link>
              </Button>
            );
          })}
        </div>
      </div>

      {/* Отступ снизу для контента */}
      <div className="h-16 md:hidden" />
    </>
  );
}
