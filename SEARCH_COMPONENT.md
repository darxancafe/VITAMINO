# Компонент поиска для VITAMINO Store

Полнофункциональный компонент поиска с голосовым вводом, историей запросов и интеграцией с WooCommerce GraphQL API.

## Функционал

### 🔍 Поиск
- **Умный поиск** по товарам и категориям через GraphQL
- **Рейтинг релевантности**: точные совпадения в названии → описание → категории
- **Выпадающий список** с результатами в реальном времени
- **Лоадер** во время выполнения запроса

### 🎤 Голосовой поиск
- **Web Speech API** для распознавания речи
- **Web Audio API** для звуковых сигналов
- **Звуковые уведомления**: старт записи, завершение, ошибка
- **Автоматическая подстановка** распознанного текста

### 📚 История поиска
- **Zustand** для хранения состояния
- **5 последних уникальных запросов**
- **Персистентное хранение** в localStorage
- **Быстрый доступ** к предыдущим поискам

### 🎨 UI/UX
- **shadcn/ui** компоненты (Input, Button, Badge, Skeleton)
- **Адаптивный дизайн** для всех устройств
- **Material Design иконки** (Lucide React)
- **Плавные анимации** и переходы

## Структура файлов

```
src/
├── components/search/
│   ├── SearchBar.tsx          # Основной компонент поиска
│   ├── SearchResults.tsx      # Отображение результатов
│   ├── SearchHistory.tsx       # История поиска
│   └── index.ts               # Экспорты
├── store/
│   └── search.ts              # Zustand store
├── hooks/
│   └── useVoiceSearch.ts      # Хук голосового поиска
├── types/
│   └── search.ts              # TypeScript типы
└── lib/graphql/
    └── queries.ts             # GraphQL запросы
```

## Использование

### Базовое использование

```tsx
import { SearchBar } from '@/components/search'

export default function Header() {
  return (
    <div className="flex-1 max-w-2xl mx-8">
      <SearchBar placeholder="Поиск витаминов и БАДов..." />
    </div>
  )
}
```

### С кастомными стилями

```tsx
<SearchBar 
  className="w-full max-w-lg"
  placeholder="Найти товары..."
/>
```

## API

### SearchBar Props

| Prop | Тип | По умолчанию | Описание |
|------|-----|-------------|----------|
| `className` | `string` | - | CSS классы для контейнера |
| `placeholder` | `string` | "Поиск товаров и категорий..." | Плейсхолдер для input |

### Zustand Store

```tsx
const {
  query,              // Текущий запрос
  results,            // Результаты поиска
  history,            // История запросов
  isSearching,        // Состояние загрузки
  isVoiceActive,      // Активен ли голосовой поиск
  showDropdown,       // Показать выпадающий список
  setQuery,           // Установить запрос
  setResults,         // Установить результаты
  addToHistory,       // Добавить в историю
  search              // Выполнить поиск
} = useSearchStore()
```

### Голосовой поиск

```tsx
const {
  state,              // Состояние голосового поиска
  startListening,     // Начать прослушивание
  stopListening,      // Остановить прослушивание
  isSupported         // Поддерживается ли API
} = useVoiceSearch(onResult)
```

## GraphQL Запросы

### SEARCH_ALL
Комбинированный поиск товаров и категорий:

```graphql
query SearchAll($search: String!, $first: Int) {
  products(first: $first, where: { search: $search }) {
    edges {
      node {
        id
        name
        slug
        price
        image { sourceUrl }
        # ... другие поля
      }
    }
  }
  productCategories(first: $first, where: { search: $search }) {
    nodes {
      id
      name
      slug
      description
      image { sourceUrl }
    }
  }
}
```

## Типы данных

### SearchResult
```tsx
interface SearchResult {
  id: string
  name: string
  type: 'product' | 'category'
  slug: string
  image?: string
  price?: string
  description?: string
  relevanceScore?: number
}
```

### VoiceSearchState
```tsx
interface VoiceSearchState {
  isSupported: boolean
  isListening: boolean
  isProcessing: boolean
  error: string | null
}
```

## Особенности реализации

### 🎵 Web Audio API
- **AudioContext** для создания звуков
- **OscillatorNode** для генерации тонов
- **GainNode** для управления громкостью
- **Звуковые сигналы**: 800Hz (старт), 600Hz (стоп), 400Hz (ошибка)

### 🗣️ Web Speech API
- **SpeechRecognition** для распознавания
- **Язык**: русский (ru-RU)
- **Непрерывное распознавание**: отключено
- **Максимум альтернатив**: 1

### 💾 Персистентность
- **Zustand persist** middleware
- **localStorage** для истории поиска
- **Автоматическая очистка** старых записей

### 🔄 Умный поиск
- **Приоритет результатов**:
  1. Точные совпадения в названии
  2. Частичные совпадения в названии
  3. Совпадения в описании
  4. Совпадения в категориях
- **Фильтрация дубликатов**
- **Лимит результатов**: 10

## Стилизация

Компонент использует Tailwind CSS классы:

```css
/* Основной контейнер */
.search-container {
  @apply relative w-full max-w-2xl;
}

/* Поле ввода */
.search-input {
  @apply pl-10 pr-20 py-2;
}

/* Выпадающий список */
.search-dropdown {
  @apply absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-50 max-h-96 overflow-y-auto;
}

/* Результат поиска */
.search-result {
  @apply w-full text-left p-3 hover:bg-gray-50 rounded-md flex items-center gap-3;
}
```

## Браузерная поддержка

### Голосовой поиск
- ✅ Chrome 25+
- ✅ Safari 14.1+
- ✅ Edge 79+
- ❌ Firefox (не поддерживается)

### Web Audio API
- ✅ Chrome 14+
- ✅ Safari 6+
- ✅ Firefox 25+
- ✅ Edge 12+

## Производительность

- **Debounced поиск** (300ms задержка)
- **Lazy loading** результатов
- **Мемоизация** компонентов
- **Оптимизированные GraphQL запросы**

## Безопасность

- **XSS защита** через React
- **Валидация** входных данных
- **Очистка** HTML контента
- **HTTPS** для Web Speech API

## Тестирование

```bash
# Запуск тестов
npm test

# Тестирование голосового поиска
npm run test:voice

# Тестирование GraphQL запросов
npm run test:graphql
```

## Отладка

### Включение логов
```tsx
// В development режиме
if (process.env.NODE_ENV === 'development') {
  console.log('Search query:', query)
  console.log('Search results:', results)
}
```

### Проверка Web Speech API
```tsx
const isSupported = 'webkitSpeechRecognition' in window || 'SpeechRecognition' in window
console.log('Voice search supported:', isSupported)
```

## Миграция

### Обновление с версии 1.x
```tsx
// Старый API
<SearchBar onSearch={handleSearch} />

// Новый API
<SearchBar />
// Используйте useSearchStore() для доступа к состоянию
```

## Лицензия

MIT License - см. файл LICENSE для деталей.
