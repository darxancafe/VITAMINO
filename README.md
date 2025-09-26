# VITAMINO Store - Next.js E-commerce с AI Агентом

Современный интернет-магазин с интегрированным AI агентом, построенный с использованием Next.js 15, Apollo Client, Zustand, и LangGraph.

## 🚀 Технологии

- **Next.js 15** - React фреймворк с App Router
- **TypeScript** - Типизированный JavaScript
- **Tailwind CSS 4** - Utility-first CSS фреймворк
- **ShadCN/UI** - Современные UI компоненты
- **Apollo Client 4** - GraphQL клиент
- **Zustand** - Легковесное управление состоянием
- **LangGraph** - Фреймворк для создания AI агентов
- **OpenAI GPT-4** - Языковая модель для AI агента
- **Zod** - Валидация схем данных
- **WPGraphQL + WooCommerce** - Backend для продуктов

## 📦 Установка

```bash
# Установка зависимостей
pnpm install

# Запуск в режиме разработки
pnpm dev

# Сборка для продакшена
pnpm build

# Запуск продакшен сборки
pnpm start
```

## 🏗️ Структура проекта

```
src/
├── app/                    # App Router страницы
│   ├── products/          # Страница продуктов
│   ├── translate/         # Страница переводчика
│   ├── layout.tsx         # Корневой layout
│   └── page.tsx           # Главная страница
├── components/            # React компоненты
│   ├── ui/               # ShadCN UI компоненты
│   ├── ApolloWrapper.tsx # Apollo Provider
│   ├── Cart.tsx          # Компонент корзины
│   └── ProductCard.tsx   # Карточка продукта
├── lib/                  # Утилиты и конфигурация
│   ├── apolloClient.ts   # Apollo Client настройка
│   ├── graphql/          # GraphQL запросы
│   └── langgraph/        # LangGraph workflows
├── store/                # Zustand stores
│   └── cart.ts           # Store корзины
└── types/                # TypeScript типы
    └── product.ts        # Типы продуктов
```

## 🔧 Конфигурация

### Apollo Client
Настроен для работы с WPGraphQL endpoint: `https://vitamino.local/graphql`

### Zustand Store
Корзина с персистентностью в localStorage:
- Добавление/удаление товаров
- Изменение количества
- Подсчет общей стоимости

### LangGraph
Workflow для перевода описаний продуктов:
- Поддержка множества языков
- Сохранение состояния
- Обработка ошибок

## 📱 Функциональность

### Главная страница
- Современный дизайн с градиентами
- Секции с преимуществами
- Навигация по разделам

### Страница продуктов
- Загрузка продуктов через GraphQL
- Адаптивная сетка карточек
- Интеграция с корзиной
- Обработка состояний загрузки

### AI Агент для анализа продуктов
- **Анализ качества** описаний продуктов
- **Перевод** на разные языки (узбекский, английский, корейский, японский)
- **Генерация рекомендаций** по улучшению маркетинга
- **Многошаговый workflow** с сохранением состояния
- **Персистентность** результатов между сессиями

### Корзина
- Добавление/удаление товаров
- Изменение количества
- Подсчет стоимости
- Персистентность данных

## 🌐 API Endpoints

- **GraphQL**: `https://vitamino.local/graphql`
- **Продукты**: `GET /products`
- **AI Агент**: `POST /api/translate` - Анализ и обработка продуктов

## 🎨 UI/UX

- **Responsive Design** - Адаптивный дизайн
- **Material Design Icons** - Современные иконки
- **Smooth Animations** - Плавные анимации
- **Accessibility** - Доступность

## 🔒 Безопасность

- Валидация типов TypeScript
- Обработка ошибок GraphQL
- Безопасные HTTP запросы
- Валидация пользовательского ввода

## 📈 Производительность

- Server-Side Rendering (SSR)
- Static Site Generation (SSG)
- Image Optimization
- Code Splitting
- Apollo Client Caching

## 🚀 Развертывание

```bash
# Сборка проекта
pnpm build

# Запуск продакшен сервера
pnpm start
```

## 📝 Лицензия

MIT License

## 👥 Команда

VITAMINO Development Team

---

**Примечание**: Убедитесь, что GraphQL endpoint `https://vitamino.local/graphql` доступен и настроен для работы с WooCommerce продуктами.