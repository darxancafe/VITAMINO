import { UserOrders } from '@/components/UserOrders';

export default function OrdersPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">
            Мои заказы
          </h1>
          <UserOrders />
        </div>
      </div>
    </div>
  );
}
