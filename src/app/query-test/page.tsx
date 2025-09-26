'use client';

import { SearchBarQuery } from '@/components/search/SearchBarQuery';

export default function QueryTestPage() {
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">TanStack Query + graphql-request</h1>
        
        <div className="bg-white p-6 rounded-lg shadow-sm">
          <h2 className="text-xl font-semibold mb-4">Поиск с TanStack Query</h2>
          <p className="text-gray-600 mb-6">
            Этот SearchBar использует TanStack Query (React Query) + graphql-request вместо Apollo Client.
            Более легкое и современное решение для GraphQL запросов.
          </p>
          
          <SearchBarQuery 
            placeholder="Попробуйте найти витамины..."
            className="w-full"
          />
          
          <div className="mt-6 p-4 bg-green-50 rounded-lg">
            <h3 className="font-semibold text-green-900 mb-2">Преимущества TanStack Query:</h3>
            <ul className="text-green-800 space-y-1">
              <li>• Легче Apollo Client (~50% меньше размер)</li>
              <li>• Лучшая производительность</li>
              <li>• Автоматическое кэширование</li>
              <li>• Фоновое обновление данных</li>
              <li>• Оптимистичные обновления</li>
              <li>• Встроенная обработка ошибок</li>
              <li>• SSR поддержка с dehydrate/hydrate</li>
            </ul>
          </div>

          <div className="mt-4 p-4 bg-blue-50 rounded-lg">
            <h3 className="font-semibold text-blue-900 mb-2">Технологии:</h3>
            <ul className="text-blue-800 space-y-1">
              <li>• <strong>@tanstack/react-query</strong> - состояние сервера</li>
              <li>• <strong>graphql-request</strong> - GraphQL клиент</li>
              <li>• <strong>graphql</strong> - типизация запросов</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
