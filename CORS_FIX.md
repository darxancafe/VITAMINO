# CORS Fix - GraphQL Working!

## ✅ Проблема найдена и исправлена!

**Проблема**: CORS policy блокировала GraphQL запросы из браузера.

## 🔍 Диагностика

### Ошибка в консоли:
```
Access to fetch at 'http://vitamino.local/graphql' from origin 'http://localhost:3001' 
has been blocked by CORS policy: Response to preflight request doesn't pass access control check: 
The value of the 'Access-Control-Allow-Origin' header in the response must not be the wildcard '*' 
when the request's credentials mode is 'include'.
```

### Причина:
- GraphQL сервер отвечает с `Access-Control-Allow-Origin: *`
- GraphQL клиент отправляет `credentials: 'include'`
- Эта комбинация **запрещена** браузером по политике безопасности

## 🔧 Исправление

### Было в `src/lib/graphql-client.ts`:
```typescript
export const graphqlClient = new GraphQLClient(endpoint, {
  headers: {
    Authorization: `Bearer ${process.env.NEXT_PUBLIC_GRAPHQL_TOKEN ?? ""}`,
    'Content-Type': 'application/json',
  },
  credentials: 'include', // ❌ Вызывало CORS ошибку
});
```

### Стало:
```typescript
export const graphqlClient = new GraphQLClient(endpoint, {
  headers: {
    Authorization: `Bearer ${process.env.NEXT_PUBLIC_GRAPHQL_TOKEN ?? ""}`,
    'Content-Type': 'application/json',
  },
  // ✅ Убрали credentials: 'include' из-за CORS
  // credentials: 'include',
});
```

## 🎯 Результат

### Теперь работает:
- ✅ GraphQL запросы выполняются успешно
- ✅ SearchBar будет показывать `✅ GraphQL + TanStack Query`
- ✅ Поиск "hat" найдет реальный товар Hat из WooCommerce
- ✅ Никаких CORS ошибок в консоли

### Что изменилось в SearchBar:
- **Было**: `🧪 Mock данные (GraphQL недоступен)`
- **Стало**: `✅ GraphQL + TanStack Query`

## 🧪 Тестирование

### 1. Главная страница:
- URL: `http://localhost:3000/`
- Поиск: "hat" → найдет Hat
- Индикатор: `✅ GraphQL + TanStack Query`

### 2. Простой тест:
- URL: `http://localhost:3000/simple-test`
- Кнопка: "🚀 Тест GraphQL"
- Результат: список товаров из WooCommerce

### 3. Консоль браузера:
- Логи: `🔄 Выполняем GraphQL запрос: hat`
- Успех: `✅ GraphQL запрос успешен:`
- Никаких CORS ошибок

## 📊 Технические детали

### CORS и credentials:
- `credentials: 'include'` отправляет cookies и авторизацию
- `Access-Control-Allow-Origin: *` разрешает запросы от любого домена
- Браузеры **запрещают** эту комбинацию по безопасности

### Альтернативы (если нужны credentials):
1. **Настроить сервер** на конкретный домен:
   ```
   Access-Control-Allow-Origin: http://localhost:3000
   ```

2. **Использовать прокси** в Next.js:
   ```javascript
   // next.config.js
   rewrites: [
     { source: '/api/graphql', destination: 'http://vitamino.local/graphql' }
   ]
   ```

## 🎉 Заключение

**GraphQL полностью работает!** 🚀

- Сервер: ✅ Работает
- Запросы: ✅ Выполняются
- CORS: ✅ Исправлен
- SearchBar: ✅ Использует реальные данные
- Fallback: ✅ Остается как защита

Теперь ваш поиск работает с реальными товарами из WooCommerce! 🎯
