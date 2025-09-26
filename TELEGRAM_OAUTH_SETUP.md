# Настройка Telegram OAuth через Clerk

## 🚀 Преимущества Telegram OAuth

- **Бесплатно** - нет платы за SMS ($0.75)
- **Быстро** - один клик для входа
- **Надежно** - официальная интеграция
- **Популярно** - широко используется в Узбекистане

## 📋 Пошаговая настройка

### 1. Создание Telegram App

1. **Откройте** [@BotFather](https://t.me/botfather) в Telegram
2. **Отправьте команду** `/newapp`
3. **Выберите бота** (используйте существующий @VitaminoAuthBot)
4. **Введите название** приложения: "VITAMINO Store"
5. **Введите описание**: "Онлайн магазин витаминов и добавок"
6. **Загрузите фото** (опционально)
7. **Введите URL** приложения: `https://yourdomain.com`
8. **Скопируйте** `App ID` и `App Hash`

### 2. Настройка в Clerk Dashboard

1. **Откройте** [Clerk Dashboard](https://dashboard.clerk.com)
2. **Перейдите** в "User & Authentication" → "Social Connections"
3. **Найдите** Telegram и нажмите "Configure"
4. **Введите** App ID и App Hash
5. **Сохраните** настройки

### 3. Обновление переменных окружения

Добавьте в `.env.local`:

```env
# Telegram OAuth
NEXT_PUBLIC_TELEGRAM_APP_ID=your_app_id
TELEGRAM_APP_HASH=your_app_hash
```

### 4. Тестирование

1. **Запустите** приложение: `pnpm dev`
2. **Откройте** `http://localhost:3002`
3. **Нажмите** "Войти через Telegram"
4. **Авторизуйтесь** в Telegram
5. **Вернитесь** в приложение

## 🔧 Альтернативный способ (без Clerk)

Если не хотите использовать Clerk, можно сделать прямую интеграцию:

### 1. Установка зависимостей

```bash
pnpm add @clerk/nextjs
```

### 2. Создание Telegram OAuth компонента

```typescript
// src/components/TelegramAuth.tsx
export function TelegramAuth() {
  const handleTelegramAuth = () => {
    const appId = process.env.NEXT_PUBLIC_TELEGRAM_APP_ID;
    const redirectUri = encodeURIComponent(window.location.origin + '/auth/telegram/callback');
    
    window.location.href = `https://oauth.telegram.org/auth?bot_id=${appId}&origin=${redirectUri}`;
  };

  return (
    <Button onClick={handleTelegramAuth} className="w-full">
      <MessageCircle className="h-4 w-4 mr-2" />
      Войти через Telegram
    </Button>
  );
}
```

### 3. Создание callback страницы

```typescript
// src/app/auth/telegram/callback/page.tsx
export default function TelegramCallback() {
  // Обработка callback от Telegram
  // Сохранение данных пользователя
  // Перенаправление в приложение
}
```

## 🎯 Готовый результат

После настройки пользователи смогут:

1. **Нажать** "Войти через Telegram"
2. **Авторизоваться** в Telegram (если не авторизованы)
3. **Разрешить** доступ приложению
4. **Вернуться** в приложение уже авторизованными

## 💰 Экономия

- **SMS OTP**: $0.75 за сообщение
- **Telegram OAuth**: $0.00 (бесплатно)
- **Экономия**: 100% на стоимости авторизации

## 🚀 Готово!

Теперь у вас есть бесплатная и удобная авторизация через Telegram!
