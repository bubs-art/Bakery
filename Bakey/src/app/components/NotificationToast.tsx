// Custom Notification Toast Component
import React, { useEffect } from 'react';
import { toast } from 'sonner';
import { Order, Language } from '../types/order';
import { t, getCustomerName, getCakeType } from '../utils/translations';
import { Package } from 'lucide-react';

interface NotificationProps {
  order: Order;
  language: Language;
}

export function showPickupNotification(order: Order, language: Language) {
  toast.custom(
    (toastId) => (
      <div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white p-6 rounded-lg shadow-2xl border-2 border-white">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center">
            <Package className="w-8 h-8 text-green-600" />
          </div>
          <div className="flex-1">
            <h3 className="text-2xl font-bold mb-1">
              {t('pickupReady', language)} {getCustomerName(order.customerName, order.customerNameKey, language).toUpperCase()}!
            </h3>
            <p className="text-lg opacity-90">
              {getCakeType(order.cakeType, order.cakeTypeKey, language)} - {order.size}
            </p>
          </div>
        </div>
      </div>
    ),
    {
      duration: 10000,
      position: 'top-center',
    }
  );
}

export function showOrderNotification(message: string, type: 'success' | 'error' | 'info' = 'success') {
  if (type === 'success') {
    toast.success(message, {
      duration: 3000,
      position: 'top-right',
    });
  } else if (type === 'error') {
    toast.error(message, {
      duration: 3000,
      position: 'top-right',
    });
  } else {
    toast.info(message, {
      duration: 3000,
      position: 'top-right',
    });
  }
}
