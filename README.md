# 🛍️ VITAMINO Storefront

Современный интернет-магазин витаминов и БАДов, построенный на Next.js 15 с React 19, TypeScript и TailwindCSS.

## ✨ Особенности

- 🚀 **Next.js 15** с App Router и React 19
- 🎨 **TailwindCSS v4** с кастомными цветами
- 🔍 **Умный поиск** с GraphQL и fallback на mock данные
- 🛒 **Корзина и избранное** с Zustand state management
- 📱 **Адаптивный дизайн** для всех устройств
- 🔐 **Аутентификация** через Clerk
- 🎯 **WooCommerce интеграция** через GraphQL
- 🎨 **TT-Neoris шрифты** для брендинга

## 🛠️ Технологии

### Frontend
- **Next.js 15** - React фреймворк
- **React 19** - UI библиотека
- **TypeScript** - типизация
- **TailwindCSS v4** - стилизация
- **TanStack Query** - серверное состояние
- **Zustand** - клиентское состояние

### Backend & API
- **WooCommerce GraphQL** - каталог товаров
- **Clerk** - аутентификация
- **graphql-request** - GraphQL клиент

### UI Components
- **shadcn/ui** - компоненты
- **Lucide React** - иконки
- **Radix UI** - примитивы

## 🎨 Дизайн система

### Цвета
- **Vitacyan**: `#009FE3` - основной синий
- **Vitacrimson**: `#f62658` - акцентный красный  
- **Vitablue**: `#265bf6` - дополнительный синий

### Шрифты
- **TT-Neoris** - основной шрифт (Regular, Medium, DemiBold)

## 🚀 Быстрый старт

### Установка

```bash
# Клонирование репозитория
git clone https://github.com/darxancafe/vitamino-storefront.git
cd vitamino-storefront

# Установка зависимостей
npm install
# или
pnpm install
```

### Переменные окружения

Создайте файл `.env.local`:

```env
# GraphQL
NEXT_PUBLIC_GRAPHQL_ENDPOINT=http://vitamino.local/graphql
NEXT_PUBLIC_GRAPHQL_TOKEN=your_token_here

# Clerk Authentication
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_key
CLERK_SECRET_KEY=your_clerk_secret

# Telegram Bot (опционально)
TELEGRAM_BOT_TOKEN=your_bot_token
TELEGRAM_WEBHOOK_URL=your_webhook_url
```

### Запуск

```bash
# Разработка
npm run dev
# или
pnpm dev

# Сборка
npm run build
# или
pnpm build

# Продакшн
npm start
# или
pnpm start
```

## 📁 Структура проекта

```
src/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Корневой layout
│   ├── page.tsx           # Главная страница
│   ├── products/          # Страницы товаров
│   ├── search/            # Поиск
│   └── wishlist/          # Избранное
├── components/            # React компоненты
│   ├── Header.tsx         # Шапка сайта
│   ├── MiniCart.tsx       # Мини-корзина
│   ├── MiniWishlist.tsx   # Мини-избранное
│   ├── search/            # Компоненты поиска
│   └── ui/                # UI компоненты
├── lib/                   # Утилиты
│   ├── fonts.ts           # Шрифты
│   ├── graphql-client.ts  # GraphQL клиент
│   └── utils.ts           # Общие утилиты
├── store/                 # Zustand сторы
│   ├── cart.ts            # Корзина
│   ├── wishlist.ts        # Избранное
│   └── search.ts          # Поиск
└── types/                 # TypeScript типы
```

## 🔍 Поиск

### GraphQL запросы
- Интеграция с WooCommerce GraphQL
- Автодополнение и история поиска
- Fallback на mock данные при недоступности API

### Mock данные
- 6 тестовых товаров и категорий
- Полная функциональность поиска
- Голосовой поиск

## 🛒 Корзина и избранное

### Zustand сторы
- **cart.ts** - управление корзиной
- **wishlist.ts** - управление избранным
- **search.ts** - состояние поиска

### Компоненты
- **MiniCart** - мини-корзина в шапке
- **MiniWishlist** - мини-избранное в шапке
- **Cart** - полная корзина
- **Wishlist** - страница избранного

## 📱 Адаптивность

### Desktop
- Полная шапка с логотипом, поиском, корзиной
- Боковые панели для корзины
- Grid layout для товаров

### Mobile
- Двухрядная шапка (логотип + поиск)
- Drawer для корзины
- Свайп-навигация

## 🎨 Кастомизация

### Цвета в TailwindCSS
```ts
// tailwind.config.ts
colors: {
  vitacyan: { DEFAULT: "#009FE3", ... },
  vitacrimson: { DEFAULT: "#f62658", ... },
  vitablue: { DEFAULT: "#265bf6", ... }
}
```

### Шрифты
```ts
// src/lib/fonts.ts
export const ttNeoris = localFont({
  src: [
    { path: '../app/fonts/TT-Neoris-Regular.woff2', weight: '400' },
    { path: '../app/fonts/TT-Neoris-Medium.woff2', weight: '500' },
    { path: '../app/fonts/TT-Neoris-DemiBold.woff2', weight: '600' }
  ],
  variable: '--font-tt-neoris'
})
```

## 🔧 Разработка

### Команды
```bash
# Разработка
npm run dev

# Сборка
npm run build

# Линтинг
npm run lint

# Типы
npm run type-check
```

### Структура компонентов
- Все компоненты в `src/components/`
- UI компоненты в `src/components/ui/`
- Сторонние компоненты в `src/components/`

## 📄 Лицензия

MIT License - см. файл [LICENSE](LICENSE)

## 🤝 Вклад в проект

1. Fork репозитория
2. Создайте feature branch (`git checkout -b feature/amazing-feature`)
3. Commit изменения (`git commit -m 'Add amazing feature'`)
4. Push в branch (`git push origin feature/amazing-feature`)
5. Создайте Pull Request

## 📞 Поддержка

- **GitHub Issues**: [Создать issue](https://github.com/darxancafe/vitamino-storefront/issues)
- **Email**: support@vitamino.uz
- **Telegram**: @vitamino_support

---

**VITAMINO Storefront** - современный интернет-магазин витаминов и БАДов 🛍️✨