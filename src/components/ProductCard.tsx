"use client";

import { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, Heart, Package } from "lucide-react";
import { Product } from "@/types/product";
import { useCartStore } from "@/store/cart";
import { useWishlistStore } from "@/store/wishlist";
import { toast } from "sonner";
import Image from "next/image";

interface ProductCardProps {
  product: Product;
  variant?: "default" | "compact" | "detailed";
}

export function ProductCard({
  product,
  variant = "default",
}: ProductCardProps) {
  const { addItem } = useCartStore();
  const {
    addItem: addToWishlist,
    removeItem: removeFromWishlist,
    isInWishlist,
  } = useWishlistStore();
  const [isClient, setIsClient] = useState(false);
  const [isInWishlistItem, setIsInWishlistItem] = useState(false);

  const mainImage = product.image || product.images?.nodes?.[0];
  const price =
    product.onSale && product.salePrice ? product.salePrice : product.price;
  const regularPrice = product.regularPrice;
  const discountPercentage =
    product.onSale && regularPrice && price
      ? Math.round(
          ((parseFloat(regularPrice) - parseFloat(price)) /
            parseFloat(regularPrice)) *
            100
        )
      : 0;

  // Функция для форматирования цены
  const formatPrice = (priceStr: string | null | undefined) => {
    if (!priceStr) return "0";
    const cleanPrice = priceStr.replace(/&nbsp;/g, " ").replace(/[^\d.,]/g, "");
    const numPrice = parseFloat(cleanPrice.replace(",", "."));
    return isNaN(numPrice) ? priceStr : numPrice.toLocaleString("ru-RU");
  };

  useEffect(() => {
    setIsClient(true);
    setIsInWishlistItem(isInWishlist(product.databaseId.toString()));
  }, [isInWishlist, product.databaseId]);

  const handleAddToCart = () => {
    addItem({
      id: product.databaseId.toString(),
      name: product.name,
      price: parseFloat(price),
      image: mainImage?.sourceUrl,
      description: product.shortDescription || product.description,
    });
    toast.success(`Товар ${product.name} добавлен в корзину!`, {
      duration: 3000,
    });
  };

  const handleWishlistToggle = () => {
    const productId = product.databaseId.toString();

    if (isInWishlistItem) {
      removeFromWishlist(productId);
      setIsInWishlistItem(false);
      toast.error(`Товар ${product.name} удален из списка желаний!`, {
        duration: 3000,
      });
    } else {
      addToWishlist({
        id: productId,
        name: product.name,
        price: parseFloat(price),
        image: mainImage?.sourceUrl,
        description: product.shortDescription || product.description,
      });
      setIsInWishlistItem(true);
      toast.success(`Товар ${product.name} добавлен в список желаний!`, {
        duration: 3000,
      });
    }
  };

  if (variant === "compact") {
    return (
      <Card className="group hover:shadow-md transition-all duration-200">
        <div className="flex gap-3 p-3">
          <div className="relative w-16 h-16 flex-shrink-0">
            {mainImage ? (
              <Image
                src={mainImage.sourceUrl}
                alt={mainImage.altText || product.name}
                fill
                className="object-cover rounded"
              />
            ) : (
              <div className="w-full h-full bg-gray-200 rounded flex items-center justify-center">
                <Package className="h-6 w-6 text-gray-400" />
              </div>
            )}
          </div>

          <div className="flex-1 min-w-0">
            <h3 className="font-medium text-sm line-clamp-1 mb-1">
              {product.name}
            </h3>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-sm font-semibold text-primary">
                {formatPrice(price)} UZS
              </span>
              {product.onSale && regularPrice !== price && (
                <span className="text-xs text-black line-through decoration-red-500">
                  {formatPrice(regularPrice)} UZS
                </span>
              )}
            </div>
            <div className="flex gap-2">
              <Button
                size="sm"
                onClick={handleAddToCart}
                className="h-7 text-xs flex-1"
              >
                <ShoppingCart className="h-3 w-3 mr-1" />В корзину
              </Button>
              <Button
                size="sm"
                variant="outline"
                className={`h-7 w-7 p-0 ${
                  isClient && isInWishlistItem
                    ? "text-vitacrimson bg-vitacrimson-50"
                    : ""
                }`}
                onClick={handleWishlistToggle}
              >
                <Heart
                  className={`h-8 w-8 ${
                    isClient && isInWishlistItem ? "heart-active" : ""
                  }`}
                />
              </Button>
            </div>
          </div>
        </div>
      </Card>
    );
  }

  if (variant === "detailed") {
    return (
      <Card className="group hover:shadow-xl transition-all duration-300 border-2 hover:border-primary/20">
        <CardHeader className="p-0">
          <div className="relative aspect-square overflow-hidden rounded-t-lg">
            {mainImage ? (
              <Image
                src={mainImage.sourceUrl}
                alt={mainImage.altText || product.name}
                fill
                className="object-cover"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                <Package className="h-16 w-16 text-gray-400" />
              </div>
            )}

            <div className="absolute top-3 left-3 flex flex-col gap-2">
              {product.onSale && (
                <Badge className="bg-vitacrimson text-white font-semibold">
                  -{discountPercentage}%
                </Badge>
              )}
              <div className="flex items-center gap-1 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full">
                <div
                  className={`w-2 h-2 rounded-full ${
                    product.stockStatus === "IN_STOCK"
                      ? "bg-green-500"
                      : "bg-orange-500"
                  }`}
                ></div>
                <span className="text-xs text-gray-700">
                  {product.stockStatus === "IN_STOCK"
                    ? "В наличии"
                    : "По предзаказу"}
                </span>
              </div>
            </div>

            <div className="absolute top-4 right-4 flex flex-col gap-2">
              <Button
                size="icon"
                variant="secondary"
                className={`h-8 w-8 ${
                  isClient && isInWishlistItem
                    ? "text-vitacrimson bg-vitacrimson-50"
                    : ""
                }`}
                onClick={handleWishlistToggle}
              >
                <Heart
                  className={`h-8 w-8 ${
                    isClient && isInWishlistItem ? "heart-active" : ""
                  }`}
                />
              </Button>
            </div>
          </div>
        </CardHeader>

        <CardContent className="p-6">
          {/* Статус товара */}
          <div className="flex items-center gap-1 mb-2">
            <div
              className={`w-2 h-2 rounded-full ${
                product.stockStatus === "IN_STOCK"
                  ? "bg-green-500"
                  : "bg-orange-400"
              }`}
            ></div>
            <span className="text-sm font-medium">
              {product.stockStatus === "IN_STOCK"
                ? "В наличии"
                : "По предзаказу"}
            </span>
          </div>

          <div className="mb-3">
            <h3 className="text-xl font-bold line-clamp-2 mb-2 group-hover:text-primary transition-colors min-h-[3rem]">
              {product.name}
            </h3>
          </div>

          <div className="flex items-center gap-2 mb-4">
            <span className="text-2xl font-bold text-primary">
              {formatPrice(price)} UZS
            </span>
            {product.onSale && regularPrice !== price && (
              <span className="text-lg text-black line-through decoration-red-500">
                {formatPrice(regularPrice)} UZS
              </span>
            )}
          </div>

          {product.productCategories.nodes.length > 0 && (
            <div className="flex flex-wrap gap-1 mb-4">
              {product.productCategories.nodes.slice(0, 2).map((category) => (
                <Badge key={category.id} variant="outline" className="text-xs">
                  {category.name}
                </Badge>
              ))}
            </div>
          )}
        </CardContent>

        <CardFooter className="p-6 pt-0">
          <Button
            onClick={handleAddToCart}
            disabled={product.stockStatus !== "IN_STOCK"}
            className="w-full h-12 text-base font-medium"
            size="lg"
          >
            <ShoppingCart className="h-5 w-5 mr-2" />
            Добавить в корзину
          </Button>
        </CardFooter>
      </Card>
    );
  }

  // Default variant
  return (
    <Card className="group hover:shadow-lg transition-all duration-300 relative">
      <CardHeader className="p-0">
        <div className="relative aspect-square overflow-hidden rounded-t-lg">
          {mainImage ? (
            <Image
              src={mainImage.sourceUrl}
              alt={mainImage.altText || product.name}
              fill
              className="object-cover"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
              <Package className="h-12 w-12 text-gray-400" />
            </div>
          )}

          <div className="absolute top-2 left-2 flex flex-col gap-1">
            {product.onSale && (
              <Badge className="bg-vitacrimson text-white font-semibold text-xs">
                -{discountPercentage}%
              </Badge>
            )}
          </div>

          <Button
            size="icon"
            variant="ghost"
            className={`absolute top-2 right-2 h-8 w-8 ${
              isClient && isInWishlistItem
                ? "text-vitacrimson bg-vitacrimson-50"
                : ""
            }`}
            onClick={handleWishlistToggle}
          >
            <Heart
              className={`h-6 w-6 ${
                isClient && isInWishlistItem ? "heart-active" : ""
              }`}
            />
          </Button>
        </div>
      </CardHeader>

      <CardContent className="sm:p-4 md:p-6">
        {/* Статус товара */}
        <div className="flex items-center gap-1 mb-2">
          <div
            className={`w-2 h-2 rounded-full ${
              product.stockStatus === "IN_STOCK"
                ? "bg-green-500"
                : "bg-orange-400"
            }`}
          ></div>
          <span className="text-sm font-medium">
            {product.stockStatus === "IN_STOCK" ? "В наличии" : "По предзаказу"}
          </span>
        </div>

        {/* Заголовок с минимальной высотой в две строки */}
        <h3 className="font-semibold line-clamp-2 mb-3 group-hover:text-primary transition-colors min-h-[2.5rem]">
          {product.name}
        </h3>

        <div className="flex items-center gap-2">
          <span className="text-lg font-bold text-primary">
            {formatPrice(price)} UZS
          </span>
          {product.onSale && regularPrice !== price && (
            <span className="text-sm text-black line-through decoration-red-500">
              {formatPrice(regularPrice)} UZS
            </span>
          )}
        </div>
      </CardContent>

      {/* Кнопка "В корзину" появляется при наведении */}
      <div className="bg-white absolute bottom-[-3.5rem] left-0 right-0 rounded-b-lg sm:p-4 md:p-6 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-3 group-hover:translate-y-0 z-10 shadow-lg">
        <Button
          onClick={handleAddToCart}
          disabled={product.stockStatus !== "IN_STOCK"}
          className="w-full animate-in slide-in-from-bottom-2 duration-300"
        >
          <ShoppingCart className="h-4 w-4 mr-2" />В корзину
        </Button>
      </div>
    </Card>
  );
}
