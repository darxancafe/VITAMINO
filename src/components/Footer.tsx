'use client';

import { Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-pink-500 to-rose-500 rounded-lg flex items-center justify-center">
                <Heart className="h-6 w-6 text-white" />
              </div>
              <div>
                <h4 className="text-xl font-bold">VITAMINO</h4>
                <p className="text-sm text-gray-400">Витамины и БАДы для здоровья</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Ваш надежный партнер в поддержании здоровья и красоты. Только качественные витамины и биологически активные добавки.
            </p>
          </div>
          
          <div>
            <h5 className="font-semibold mb-4">Каталог</h5>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Витамины</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Минералы</a></li>
              <li><a href="#" className="hover:text-white transition-colors">БАДы</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Для детей</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Спортивное питание</a></li>
            </ul>
          </div>
          
          <div>
            <h5 className="font-semibold mb-4">Поддержка</h5>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Доставка и оплата</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Гарантии</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Контакты</a></li>
              <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-white transition-colors">AI Консультант</a></li>
            </ul>
          </div>
          
          <div>
            <h5 className="font-semibold mb-4">Контакты</h5>
            <div className="space-y-2 text-sm text-gray-400">
              <p>📞 +998 90 123 45 67</p>
              <p>✉️ info@vitamino.uz</p>
              <p>📍 Ташкент, Узбекистан</p>
              <div className="flex gap-2 mt-4">
                <div className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center hover:bg-gray-600 transition-colors cursor-pointer">
                  <span className="text-xs">f</span>
                </div>
                <div className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center hover:bg-gray-600 transition-colors cursor-pointer">
                  <span className="text-xs">t</span>
                </div>
                <div className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center hover:bg-gray-600 transition-colors cursor-pointer">
                  <span className="text-xs">i</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-700 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            © 2024 VITAMINO Store. Все права защищены.
            <span className="ml-2">Лицензия на фармацевтическую деятельность №12345</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
