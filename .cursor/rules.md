# Project Rules

## Основной стек
- Next.js 15.x (App Router)  
- React 19 (Server/Client Components, Suspense)  
- Turbopack  
- TypeScript  
- TailwindCSS  
- Apollo Client 4.0 (GraphQL)  
- Zustand (state management)  

## Общие правила
- Использовать только **/app router**, не использовать **/pages**.  
- Клиентские компоненты: добавляй `"use client"`.  
- Серверные компоненты: без `"use client"`.  
- Использовать **Server Actions** и `async/await`. Не использовать `getServerSideProps` и `getStaticProps`.  
- Навигация через `next/link`.  
- Изображения через `next/image`.  
- Стили — только **TailwindCSS** (никаких CSS Modules).  
- Если ошибка `"Cannot read properties of null (reading 'useContext')"` → значит компонент должен быть клиентским.  
- Для сборки используем **Turbopack** (webpack-конфиги не нужны).  
- Импорты через `@/` (настроить `tsconfig.json`).  
- Все решения проверяй через **Context7 MCP**.  
- Если есть сомнения — сверяйся с документацией:
  - https://nextjs.org/docs  
  - https://www.apollographql.com/docs/react/  
  - https://docs.pmnd.rs/zustand/getting-started/introduction  

## Apollo Client (GraphQL)
- Конфиг хранить в `lib/apollo-client.ts`.  
- Подключать через `ApolloProvider` в `app/layout.tsx` (client component).  
- Пример:  

```tsx
// lib/apollo-client.ts
"use client";

import { ApolloClient, InMemoryCache } from "@apollo/client";

export const client = new ApolloClient({
  uri: process.env.NEXT_PUBLIC_GRAPHQL_ENDPOINT,
  cache: new InMemoryCache(),
});