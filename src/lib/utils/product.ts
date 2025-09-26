import { Product } from '@/lib/graphql/types';

/**
 * Вычисляет процент скидки для товара
 */
export function calculateDiscountPercentage(product: Product): number {
  if (!product.onSale) return 0;
  
  // Проверяем что это SimpleProduct с ценами
  if (product.__typename === 'SimpleProduct' && product.regularPrice && product.salePrice) {
    const regular = parseFloat(product.regularPrice.replace(/[^\d.]/g, ''));
    const sale = parseFloat(product.salePrice.replace(/[^\d.]/g, ''));
    
    if (regular > 0 && sale > 0 && regular > sale) {
      return Math.round(((regular - sale) / regular) * 100);
    }
  }
  
  return 0;
}

/**
 * Очищает цену от HTML entities
 */
export function cleanPrice(price?: string | null): string | undefined {
  if (!price) return undefined;
  return price.replace(/&nbsp;/g, ' ');
}

/**
 * Получает URL изображения товара
 */
export function getProductImageUrl(product: Product): string | undefined {
  return product.image?.sourceUrl || undefined;
}
