'use client';

import { Button } from '@/components/ui/button';
import { X, RefreshCw } from 'lucide-react';

interface ErrorBoundaryProps {
  error: Error;
  reset: () => void;
}

export function ErrorBoundary({ error, reset }: ErrorBoundaryProps) {
  return (
    <div className="text-center py-12">
      <div className="mx-auto w-24 h-24 bg-red-100 rounded-full flex items-center justify-center mb-4">
        <X className="h-12 w-12 text-red-500" />
      </div>
      <h3 className="text-lg font-semibold text-red-600 mb-2">
        Ошибка загрузки продуктов
      </h3>
      <p className="text-gray-600 mb-4">
        {error.message || 'Не удалось загрузить продукты. Проверьте подключение к серверу.'}
      </p>
      <div className="flex gap-2 justify-center">
        <Button 
          onClick={reset}
          variant="outline"
        >
          <RefreshCw className="h-4 w-4 mr-2" />
          Попробовать снова
        </Button>
        <Button 
          onClick={() => window.location.reload()}
          variant="default"
        >
          Обновить страницу
        </Button>
      </div>
    </div>
  );
}
