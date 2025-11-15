'use client';

import { useState, useEffect } from 'react';
import { useLanguage } from '@/components/LanguageProvider';
import { storage } from '@/utils/storage';
import { Order } from '@/lib/types';

export default function AdminPage() {
  const { t } = useLanguage();
  const [orders, setOrders] = useState<Order[]>([]);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  useEffect(() => {
    setOrders(storage.getOrders());
  }, []);

  const handleExportCSV = () => {
    if (orders.length === 0) {
      alert('No orders to export');
      return;
    }

    const headers = ['Order ID', 'Date', 'Customer Name', 'Phone', 'Address', 'City', 'Items', 'Total'];
    const rows = orders.map((order) => [
      order.id,
      new Date(order.createdAt).toLocaleString(),
      order.buyer.name,
      order.buyer.phone,
      order.buyer.address,
      order.buyer.city,
      order.items.map((item) => `${item.name} (x${item.qty})`).join('; '),
      `${order.total} MAD`,
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map((row) => row.map((cell) => `"${cell}"`).join(',')),
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `orders_${Date.now()}.csv`;
    link.click();
  };

  const handleClearOrders = () => {
    if (confirm('Are you sure you want to clear all orders? This action cannot be undone.')) {
      storage.clearOrders();
      setOrders([]);
      setSelectedOrder(null);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-playfair font-bold text-gray-900 mb-4">
          {t('admin_title')}
        </h1>
        
        <div className="flex gap-4">
          <button
            onClick={handleExportCSV}
            className="bg-gold hover:bg-gold-dark text-white px-6 py-2 rounded-md font-medium transition-colors duration-200"
          >
            {t('export_csv')}
          </button>
          <button
            onClick={handleClearOrders}
            className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-md font-medium transition-colors duration-200"
          >
            {t('clear_orders')}
          </button>
        </div>
      </div>

      {orders.length === 0 ? (
        <div className="bg-white border border-gray-200 rounded-lg p-8 text-center">
          <p className="text-gray-600">{t('no_orders')}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Orders List */}
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              {t('orders')} ({orders.length})
            </h2>
            {orders.map((order) => (
              <div
                key={order.id}
                onClick={() => setSelectedOrder(order)}
                className={`bg-white border rounded-lg p-4 cursor-pointer transition-all ${
                  selectedOrder?.id === order.id
                    ? 'border-gold shadow-md'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <p className="font-semibold text-gray-900">{order.buyer.name}</p>
                    <p className="text-sm text-gray-600">{order.buyer.phone}</p>
                  </div>
                  <span className="text-sm font-bold text-gold">{order.total} MAD</span>
                </div>
                <p className="text-xs text-gray-500">
                  {new Date(order.createdAt).toLocaleString()}
                </p>
                <p className="text-sm text-gray-600 mt-1">
                  {order.items.length} {t('items')}
                </p>
              </div>
            ))}
          </div>

          {/* Order Details */}
          <div className="sticky top-24">
            {selectedOrder ? (
              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                  {t('view_details')}
                </h2>

                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-gray-600">{t('order_id')}</p>
                    <p className="font-medium">{selectedOrder.id}</p>
                  </div>

                  <div>
                    <p className="text-sm text-gray-600">{t('order_date')}</p>
                    <p className="font-medium">
                      {new Date(selectedOrder.createdAt).toLocaleString()}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm text-gray-600">{t('customer')}</p>
                    <p className="font-medium">{selectedOrder.buyer.name}</p>
                    <p className="text-sm">{selectedOrder.buyer.phone}</p>
                    <p className="text-sm">
                      {selectedOrder.buyer.address}, {selectedOrder.buyer.city}
                    </p>
                    {selectedOrder.buyer.notes && (
                      <p className="text-sm text-gray-600 mt-1">
                        Notes: {selectedOrder.buyer.notes}
                      </p>
                    )}
                  </div>

                  <div>
                    <p className="text-sm text-gray-600 mb-2">{t('items')}</p>
                    <div className="space-y-2">
                      {selectedOrder.items.map((item, idx) => (
                        <div
                          key={idx}
                          className="flex justify-between text-sm border-b border-gray-100 pb-2"
                        >
                          <span>
                            {item.name} x {item.qty}
                          </span>
                          <span className="font-medium">{item.price * item.qty} MAD</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="border-t border-gray-200 pt-4">
                    <div className="flex justify-between text-lg font-bold">
                      <span>{t('total')}</span>
                      <span className="text-gold">{selectedOrder.total} MAD</span>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white border border-gray-200 rounded-lg p-8 text-center">
                <p className="text-gray-600">Select an order to view details</p>
              </div>
            )}
          </div>
        </div>
      )}

      <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-4">
        <p className="text-sm text-blue-800">
          <strong>Note:</strong> Orders are stored in browser localStorage. For production, connect
          to a backend server or use Netlify Forms.
        </p>
      </div>
    </div>
  );
}
