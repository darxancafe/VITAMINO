# Настройка проекта VITAMINO Store

## 🚀 Быстрый старт

### 1. Установка зависимостей
```bash
pnpm install
```

### 2. Настройка переменных окружения
Скопируйте `.env.local.example` в `.env.local` и заполните необходимые переменные:

```bash
cp .env.local.example .env.local
```

### 3. Настройка GraphQL endpoint
Убедитесь, что ваш WPGraphQL endpoint доступен по адресу:
```
https://vitamino.local/graphql
```

### 4. Настройка OpenAI для LangGraph
Добавьте ваш OpenAI API ключ в `.env.local`:
```
OPENAI_API_KEY=sk-your-api-key-here
```

### 5. Запуск проекта
```bash
pnpm dev
```

Проект будет доступен по адресу: http://localhost:3000

## 📋 Проверка функциональности

### Главная страница
- ✅ Современный дизайн
- ✅ Навигация по разделам
- ✅ Адаптивная верстка

### Страница продуктов (/products)
- ✅ Загрузка через GraphQL
- ✅ Карточки продуктов
- ✅ Добавление в корзину
- ✅ Обработка ошибок

### Переводчик (/translate)
- ✅ Интерфейс перевода
- ✅ Поддержка языков
- ✅ LangGraph интеграция

### Корзина
- ✅ Добавление/удаление товаров
- ✅ Изменение количества
- ✅ Подсчет стоимости
- ✅ Персистентность

## 🔧 Настройка WPGraphQL

Убедитесь, что ваш WordPress сайт имеет:

1. **WooCommerce** установлен и активирован
2. **WPGraphQL** плагин установлен
3. **WPGraphQL for WooCommerce** плагин установлен
4. **CORS** настроен для вашего домена

### Пример настройки CORS в WordPress:
```php
// В functions.php вашей темы
add_action('rest_api_init', function() {
    remove_filter('rest_pre_serve_request', 'rest_send_cors_headers');
    add_filter('rest_pre_serve_request', function($value) {
        header('Access-Control-Allow-Origin: *');
        header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
        header('Access-Control-Allow-Headers: Content-Type, Authorization');
        return $value;
    });
});
```

## 🐛 Решение проблем

### Ошибка CORS
Если возникают ошибки CORS при запросах к GraphQL:
1. Проверьте настройки CORS в WordPress
2. Убедитесь, что домен добавлен в разрешенные

### Ошибка загрузки продуктов
Если продукты не загружаются:
1. Проверьте доступность GraphQL endpoint
2. Убедитесь, что WPGraphQL для WooCommerce активирован
3. Проверьте права доступа к API

### Ошибка перевода
Если переводчик не работает:
1. Проверьте наличие OpenAI API ключа
2. Убедитесь в корректности ключа
3. Проверьте баланс на аккаунте OpenAI

## 📱 Тестирование

### Desktop
- Chrome, Firefox, Safari, Edge
- Разрешения: 1920x1080, 1366x768

### Mobile
- iOS Safari, Chrome Mobile
- Разрешения: 375x667, 414x896

## 🚀 Деплой

### Vercel
```bash
# Установка Vercel CLI
npm i -g vercel

# Деплой
vercel --prod
```

### Netlify
```bash
# Сборка
pnpm build

# Загрузка папки .next в Netlify
```

## 📊 Мониторинг

- **Apollo Client DevTools** - для отладки GraphQL
- **React DevTools** - для отладки компонентов
- **Zustand DevTools** - для отладки состояния

## 🔄 Обновления

Для обновления зависимостей:
```bash
pnpm update
```

Для обновления Next.js:
```bash
pnpm add next@latest
```

---

**Готово!** 🎉 Ваш проект VITAMINO Store готов к использованию.
