import { 
  Sparkles, 
  ArrowRight, 
  Star,
  Zap,
  Shield,
  Heart
} from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { NewProductsGrid } from './NewProductsGrid';


export function NewProductsSection() {
  return (
    <section className="py-16 bg-gradient-to-br from-vitacyan-50 via-white to-purple-50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-pink-500 to-rose-500 text-white px-5 py-2 rounded-full text-sm font-semibold mb-4">
            <Sparkles className="h-4 w-4" />
            НОВИНКИ ВИТАМИНОВ И БАДОВ
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Последние поступления
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Откройте для себя новейшие добавки и витамины для поддержания здоровья и красоты
          </p>
          
          {/* Features */}
          <div className="flex flex-wrap justify-center gap-6 mb-8">
            <div className="flex items-center gap-2 text-gray-600">
              <Star className="h-5 w-5 text-yellow-500" />
              <span className="font-medium">Премиум качество</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <Shield className="h-5 w-5 text-green-500" />
              <span className="font-medium">Сертифицировано</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <Zap className="h-5 w-5 text-vitacyan" />
              <span className="font-medium">Быстрая доставка</span>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="relative">
          <NewProductsGrid />
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Link href="/products">
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white px-8 py-3 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
            >
              Смотреть все новинки
              <ArrowRight className="h-5 w-5 ml-2" />
            </Button>
          </Link>
        </div>

        {/* Trust Indicators */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-vitacyan to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <Heart className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Для здоровья сердца
            </h3>
            <p className="text-gray-600">
              Специально подобранные витамины и минералы для поддержания сердечно-сосудистой системы
            </p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-teal-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Укрепление иммунитета
            </h3>
            <p className="text-gray-600">
              Мощные антиоксиданты и витамины для естественной защиты организма
            </p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <Zap className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Энергия и бодрость
            </h3>
            <p className="text-gray-600">
              Натуральные энергетики и адаптогены для повышения жизненного тонуса
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
