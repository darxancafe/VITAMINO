# Интеграция Clerk с WooCommerce

## 🔗 **Обзор интеграции**

Эта интеграция позволяет синхронизировать пользователей между Clerk (аутентификация) и WooCommerce (e-commerce), обеспечивая единый опыт для пользователей.

## 🛠 **Компоненты интеграции**

### **1. Синхронизация пользователей**
- **Webhook'и Clerk** - автоматическая синхронизация при регистрации/изменении
- **API интеграция** - создание/обновление пользователей в WooCommerce
- **Единая аутентификация** - вход через Clerk, данные в WooCommerce

### **2. Управление заказами**
- **Просмотр заказов** - интеграция с WooCommerce REST API
- **Статусы заказов** - отображение в реальном времени
- **История покупок** - полная информация о заказах

### **3. API Endpoints**
- `/api/webhooks/clerk` - webhook для синхронизации пользователей
- `/api/orders` - получение заказов пользователя
- `/api/woocommerce/*` - дополнительные интеграции

## ⚙️ **Настройка**

### **1. WooCommerce REST API**
В админке WooCommerce:
1. Перейдите в **WooCommerce → Настройки → Дополнительно → REST API**
2. Создайте новый ключ API
3. Скопируйте Consumer Key и Consumer Secret

### **2. Clerk Webhook**
В панели Clerk:
1. Перейдите в **Webhooks**
2. Создайте новый webhook
3. URL: `https://yourdomain.com/api/webhooks/clerk`
4. События: `user.created`, `user.updated`, `user.deleted`
5. Скопируйте Webhook Secret

### **3. Переменные окружения**
Обновите `.env.local`:

```env
# WooCommerce Integration
WOOCOMMERCE_URL=https://vitamino.local
WOOCOMMERCE_CONSUMER_KEY=ck_your_actual_consumer_key
WOOCOMMERCE_CONSUMER_SECRET=cs_your_actual_consumer_secret

# Clerk Webhook
CLERK_WEBHOOK_SECRET=whsec_your_actual_webhook_secret
```

## 🚀 **Функциональность**

### **Автоматическая синхронизация**
- При регистрации в Clerk → создание пользователя в WooCommerce
- При изменении данных → обновление в WooCommerce
- При удалении → опциональное удаление из WooCommerce

### **Управление заказами**
- Просмотр всех заказов пользователя
- Статусы: завершён, обрабатывается, отправлен, отменён
- Детальная информация о товарах и суммах
- История покупок

### **Безопасность**
- JWT токены Clerk для аутентификации
- Webhook подписи для проверки
- Защищённые API endpoints

## 📱 **UI компоненты**

### **ProfileDrawer**
- Интеграция с Clerk
- Ссылка на "Мои заказы"
- Информация о пользователе

### **UserOrders**
- Список заказов с WooCommerce
- Статусы и иконки
- Детальная информация
- Адаптивный дизайн

### **Мобильная TabBar**
- Быстрый доступ к профилю
- Интеграция с заказами

## 🔧 **API функции**

### **WooCommerce API**
```typescript
// Создание пользователя
createWooCommerceCustomer(userData)

// Получение заказов
getWooCommerceOrders(userEmail)

// Создание заказа
createWooCommerceOrder(orderData)

// Синхронизация с Clerk
syncUserWithWooCommerce(clerkUser)
```

### **Webhook обработка**
- `user.created` → создание в WooCommerce
- `user.updated` → обновление в WooCommerce
- `user.deleted` → логирование удаления

## 🎯 **Преимущества**

1. **Единая аутентификация** - Clerk для входа
2. **Полная интеграция** - данные в WooCommerce
3. **Автоматическая синхронизация** - webhook'и
4. **Современный UI** - React компоненты
5. **Безопасность** - JWT + webhook подписи
6. **Масштабируемость** - REST API интеграция

## 📋 **Следующие шаги**

1. Настроить WooCommerce REST API
2. Настроить Clerk webhook'и
3. Обновить переменные окружения
4. Протестировать интеграцию
5. Настроить дополнительные функции

## 🐛 **Отладка**

- Проверьте логи webhook'ов в Clerk
- Убедитесь в правильности API ключей WooCommerce
- Проверьте CORS настройки
- Мониторьте ошибки в консоли браузера
