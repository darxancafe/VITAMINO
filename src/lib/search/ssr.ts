import { QueryClient, dehydrate } from '@tanstack/react-query';
import { graphqlClient } from '@/lib/graphql-client';
import { gql } from 'graphql-request';
import { SearchAllQuery, SearchAllQueryVariables } from '@/lib/graphql/types';

// GraphQL запрос для поиска (тот же что в компоненте)
const SEARCH_ALL_QUERY = gql`
  query SearchAll($search: String!, $first: Int!) {
    products(first: $first, where: { search: $search }) {
      edges {
        node {
          __typename
          id
          name
          slug
          sku
          description
          shortDescription
          image {
            sourceUrl
          }
          ... on SimpleProduct {
            price
            regularPrice
            salePrice
            onSale
          }
          ... on VariableProduct {
            price
            onSale
          }
        }
      }
    }
    productCategories(first: $first, where: { search: $search }) {
      nodes {
        id
        name
        slug
        description
        image {
          sourceUrl
        }
      }
    }
  }
`;

/**
 * Префетчинг поиска для SSR
 */
export async function prefetchSearch(search: string) {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 60 * 1000,
        retry: 1,
      },
    },
  });

  try {
    await queryClient.prefetchQuery({
      queryKey: ['search', search],
      queryFn: async () => {
        const result = await graphqlClient.request<SearchAllQuery>(SEARCH_ALL_QUERY, {
          search,
          first: 10,
        });
        
        return { data: result, source: 'graphql' as const };
      },
    });
  } catch (error) {
    // При ошибке GraphQL, префетчим mock данные
    console.warn('SSR: GraphQL недоступен, префетчим mock данные');
    
    const mockProducts = [
      {
        id: '1',
        name: 'Витамин D3 1000 МЕ',
        type: 'product' as const,
        slug: 'vitamin-d3-1000',
        sku: 'VD3-1000',
        price: '45 000 сум',
        description: 'Витамин D3 для поддержания иммунитета',
        image: '/api/placeholder/100/100'
      },
      // ... другие mock товары
    ];

    const filteredResults = mockProducts.filter(item =>
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.description?.toLowerCase().includes(search.toLowerCase())
    );

    await queryClient.prefetchQuery({
      queryKey: ['search', search],
      queryFn: async () => ({
        data: {
          products: {
            edges: filteredResults
              .filter(item => item.type === 'product')
              .map(product => ({ node: product as any }))
          },
          productCategories: {
            nodes: filteredResults.filter(item => item.type === 'category') as any[]
          }
        },
        source: 'mock' as const
      }),
    });
  }

  return dehydrate(queryClient);
}
