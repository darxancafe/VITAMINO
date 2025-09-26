# Настройка Clerk для аутентификации

## 1. Создание аккаунта Clerk

1. Перейдите на [https://clerk.com](https://clerk.com)
2. Создайте аккаунт или войдите в существующий
3. Создайте новое приложение

## 2. Получение ключей

1. В панели управления Clerk перейдите в раздел "API Keys"
2. Скопируйте:
   - **Publishable Key** (начинается с `pk_test_`)
   - **Secret Key** (начинается с `sk_test_`)

## 3. Настройка переменных окружения

Обновите файл `.env.local`:

```env
# Clerk Authentication
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_your_actual_publishable_key_here
CLERK_SECRET_KEY=sk_test_your_actual_secret_key_here
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/
```

## 4. Настройка доменов

В панели управления Clerk:
1. Перейдите в "Domains"
2. Добавьте ваш домен (например, `localhost:3000` для разработки)

## 5. Настройка методов аутентификации

В разделе "User & Authentication":
1. Включите "Phone number" для OTP
2. Настройте "Email address" при необходимости
3. Отключите ненужные методы (например, Google, GitHub)

## 6. Запуск приложения

После настройки ключей:

```bash
pnpm dev
```

## Функциональность

После настройки Clerk вы получите:

- **Автоматическая аутентификация** через Clerk
- **OTP вход** по номеру телефона
- **Регистрация** с минимальными полями
- **Защищённые маршруты** через middleware
- **Красивый UI** с кастомными стилями
- **Интеграция с мобильной TabBar**

## Компоненты

- `ProfileDrawer` - Drawer профиля с Clerk
- `SignIn` - Страница входа
- `SignUp` - Страница регистрации
- `middleware.ts` - Защита маршрутов
