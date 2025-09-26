// Generated types for WooCommerce GraphQL
export interface SearchAllQueryVariables {
  search: string;
  first: number;
}

export interface ProductImage {
  sourceUrl?: string | null;
}

export interface SimpleProduct {
  __typename?: 'SimpleProduct';
  id: string;
  name: string;
  slug: string;
  sku?: string | null;
  description?: string | null;
  shortDescription?: string | null;
  price?: string | null;
  regularPrice?: string | null;
  salePrice?: string | null;
  onSale: boolean;
  image?: ProductImage | null;
}

export interface VariableProduct {
  __typename?: 'VariableProduct';
  id: string;
  name: string;
  slug: string;
  sku?: string | null;
  description?: string | null;
  shortDescription?: string | null;
  price?: string | null;
  onSale: boolean;
  image?: ProductImage | null;
}

export type Product = SimpleProduct | VariableProduct;

export interface ProductEdge {
  node: Product;
}

export interface ProductConnection {
  edges: ProductEdge[];
}

export interface ProductCategory {
  id: string;
  name: string;
  slug: string;
  description?: string | null;
  image?: ProductImage | null;
}

export interface ProductCategoryConnection {
  nodes: ProductCategory[];
}

export interface SearchAllQuery {
  products?: ProductConnection | null;
  productCategories?: ProductCategoryConnection | null;
}

export interface SearchResponse {
  data: SearchAllQuery;
  source: 'graphql' | 'mock';
}
