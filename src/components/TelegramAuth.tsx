'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { MessageCircle, Loader2 } from 'lucide-react';

interface TelegramAuthProps {
  onClose?: () => void;
}

export function TelegramAuth({ onClose }: TelegramAuthProps) {
  const [isLoading, setIsLoading] = useState(false);

  const handleTelegramAuth = async () => {
    setIsLoading(true);
    
    try {
      const appId = process.env.NEXT_PUBLIC_TELEGRAM_APP_ID;
      
      if (!appId) {
        alert('❌ Telegram App ID не настроен!\n\nДобавьте NEXT_PUBLIC_TELEGRAM_APP_ID в .env.local');
        return;
      }
      
      const redirectUri = encodeURIComponent(window.location.origin + '/auth/telegram/callback');
      const telegramAuthUrl = `https://oauth.telegram.org/auth?bot_id=${appId}&origin=${redirectUri}`;
      
      // Открываем Telegram OAuth в новом окне
      const popup = window.open(
        telegramAuthUrl,
        'telegram-auth',
        'width=500,height=600,scrollbars=yes,resizable=yes'
      );
      
      // Слушаем сообщения от popup окна
      const messageListener = (event: MessageEvent) => {
        if (event.origin !== window.location.origin) return;
        
        if (event.data.type === 'TELEGRAM_AUTH_SUCCESS') {
          const userData = event.data.user;
          console.log('Telegram user data:', userData);
          
          // Сохраняем данные пользователя в localStorage
          localStorage.setItem('telegram_user', JSON.stringify(userData));
          
          alert(`✅ Успешная авторизация!\n\nДобро пожаловать, ${userData.first_name || 'Пользователь'}!`);
          
          if (onClose) {
            onClose();
          }
          
          // Перезагружаем страницу для обновления состояния
          window.location.reload();
        }
        
        if (event.data.type === 'TELEGRAM_AUTH_ERROR') {
          alert('❌ Ошибка авторизации через Telegram');
        }
      };
      
      window.addEventListener('message', messageListener);
      
      // Проверяем, закрылось ли popup окно
      const checkClosed = setInterval(() => {
        if (popup?.closed) {
          clearInterval(checkClosed);
          window.removeEventListener('message', messageListener);
          setIsLoading(false);
        }
      }, 1000);
      
    } catch (error) {
      console.error('Ошибка авторизации через Telegram:', error);
      alert('Ошибка авторизации через Telegram');
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="text-center">
        <MessageCircle className="h-16 w-16 text-blue-500 mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          Войти через Telegram
        </h3>
        <p className="text-gray-600 mb-6">
          Быстрый и безопасный вход через ваш Telegram аккаунт
        </p>
      </div>

      <Button 
        onClick={handleTelegramAuth}
        disabled={isLoading}
        className="w-full bg-blue-500 hover:bg-blue-600 text-white"
      >
        {isLoading ? (
          <>
            <Loader2 className="h-4 w-4 mr-2 animate-spin" />
            Подключение...
          </>
        ) : (
          <>
            <MessageCircle className="h-4 w-4 mr-2" />
            Войти через Telegram
          </>
        )}
      </Button>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
        <p className="text-sm text-blue-800">
          <strong>Преимущества:</strong>
        </p>
        <ul className="text-sm text-blue-700 mt-1 space-y-1">
          <li>• Бесплатно (без SMS)</li>
          <li>• Быстро (один клик)</li>
          <li>• Безопасно (официальная интеграция)</li>
          <li>• Популярно в Узбекистане</li>
        </ul>
      </div>
    </div>
  );
}
