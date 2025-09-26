# TanStack Query Migration

## ✅ Миграция завершена

Проект успешно мигрирован с **Apollo Client** на **TanStack Query + graphql-request**.

## 🔄 Что было изменено

### 1. Удалено
- ❌ `@apollo/client` - полностью удален
- ❌ `src/lib/apollo-client.ts` - Apollo конфигурация
- ❌ `src/components/ClientApolloWrapper.tsx` - Apollo провайдер
- ❌ `providers/ApolloWrapper.tsx` - дублирующий провайдер
- ❌ `src/app/apollo-working/page.tsx` - тестовая страница Apollo

### 2. Добавлено
- ✅ `@tanstack/react-query` - современное состояние сервера
- ✅ `graphql-request` - легкий GraphQL клиент
- ✅ `graphql` - типизация запросов

### 3. Создано
- ✅ `src/lib/graphql-client.ts` - GraphQL клиент
- ✅ `src/providers/QueryProvider.tsx` - TanStack Query провайдер
- ✅ `src/components/search/SearchBarQuery.tsx` - новый SearchBar
- ✅ `src/app/query-test/page.tsx` - тестовая страница

## 🏗️ Архитектура

### GraphQL Client
```typescript
// src/lib/graphql-client.ts
import { GraphQLClient } from "graphql-request";

export const graphqlClient = new GraphQLClient(endpoint, {
  headers: {
    Authorization: `Bearer ${process.env.NEXT_PUBLIC_GRAPHQL_TOKEN ?? ""}`,
    'Content-Type': 'application/json',
  },
  credentials: 'include',
});
```

### Query Provider
```typescript
// src/providers/QueryProvider.tsx
export default function QueryProvider({ children }: { children: ReactNode }) {
  const [queryClient] = useState(
    () => new QueryClient({
      defaultOptions: {
        queries: {
          staleTime: 60 * 1000, // 1 минута
          retry: 2,
          refetchOnWindowFocus: false,
        },
      },
    })
  );

  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
}
```

### SearchBar с TanStack Query
```typescript
// src/components/search/SearchBarQuery.tsx
const { data, isLoading, error } = useQuery({
  queryKey: ['search', searchQuery],
  queryFn: async () => {
    const result = await graphqlClient.request(SEARCH_ALL_QUERY, {
      search: searchQuery,
      first: 10
    })
    return result
  },
  enabled: mounted && searchQuery.length >= 2,
  staleTime: 30 * 1000,
  retry: 1,
});
```

## 🚀 Преимущества миграции

### Размер бандла
- **Apollo Client**: ~200KB
- **TanStack Query + graphql-request**: ~100KB
- **Экономия**: ~50% размера

### Производительность
- ✅ Лучшее кэширование
- ✅ Фоновое обновление данных
- ✅ Оптимистичные обновления
- ✅ Автоматическая инвалидация кэша

### Разработка
- ✅ Более простой API
- ✅ Лучшая типизация TypeScript
- ✅ Встроенная обработка ошибок
- ✅ DevTools для отладки

## 📍 Тестирование

### Главная страница
- **URL**: `http://localhost:3000/`
- **SearchBar**: Использует TanStack Query + graphql-request

### Тестовая страница
- **URL**: `http://localhost:3000/query-test`
- **Описание**: Преимущества и возможности TanStack Query

## 🔧 Настройка

### Environment Variables
```bash
# .env.local
NEXT_PUBLIC_GRAPHQL_ENDPOINT=http://your-graphql-endpoint/graphql
NEXT_PUBLIC_GRAPHQL_TOKEN=your-auth-token
```

### SSR Support (будущее)
```typescript
// Для SSR потребуется:
import { dehydrate, hydrate } from '@tanstack/react-query'

// В getServerSideProps или getStaticProps:
const queryClient = new QueryClient()
await queryClient.prefetchQuery(['search', query], searchFn)
const dehydratedState = dehydrate(queryClient)

// В _app.tsx:
hydrate(queryClient, dehydratedState)
```

## 📊 Статус

✅ **Apollo Client полностью удален**  
✅ **TanStack Query настроен**  
✅ **graphql-request интегрирован**  
✅ **SearchBar работает с новой архитектурой**  
✅ **Все тестовые страницы обновлены**  
✅ **Документация создана**  

## 🎯 Следующие шаги

1. **Настроить GraphQL endpoint** на реальном сервере
2. **Добавить SSR поддержку** с dehydrate/hydrate
3. **Создать хуки для других GraphQL запросов**
4. **Добавить мутации** с useMutation
5. **Настроить оптимистичные обновления**

## 🔗 Полезные ссылки

- [TanStack Query Documentation](https://tanstack.com/query/latest)
- [graphql-request Documentation](https://github.com/jasonkuhrt/graphql-request)
- [React Query DevTools](https://tanstack.com/query/latest/docs/react/devtools)
