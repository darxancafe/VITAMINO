export interface ProductImage {
  id: string;
  sourceUrl: string;
  altText?: string;
  mediaDetails: {
    width: number;
    height: number;
  };
}

export interface ProductCategory {
  id: string;
  name: string;
  slug: string;
  description?: string;
  count?: number;
  image?: {
    sourceUrl: string;
    altText?: string;
    mediaDetails: {
      width: number;
      height: number;
    };
  };
  parent?: {
    node: {
      id: string;
      name: string;
      slug: string;
    };
  };
}

export interface ProductAttribute {
  id: string;
  name: string;
  options: string[];
  visible: boolean;
}

export interface ProductVariation {
  id: string;
  name: string;
  price: string;
  regularPrice: string;
  salePrice?: string;
  onSale: boolean;
  stockStatus: string;
  stockQuantity?: number;
}

export interface Product {
  id: string;
  databaseId: number;
  name: string;
  slug: string;
  description?: string;
  shortDescription?: string;
  price: string;
  regularPrice: string;
  salePrice?: string;
  onSale: boolean;
  stockStatus: string;
  stockQuantity?: number;
  featured: boolean;
  status: string;
  type: string;
  image?: ProductImage;
  images?: {
    nodes: ProductImage[];
  };
  productCategories: {
    nodes: ProductCategory[];
  };
  attributes: {
    nodes: ProductAttribute[];
  };
  variations?: {
    nodes: ProductVariation[];
  };
}

export interface ProductsResponse {
  products: {
    pageInfo: {
      hasNextPage: boolean;
      hasPreviousPage: boolean;
      startCursor?: string;
      endCursor?: string;
    };
    edges: {
      node: Product;
    }[];
  };
}

export interface ProductResponse {
  product: Product;
}

export interface CategoriesResponse {
  productCategories: {
    nodes: ProductCategory[];
  };
}

export interface FeaturedProductsResponse {
  products: {
    edges: {
      node: Product;
    }[];
  };
}

export interface ProductsByCategoryResponse {
  products: {
    pageInfo: {
      hasNextPage: boolean;
      hasPreviousPage: boolean;
      startCursor?: string;
      endCursor?: string;
    };
    edges: {
      node: Product;
    }[];
  };
}
