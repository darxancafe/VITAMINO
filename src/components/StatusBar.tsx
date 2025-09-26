'use client';

import { MiniCart } from './MiniCart';
import { MiniWishlist } from './MiniWishlist';

export function StatusBar() {
  return (
    <div className="bg-gray-100 border-b px-4 py-2">
      <div className="container mx-auto flex justify-between items-center">
        <div className="text-sm text-gray-600">
          VITAMINO Store
        </div>
        <div className="flex items-center gap-4">
          <MiniWishlist />
          <MiniCart />
        </div>
      </div>
    </div>
  );
}
