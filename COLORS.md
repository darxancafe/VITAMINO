# Цветовая палитра VITAMINO

## Основные цвета

### Vitacyan (#009FE3)
Основной синий цвет бренда VITAMINO.

**Использование:**
- `bg-vitacyan` - основной фон
- `text-vitacyan` - основной текст
- `border-vitacyan` - границы
- `from-vitacyan` - градиенты

**Оттенки:**
- `vitacyan-50` - самый светлый (#E6F7FF)
- `vitacyan-100` - светлый (#CCEFFF)
- `vitacyan-200` - светло-синий (#99DFFF)
- `vitacyan-300` - средний светлый (#66CFFF)
- `vitacyan-400` - средний (#33BFFF)
- `vitacyan-500` - основной (#009FE3)
- `vitacyan-600` - средний темный (#0080B6)
- `vitacyan-700` - темный (#006089)
- `vitacyan-800` - очень темный (#00405C)
- `vitacyan-900` - самый темный (#00202E)

### Vitacrimson (#f62658)
Акцентный красный цвет для кнопок удаления и скидок.

**Использование:**
- `bg-vitacrimson` - основной фон
- `text-vitacrimson` - основной текст
- `border-vitacrimson` - границы
- `from-vitacrimson` - градиенты

**Оттенки:**
- `vitacrimson-50` - самый светлый (#FEF2F5)
- `vitacrimson-100` - светлый (#FDE6EC)
- `vitacrimson-200` - светло-красный (#FACCD9)
- `vitacrimson-300` - средний светлый (#F799B3)
- `vitacrimson-400` - средний (#F4668D)
- `vitacrimson-500` - основной (#f62658)
- `vitacrimson-600` - средний темный (#DD1E4E)
- `vitacrimson-700` - темный (#C41A44)
- `vitacrimson-800` - очень темный (#9B1536)
- `vitacrimson-900` - самый темный (#721028)

### Vitablue (#265bf6)
Основной синий цвет для кнопок и ссылок.

**Использование:**
- `bg-vitablue` - основной фон
- `text-vitablue` - основной текст
- `border-vitablue` - границы
- `from-vitablue` - градиенты

**Оттенки:**
- `vitablue-50` - самый светлый (#F0F4FF)
- `vitablue-100` - светлый (#E0E9FF)
- `vitablue-200` - светло-синий (#C7D6FF)
- `vitablue-300` - средний светлый (#A5B8FF)
- `vitablue-400` - средний (#7C95FF)
- `vitablue-500` - основной (#265bf6)
- `vitablue-600` - средний темный (#1E4AE8)
- `vitablue-700` - темный (#1A3FD1)
- `vitablue-800` - очень темный (#1A36B8)
- `vitablue-900` - самый темный (#1B3194)

## Примеры использования

### Кнопки
```jsx
// Основная кнопка (теперь использует Vitablue по умолчанию)
<Button>
  Добавить в корзину
</Button>

// Кнопка с Vitacyan
<Button className="bg-vitacyan text-white hover:bg-vitacyan-600">
  Специальное действие
</Button>

// Кнопка удаления
<Button className="text-vitacrimson hover:text-vitacrimson-700">
  <Trash2 className="h-4 w-4" />
</Button>
```

### Значки скидок
```jsx
<Badge className="bg-vitacrimson text-white font-semibold">
  -20%
</Badge>
```

### Градиенты
```jsx
<div className="bg-gradient-to-r from-vitacyan to-vitacrimson">
  Градиент от Vitacyan к Vitacrimson
</div>
```

### Состояния wishlist
```jsx
<Button className={`${isInWishlist ? 'text-vitacrimson bg-vitacrimson-50' : ''}`}>
  <Heart className={`${isInWishlist ? 'fill-current' : ''}`} />
</Button>
```
