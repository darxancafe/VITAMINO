import { Suspense } from 'react';
import { SearchBarQuery } from '@/components/search/SearchBarQuery';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { prefetchSearch } from '@/lib/search/ssr';
import QueryProvider from '@/providers/QueryProvider';

interface SearchPageProps {
  searchParams: Promise<{ q?: string }>;
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const { q: searchQuery } = await searchParams;
  
  // SSR префетчинг если есть поисковый запрос
  let dehydratedState;
  if (searchQuery && searchQuery.length >= 2) {
    dehydratedState = await prefetchSearch(searchQuery);
  }

  return (
    <QueryProvider dehydratedState={dehydratedState}>
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <Header />
        
        <main className="flex-grow py-8">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h1 className="text-3xl font-bold text-gray-900 mb-8">
                {searchQuery ? `Результаты поиска: "${searchQuery}"` : 'Поиск товаров'}
              </h1>
              
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <Suspense fallback={<div className="text-gray-500">Загрузка поиска...</div>}>
                  <SearchBarQuery 
                    placeholder="Поиск витаминов и БАДов..."
                    className="w-full mb-6"
                  />
                </Suspense>
                
                {searchQuery && (
                  <div className="mt-6">
                    <p className="text-gray-600 text-sm">
                      {dehydratedState ? 
                        '⚡ Результаты предзагружены на сервере (SSR)' : 
                        '🔄 Загрузка результатов...'
                      }
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </main>
        
        <Footer />
      </div>
    </QueryProvider>
  );
}
