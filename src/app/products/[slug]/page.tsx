import { Suspense } from 'react'
import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { SingleProductClient } from '@/components/products/SingleProductClient'
import { SingleProductSkeleton } from '@/components/products/SingleProductSkeleton'

// Генерация метаданных для SEO
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  
  // В реальном проекте здесь будет запрос к GraphQL
  const productName = slug.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())
  
  return {
    title: `${productName} - VITAMINO Store`,
    description: `Купить ${productName} в интернет-магазине VITAMINO. Высокое качество, быстрая доставка по Узбекистану.`,
    openGraph: {
      title: `${productName} - VITAMINO Store`,
      description: `Купить ${productName} в интернет-магазине VITAMINO`,
      type: 'website',
    },
  }
}

// Интерфейс для товара
interface Product {
  id: string
  name: string
  slug: string
  sku: string
  price: string
  regularPrice?: string
  salePrice?: string
  onSale: boolean
  description: string
  shortDescription: string
  stockStatus: string
  stockQuantity?: number
  images: Array<{
    id: string
    sourceUrl: string
    altText: string
  }>
  categories: Array<{
    id: string
    name: string
    slug: string
  }>
  attributes: Array<{
    id: string
    name: string
    options: string[]
  }>
}

// Моковые данные для демонстрации
const mockProducts: Record<string, Product> = {
  'vitamin-d3-5000': {
    id: '1',
    name: 'Витамин D3 5000 IU',
    slug: 'vitamin-d3-5000',
    sku: 'VIT-D3-5000',
    price: '45,000 UZS',
    regularPrice: '55,000 UZS',
    salePrice: '45,000 UZS',
    onSale: true,
    description: `
      <h3>Описание</h3>
      <p>Высококачественный витамин D3 (холекальциферол) в дозировке 5000 МЕ для поддержания здоровья костей, иммунной системы и общего благополучия.</p>
      
      <h3>Преимущества</h3>
      <ul>
        <li>Поддерживает здоровье костей и зубов</li>
        <li>Укрепляет иммунную систему</li>
        <li>Способствует усвоению кальция</li>
        <li>Поддерживает мышечную функцию</li>
        <li>Улучшает настроение</li>
      </ul>
      
      <h3>Способ применения</h3>
      <p>Принимать по 1 капсуле в день во время еды или по рекомендации врача.</p>
      
      <h3>Состав</h3>
      <p>Витамин D3 (холекальциферол) - 5000 МЕ (125 мкг)</p>
    `,
    shortDescription: 'Высококачественный витамин D3 для поддержания иммунитета и здоровья костей',
    stockStatus: 'IN_STOCK',
    stockQuantity: 50,
    images: [
      {
        id: '1',
        sourceUrl: '/api/placeholder/600/600',
        altText: 'Витамин D3 5000 IU'
      },
      {
        id: '2',
        sourceUrl: '/api/placeholder/600/600',
        altText: 'Витамин D3 5000 IU - вид сзади'
      },
      {
        id: '3',
        sourceUrl: '/api/placeholder/600/600',
        altText: 'Витамин D3 5000 IU - состав'
      }
    ],
    categories: [
      { id: '1', name: 'Витамины', slug: 'vitamins' },
      { id: '2', name: 'Иммунитет', slug: 'immunity' }
    ],
    attributes: [
      {
        id: '1',
        name: 'Дозировка',
        options: ['5000 IU']
      },
      {
        id: '2',
        name: 'Форма выпуска',
        options: ['Капсулы']
      },
      {
        id: '3',
        name: 'Количество',
        options: ['60 капсул']
      }
    ]
  },
  'omega-3-1000': {
    id: '2',
    name: 'Омега-3 1000mg',
    slug: 'omega-3-1000',
    sku: 'OMEGA-3-1000',
    price: '65,000 UZS',
    onSale: false,
    description: `
      <h3>Описание</h3>
      <p>Высококонцентрированные жирные кислоты Омега-3 из рыбьего жира для поддержания здоровья сердца, мозга и зрения.</p>
      
      <h3>Преимущества</h3>
      <ul>
        <li>Поддерживает здоровье сердечно-сосудистой системы</li>
        <li>Улучшает работу мозга и память</li>
        <li>Поддерживает здоровье глаз</li>
        <li>Обладает противовоспалительными свойствами</li>
        <li>Улучшает состояние кожи</li>
      </ul>
      
      <h3>Способ применения</h3>
      <p>Принимать по 1-2 капсулы в день во время еды.</p>
      
      <h3>Состав</h3>
      <p>Рыбий жир - 1000 мг, включая EPA - 300 мг, DHA - 200 мг</p>
    `,
    shortDescription: 'Жирные кислоты для здоровья сердца и мозга',
    stockStatus: 'IN_STOCK',
    stockQuantity: 30,
    images: [
      {
        id: '4',
        sourceUrl: '/api/placeholder/600/600',
        altText: 'Омега-3 1000mg'
      }
    ],
    categories: [
      { id: '3', name: 'БАДы', slug: 'supplements' },
      { id: '4', name: 'Сердце', slug: 'heart' }
    ],
    attributes: [
      {
        id: '4',
        name: 'Дозировка',
        options: ['1000mg']
      },
      {
        id: '5',
        name: 'Количество',
        options: ['90 капсул']
      }
    ]
  }
}

interface ProductPageProps {
  params: Promise<{ slug: string }>
}

// Функция для получения товара (в реальном проекте - GraphQL запрос)
async function getProduct(slug: string): Promise<Product | null> {
  // Симуляция задержки API
  await new Promise(resolve => setTimeout(resolve, 100))
  
  return mockProducts[slug] || null
}

// Функция для получения похожих товаров
async function getRelatedProducts(productId: string): Promise<Product[]> {
  // В реальном проекте - запрос к GraphQL
  const allProducts = Object.values(mockProducts)
  return allProducts.filter(p => p.id !== productId).slice(0, 4)
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params
  
  // Загружаем данные товара
  const product = await getProduct(slug)
  
  // Если товар не найден - показываем 404
  if (!product) {
    notFound()
  }
  
  // Загружаем похожие товары
  const relatedProducts = await getRelatedProducts(product.id)

  return (
    <div className="min-h-screen bg-gray-50">
      <Suspense fallback={<SingleProductSkeleton />}>
        <SingleProductClient 
          product={product}
          relatedProducts={relatedProducts}
        />
      </Suspense>
    </div>
  )
}
