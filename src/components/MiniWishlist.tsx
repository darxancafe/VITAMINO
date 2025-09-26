'use client';

import { useState, useEffect } from 'react';
import { useWishlistStore } from '@/store/wishlist';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Heart } from 'lucide-react';
import Link from 'next/link';

export function MiniWishlist() {
  const { getTotalItems, items } = useWishlistStore();
  const [totalItems, setTotalItems] = useState(0);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    const items = getTotalItems();
    setTotalItems(items || 0);
  }, [getTotalItems, items]);

  return (
    <Button 
      variant="ghost" 
      className="flex flex-col items-center gap-1 p-2 h-auto border-0 hover:bg-gray-50 group"
      asChild
    >
      <Link href="/wishlist" className="group">
        <div className="relative">
          <Heart 
            size={24} 
            strokeWidth={2} 
            style={{ width: '24px', height: '24px' }}
            className="text-black transition-colors group-hover:text-[#265bf6]"
          />
          {isClient && totalItems > 0 && (
            <Badge 
              variant="vitacrimson"
              className="absolute -top-2 -right-3 h-4 w-4 flex items-center justify-center p-0 text-[10px]"
            >
              {totalItems}
            </Badge>
          )}
        </div>
        <span className="text-xs text-center text-black group-hover:text-[#265bf6] transition-colors">Избранное</span>
      </Link>
    </Button>
  );
}
