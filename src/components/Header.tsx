'use client';

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { SearchBarQuery } from "@/components/search/SearchBarQuery";
import { MiniCart } from "@/components/MiniCart";
import { MiniWishlist } from "@/components/MiniWishlist";
import { Package } from "lucide-react";

interface HeaderProps {
  className?: string;
}

export function Header({ className = "" }: HeaderProps) {
  return (
    <header className={`bg-white shadow-sm ${className}`}>
      <div className="container py-4 md:py-6">
        {/* Desktop Layout (md и выше) */}
        <div className="hidden md:flex items-center justify-between">
          {/* Логотип */}
          <Link href="/" className="flex items-center gap-3 hover:opacity-90 transition-opacity">
            <Image
              src="/assets/images/logo/vitamino-header-logo--full.svg"
              alt="VITAMINO Store"
              width={160}
              height={40}
              priority
              className="h-10 w-auto"
            />
          </Link>
          
          {/* Поиск */}
          <div className="flex-1 max-w-2xl mx-8">
            <SearchBarQuery 
              placeholder="Поиск витаминов и БАДов..."
              className="w-full"
            />
          </div>
          
          {/* Навигация */}
          <div className="flex items-center gap-4">
            <Link href="/products">
              <Button variant="outline" className="flex items-center gap-2">
                <Package className="h-4 w-4" />
                Продукты
              </Button>
            </Link>
            <MiniWishlist />
            <MiniCart />
          </div>
        </div>

        {/* Mobile Layout (меньше md) */}
        <div className="flex flex-col gap-4 md:hidden">
          {/* Первая строка: Логотип */}
          <div className="flex items-center justify-center">
            <Link href="/" className="hover:opacity-90 transition-opacity">
              <Image
                src="/assets/images/logo/vitamino-header-logo.svg"
                alt="VITAMINO Store"
                width={120}
                height={40}
                priority
                className="h-8 w-auto"
              />
            </Link>
          </div>
          
          {/* Вторая строка: Только поиск */}
          <div className="w-full">
            <SearchBarQuery 
              placeholder="Поиск витаминов и БАДов..."
              className="w-full"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
