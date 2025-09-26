'use client';

import { useEffect } from 'react';
import { Loader2 } from 'lucide-react';

export default function TelegramCallback() {
  useEffect(() => {
    // Получаем параметры из URL
    const urlParams = new URLSearchParams(window.location.search);
    const hash = urlParams.get('hash');
    const user = urlParams.get('user');
    
    if (hash && user) {
      try {
        // Парсим данные пользователя
        const userData = JSON.parse(decodeURIComponent(user));
        
        // Отправляем данные в родительское окно
        if (window.opener) {
          window.opener.postMessage({
            type: 'TELEGRAM_AUTH_SUCCESS',
            user: userData
          }, window.location.origin);
          
          // Закрываем popup окно
          window.close();
        } else {
          // Если нет родительского окна, перенаправляем на главную
          window.location.href = '/';
        }
      } catch (error) {
        console.error('Ошибка парсинга данных пользователя:', error);
        
        if (window.opener) {
          window.opener.postMessage({
            type: 'TELEGRAM_AUTH_ERROR',
            error: 'Ошибка парсинга данных'
          }, window.location.origin);
          
          window.close();
        }
      }
    } else {
      // Если нет данных, показываем ошибку
      if (window.opener) {
        window.opener.postMessage({
          type: 'TELEGRAM_AUTH_ERROR',
          error: 'Отсутствуют данные авторизации'
        }, window.location.origin);
        
        window.close();
      }
    }
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <Loader2 className="h-8 w-8 animate-spin text-blue-500 mx-auto mb-4" />
        <h2 className="text-lg font-semibold text-gray-900 mb-2">
          Авторизация через Telegram
        </h2>
        <p className="text-gray-600">
          Обрабатываем данные авторизации...
        </p>
      </div>
    </div>
  );
}
