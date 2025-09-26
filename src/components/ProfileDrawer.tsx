'use client';

import { useState } from 'react';
import { useUser, useClerk } from '@clerk/nextjs';
import { Button } from '@/components/ui/button';
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle, DrawerTrigger } from '@/components/ui/drawer';
import { 
  User, 
  LogOut, 
  Settings, 
  Package,
  Star,
  HelpCircle,
  ChevronRight,
  ShoppingBag
} from 'lucide-react';
import Link from 'next/link';
import { AuthTabs } from './AuthTabs';
import { useTelegramUser } from '@/hooks/useTelegramUser';

interface ProfileDrawerProps {
  children: React.ReactNode;
}

export function ProfileDrawer({ children }: ProfileDrawerProps) {
  const { isSignedIn, user } = useUser();
  const { signOut } = useClerk();
  const { user: telegramUser, isSignedIn: isTelegramSignedIn, signOut: telegramSignOut } = useTelegramUser();
  const [isOpen, setIsOpen] = useState(false);

  const handleSignOut = () => {
    signOut();
    setIsOpen(false);
  };

  const handleTelegramSignOut = () => {
    telegramSignOut();
    setIsOpen(false);
  };

  const menuItems = [
    { name: 'Каталог товаров', href: '/products', icon: Package },
    { name: 'Мои заказы', href: '/orders', icon: ShoppingBag },
    { name: 'Новинки', href: '/', icon: Star },
    { name: 'Настройки', href: '/settings', icon: Settings },
    { name: 'Помощь', href: '/help', icon: HelpCircle },
  ];

  if (!isSignedIn && !isTelegramSignedIn) {
    return (
      <Drawer open={isOpen} onOpenChange={setIsOpen}>
        <DrawerTrigger asChild>
          {children}
        </DrawerTrigger>
        <DrawerContent className="max-h-[85vh] drawer-custom-radius">
          <DrawerHeader className="pb-4">
            <DrawerTitle className="flex items-center gap-2">
              <User className="h-5 w-5" />
              Профиль
            </DrawerTitle>
          </DrawerHeader>
          <div className="px-4 pb-4">
            <div className="text-center py-8">
              <User className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Войдите в аккаунт
              </h3>
              <p className="text-gray-600 mb-6">
                Войдите или зарегистрируйтесь для доступа к персональным предложениям
              </p>
              <AuthTabs onClose={() => setIsOpen(false)} />
            </div>
          </div>
        </DrawerContent>
      </Drawer>
    );
  }

  return (
    <Drawer open={isOpen} onOpenChange={setIsOpen}>
      <DrawerTrigger asChild>
        {children}
      </DrawerTrigger>
      <DrawerContent className="max-h-[85vh] drawer-custom-radius">
        <DrawerHeader className="pb-4">
          <DrawerTitle className="flex items-center gap-2">
            <User className="h-5 w-5" />
            Профиль
          </DrawerTitle>
        </DrawerHeader>
        <div className="px-4 pb-4">
          <div className="space-y-6">
            {/* Информация о пользователе */}
            <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
              <div className="w-12 h-12 bg-vitacrimson rounded-full flex items-center justify-center">
                {telegramUser?.photo_url ? (
                  <img 
                    src={telegramUser.photo_url} 
                    alt="Avatar" 
                    className="w-12 h-12 rounded-full object-cover"
                  />
                ) : (
                  <User className="h-6 w-6 text-white" />
                )}
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900">
                  {telegramUser?.first_name || user?.firstName || user?.emailAddresses[0]?.emailAddress}
                </h3>
                <p className="text-sm text-gray-600">
                  {telegramUser?.username ? `@${telegramUser.username}` : user?.emailAddresses[0]?.emailAddress}
                </p>
                {telegramUser && (
                  <p className="text-xs text-blue-600">
                    Авторизован через Telegram
                  </p>
                )}
              </div>
            </div>

            {/* Меню навигации */}
            <div className="space-y-2">
              {menuItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Button
                    key={item.name}
                    variant="ghost"
                    className="w-full justify-start gap-3 h-12"
                    asChild
                    onClick={() => setIsOpen(false)}
                  >
                    <Link href={item.href}>
                      <Icon className="h-5 w-5" />
                      {item.name}
                      <ChevronRight className="h-4 w-4 ml-auto" />
                    </Link>
                  </Button>
                );
              })}
            </div>

            {/* Кнопка выхода */}
            <div className="pt-4 border-t">
              <Button
                variant="ghost"
                className="w-full justify-start gap-3 h-12 text-red-600 hover:text-red-700 hover:bg-red-50"
                onClick={telegramUser ? handleTelegramSignOut : handleSignOut}
              >
                <LogOut className="h-5 w-5" />
                Выйти из аккаунта
              </Button>
            </div>
          </div>
        </div>
      </DrawerContent>
    </Drawer>
  );
}
