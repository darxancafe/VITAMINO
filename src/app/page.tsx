"use client";

import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />

      {/* Main Content */}
      <main className="flex-grow py-20">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h2 className="text-4xl font-medium text-gray-900 mb-4">
              Здесь скоро будет содержимое
            </h2>
            <p className="text-lg text-gray-600">
              Главная страница находится в разработке
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
