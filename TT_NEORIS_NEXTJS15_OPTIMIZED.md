# 🔤 TT-Neoris шрифты оптимизированы для Next.js 15

## ✅ Исправлено согласно лучшим практикам Next.js 15

### 🔧 Что было исправлено:

**❌ Старый подход (неправильный):**
- CSS `@font-face` в `globals.css`
- Inline стили в `layout.tsx`
- Нет оптимизации Next.js

**✅ Новый подход (правильный):**
- `next/font/local` для оптимизации
- CSS переменные для Tailwind
- Автоматическая оптимизация загрузки

### 📁 Структура файлов:

```
src/
├── app/
│   ├── fonts/                    ← Шрифты в app директории
│   │   ├── TT-Neoris-Regular.woff2
│   │   ├── TT-Neoris-Medium.woff2
│   │   └── TT-Neoris-DemiBold.woff2
│   ├── layout.tsx
│   └── globals.css
├── lib/
│   └── fonts.ts                  ← Централизованные определения шрифтов
└── tailwind.config.ts
```

### 🎯 Реализация согласно Next.js 15:

**1. `src/lib/fonts.ts` - Централизованные определения:**
```ts
import localFont from 'next/font/local'

export const ttNeoris = localFont({
  src: [
    {
      path: '../app/fonts/TT-Neoris-Regular.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../app/fonts/TT-Neoris-Medium.woff2',
      weight: '500',
      style: 'normal',
    },
    {
      path: '../app/fonts/TT-Neoris-DemiBold.woff2',
      weight: '600',
      style: 'normal',
    },
  ],
  variable: '--font-tt-neoris',    // CSS переменная для Tailwind
  display: 'swap',                 // Оптимизация загрузки
})
```

**2. `src/app/layout.tsx` - Применение шрифта:**
```tsx
import { ttNeoris } from '@/lib/fonts'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className={ttNeoris.variable}>  {/* CSS переменная */}
      <body className="font-sans antialiased">      {/* Tailwind класс */}
        {children}
      </body>
    </html>
  )
}
```

**3. `tailwind.config.ts` - Конфигурация Tailwind:**
```ts
export default {
  theme: {
    extend: {
      fontFamily: {
        'sans': ['var(--font-tt-neoris)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        'neoris': ['var(--font-tt-neoris)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
}
```

## 🚀 Преимущества Next.js 15 оптимизации:

### ⚡ Производительность:
- **Автоматическая оптимизация** загрузки шрифтов
- **Preload критических шрифтов** для быстрой отрисовки
- **Font display optimization** предотвращает layout shift
- **Self-hosting** - шрифты загружаются с вашего домена

### 🎯 SEO и Core Web Vitals:
- **Улучшенный CLS** (Cumulative Layout Shift)
- **Быстрая FCP** (First Contentful Paint)
- **Оптимизированный LCP** (Largest Contentful Paint)

### 🔧 Разработка:
- **TypeScript поддержка** полная типизация
- **CSS переменные** для гибкой настройки
- **Централизованное управление** шрифтами
- **Tailwind интеграция** из коробки

## 🎨 Использование:

### 📊 Веса шрифта:
```tsx
// Regular (400)
<h1 className="font-normal">Заголовок</h1>

// Medium (500)  
<h2 className="font-medium">Подзаголовок</h2>

// DemiBold (600)
<h3 className="font-semibold">Важный текст</h3>
```

### 🔤 CSS переменная:
```css
.custom-text {
  font-family: var(--font-tt-neoris);
  font-weight: 600;
}
```

### 🎯 Tailwind классы:
```tsx
<div className="font-sans">     {/* Основной шрифт */}
<div className="font-neoris">   {/* Альтернативное имя */}
```

## 🧪 Тестирование:

**Откройте**: `http://localhost:3000/`

**Проверьте в DevTools:**
1. **Elements** → Computed → `font-family: var(--font-tt-neoris)`
2. **Network** → должны загружаться оптимизированные шрифты
3. **Performance** → улучшенные метрики загрузки

**Проверьте оптимизацию:**
- Шрифты загружаются быстро
- Нет layout shift при загрузке
- Автоматический preload критических шрифтов

## 📈 Сравнение подходов:

| Аспект | Старый (CSS) | Новый (Next.js 15) |
|--------|--------------|-------------------|
| **Оптимизация** | ❌ Нет | ✅ Автоматическая |
| **Preload** | ❌ Ручной | ✅ Автоматический |
| **Layout Shift** | ❌ Возможен | ✅ Предотвращен |
| **TypeScript** | ❌ Нет типов | ✅ Полная типизация |
| **Tailwind** | ❌ Сложная интеграция | ✅ Из коробки |
| **Производительность** | ⚠️ Базовая | ✅ Оптимизированная |

## 🎉 Результат:

**TT Neoris теперь оптимизирован согласно лучшим практикам Next.js 15:**
- ✅ Использует `next/font/local`
- ✅ Автоматическая оптимизация загрузки
- ✅ CSS переменные для Tailwind
- ✅ Предотвращение layout shift
- ✅ Улучшенные Core Web Vitals
- ✅ Централизованное управление

**Сайт теперь имеет профессиональную типографику с максимальной производительностью!** 🔤⚡
