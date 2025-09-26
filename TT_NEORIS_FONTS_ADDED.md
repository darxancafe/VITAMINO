# 🔤 Шрифты TT-Neoris подключены к проекту

## ✅ Что было сделано:

### 📁 Структура файлов:
```
public/fonts/
├── TT-Neoris-Regular.woff2    ← Regular (400)
├── TT-Neoris-Regular.woff     
├── TT-Neoris-Medium.woff2     ← Medium (500)
├── TT-Neoris-Medium.woff      
├── TT-Neoris-DemiBold.woff2   ← DemiBold/SemiBold (600)
└── TT-Neoris-DemiBold.woff    
```

### 🔧 Подключение:

**1. Добавлены определения в `src/app/globals.css`:**
- Определения `@font-face` для всех весов
- `font-display: swap` для оптимизации загрузки
- Прямое подключение без отдельных файлов

**2. Обновлен `tailwind.config.ts`:**
- Добавлена `fontFamily` с TT Neoris как основной шрифт
- Настроены fallback шрифты

**3. Обновлен `src/app/layout.tsx`:**
- Убраны Google Fonts (Geist)
- Установлен TT Neoris через inline style
- Упрощен body className

**4. Шрифты перемещены в `public/fonts/`:**
- Стандартное расположение для Next.js
- Доступны по пути `/fonts/`

## 🎨 Доступные веса шрифта:

### 📊 Веса:
- **Regular (400)**: `font-weight-400` или `font-neoris-regular`
- **Medium (500)**: `font-weight-500` или `font-neoris-medium`  
- **DemiBold (600)**: `font-weight-600` или `font-neoris-semibold`

### 🔤 Использование:

**1. Через Tailwind классы:**
```tsx
// Основной шрифт (уже установлен глобально)
<div className="font-sans">Текст</div>

// Конкретные веса
<h1 className="font-semibold">Заголовок</h1>
<p className="font-medium">Подзаголовок</p>
<span className="font-normal">Обычный текст</span>
```

**2. Через utility классы:**
```tsx
<h1 className="font-neoris-semibold">Заголовок</h1>
<p className="font-neoris-medium">Подзаголовок</p>
<span className="font-neoris-regular">Обычный текст</span>
```

**3. Через font-weight:**
```tsx
<h1 className="font-[600]">Заголовок</h1>
<p className="font-[500]">Подзаголовок</p>
<span className="font-[400]">Обычный текст</span>
```

## 🎯 Рекомендуемое использование:

### 📝 Типографика:
- **Заголовки**: `font-semibold` (600) - DemiBold
- **Подзаголовки**: `font-medium` (500) - Medium
- **Основной текст**: `font-normal` (400) - Regular
- **Кнопки**: `font-medium` (500) - Medium

### 🎨 Примеры в Header:
```tsx
// Логотип (если бы был текстовый)
<h1 className="text-2xl font-semibold">VITAMINO Store</h1>

// Описание
<p className="text-sm font-medium">Витамины и БАДы</p>

// Кнопки
<Button className="font-medium">Продукты</Button>
```

## ⚡ Оптимизация:

### 🚀 Производительность:
- **WOFF2 + WOFF**: поддержка всех браузеров
- **font-display: swap**: быстрая отрисовка текста
- **Preload**: можно добавить в `<head>` для критических шрифтов

### 📱 Адаптивность:
- **Fallback шрифты**: система не сломается если TT Neoris не загрузится
- **Поддержка всех устройств**: WOFF2 для современных, WOFF для старых

## 🧪 Тестирование:

**Откройте**: `http://localhost:3000/`

**Проверьте**:
1. ✅ Все тексты используют TT Neoris
2. ✅ Заголовки выглядят с DemiBold (600)
3. ✅ Кнопки используют Medium (500)
4. ✅ Основной текст Regular (400)
5. ✅ Шрифты загружаются быстро

**Инструменты для проверки**:
- **DevTools** → Network → посмотрите загрузку .woff2/.woff файлов
- **DevTools** → Elements → Computed → font-family должен показывать "TT Neoris"

## 🔧 Дополнительные настройки:

### 📐 Если нужны другие веса:
```css
/* Добавить в src/styles/fonts.css */
@font-face {
  font-family: 'TT Neoris';
  src: url('/assets/fonts/TT-Neoris-Bold.woff2') format('woff2');
  font-weight: 700;
  font-style: normal;
  font-display: swap;
}
```

### 🎨 Кастомные классы:
```css
/* Добавить в src/styles/fonts.css */
.text-brand {
  font-family: 'TT Neoris', ui-sans-serif, system-ui, sans-serif;
  font-weight: 600;
  color: #265bf6;
}
```

## 🎉 Результат:

**TT Neoris теперь основной шрифт сайта:**
- ✅ Все тексты используют TT Neoris
- ✅ 3 веса доступны: Regular, Medium, DemiBold
- ✅ Оптимизированная загрузка
- ✅ Fallback на системные шрифты
- ✅ Готово к использованию

**Сайт теперь имеет уникальную типографику с TT Neoris!** 🔤✨
