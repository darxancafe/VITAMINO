import { Suspense } from 'react';
import { getClient } from '@/lib/apolloClient';
import { GET_FEATURED_PRODUCTS } from '@/lib/graphql/queries';
import { FeaturedProductsResponse } from '@/types/product';
import { mockProductsResponse } from '@/lib/mockData';
import { ServerProductCard } from './ServerProductCard';
import { ProductSkeleton } from './ProductSkeleton';
import { Badge } from '@/components/ui/badge';
import { Sparkles } from 'lucide-react';

/* eslint-disable @typescript-eslint/no-explicit-any */
async function NewProductsList() {
  let products: any[] = [];
  
  try {
    const client = getClient();
    const { data, error } = await client.query<FeaturedProductsResponse>({
      query: GET_FEATURED_PRODUCTS,
      variables: {
        first: 8,
      },
      errorPolicy: 'all',
    });

    if (error) {
      console.warn('GraphQL errors:', error);
    }

    if (data?.products?.edges) {
      products = data.products.edges.map((edge) => edge.node);
    } else {
      throw new Error('No products data received');
    }
  } catch (error) {
    console.warn('GraphQL недоступен, используем демо данные:', error);
    // Используем mock данные при ошибке
    products = mockProductsResponse.products.edges.map((edge: { node: any }) => edge.node);
  }

  if (products.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="mx-auto w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-4">
          <Sparkles className="h-12 w-12 text-gray-400" />
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          Новинки скоро появятся
        </h3>
        <p className="text-gray-600">
          Следите за обновлениями нашего ассортимента
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {products.map((product: any) => (
        <div key={product.id} className="relative group">
          <ServerProductCard product={product} />
          
          {/* New Badge */}
          <div className="absolute -top-2 -right-2 z-10">
            <Badge className="bg-gradient-to-r from-pink-500 to-rose-500 text-white font-bold text-xs px-3 py-1 shadow-lg">
              <Sparkles className="h-3 w-3 mr-1" />
              НОВИНКА
            </Badge>
          </div>
        </div>
      ))}
    </div>
  );
}

function NewProductsLoading() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {Array.from({ length: 8 }).map((_, index) => (
        <div key={index} className="relative">
          <ProductSkeleton count={1} variant="default" />
          <div className="absolute -top-2 -right-2 z-10">
            <div className="bg-gradient-to-r from-pink-500 to-rose-500 text-white font-bold text-xs px-3 py-1 rounded-full shadow-lg animate-pulse">
              <Sparkles className="h-3 w-3 mr-1 inline" />
              НОВИНКА
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function NewProductsGrid() {
  return (
    <Suspense fallback={<NewProductsLoading />}>
      <NewProductsList />
    </Suspense>
  );
}
