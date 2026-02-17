// Event Flashcard Component - Displays order details in a flashcard style
import React, { useEffect } from 'react';
import { Order, Language } from '../types/order';
import { t, getCustomerName, getCakeType } from '../utils/translations';
import { format } from 'date-fns';
import { X, User, Calendar, Package, DollarSign, Truck, Phone, Clock, Star } from 'lucide-react';
import { Badge } from './ui/badge';

interface EventFlashcardProps {
  order: Order | null;
  language: Language;
  onClose: () => void;
}

export function EventFlashcard({ order, language, onClose }: EventFlashcardProps) {
  useEffect(() => {
    if (order) {
      // Auto-close after 8 seconds
      const timer = setTimeout(() => {
        onClose();
      }, 8000);

      return () => clearTimeout(timer);
    }
  }, [order, onClose]);

  if (!order) return null;

  // Calculate urgency
  const now = new Date();
  const deadline = new Date(order.deadline);
  const hoursUntilDeadline = (deadline.getTime() - now.getTime()) / (1000 * 60 * 60);
  
  let urgencyColor = 'bg-green-500';
  let urgencyText = t('future', language);
  let borderColor = '#5D4037';
  let bgGradient = 'from-green-50 to-green-100';
  
  if (hoursUntilDeadline <= 24) {
    urgencyColor = 'bg-red-500';
    urgencyText = t('urgentToday', language);
    borderColor = '#5D4037';
    bgGradient = 'from-red-50 to-red-100';
  } else if (hoursUntilDeadline <= 48) {
    urgencyColor = 'bg-yellow-500';
    urgencyText = t('upcomingTomorrow', language);
    borderColor = '#5D4037';
    bgGradient = 'from-yellow-50 to-yellow-100';
  }

  // Animation for card entrance
  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-in fade-in duration-300"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-2xl transform transition-all animate-in zoom-in-95 duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Flashcard with wavy border */}
        <div 
          className="relative rounded-3xl shadow-2xl overflow-hidden"
          style={{
            border: '4px solid',
            borderColor: borderColor,
            borderRadius: '24px',
            position: 'relative'
          }}
        >
          {/* Wavy border effect using SVG */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 10 }}>
            <defs>
              <filter id="wavy">
                <feTurbulence baseFrequency="0.02" numOctaves="3" result="noise" seed="2" />
                <feDisplacementMap in="SourceGraphic" in2="noise" scale="3" />
              </filter>
            </defs>
            <rect 
              x="0" 
              y="0" 
              width="100%" 
              height="100%" 
              fill="none" 
              stroke={borderColor}
              strokeWidth="4"
              rx="24"
              filter="url(#wavy)"
            />
          </svg>
          
          {/* Background gradient */}
          <div className={`absolute inset-0 bg-gradient-to-br ${bgGradient}`}></div>

          {/* Content */}
          <div className="relative p-8">
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-100 transition-colors"
            >
              <X className="w-5 h-5 text-gray-600" />
            </button>

            {/* Header */}
            <div className="text-center mb-6">
              <div className={`inline-flex items-center justify-center px-6 py-2 rounded-full ${urgencyColor} text-white font-bold text-lg mb-4`}>
                <Clock className="w-5 h-5 mr-2" />
                {urgencyText.toUpperCase()}
              </div>
              
              <h2 className="text-4xl font-bold text-gray-800 mb-2">
                {getCustomerName(order.customerName, order.customerNameKey, language)}
                {order.isRegularCustomer && (
                  <Star className="inline-block w-8 h-8 ml-2 text-yellow-500 fill-yellow-500" />
                )}
              </h2>
              
              <p className="text-xl text-gray-600">
                {getCakeType(order.cakeType, order.cakeTypeKey, language)} - {order.size}
              </p>
            </div>

            {/* Details Grid */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              {/* Deadline */}
              <div className="bg-white rounded-xl p-4 shadow-md">
                <div className="flex items-start gap-3">
                  <div className={`w-12 h-12 ${urgencyColor} rounded-lg flex items-center justify-center flex-shrink-0`}>
                    <Calendar className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-gray-600 mb-1">
                      {t('deadline', language)}
                    </p>
                    <p className="text-lg font-bold text-gray-800">
                      {format(new Date(order.deadline), 'MMM dd, yyyy')}
                    </p>
                    <p className="text-md font-semibold text-gray-700">
                      {format(new Date(order.deadline), 'hh:mm a')}
                    </p>
                  </div>
                </div>
              </div>

              {/* Delivery Mode */}
              <div className="bg-white rounded-xl p-4 shadow-md">
                <div className="flex items-start gap-3">
                  <div className={`w-12 h-12 ${
                    order.deliveryMode === 'pickup' ? 'bg-blue-500' : 'bg-purple-500'
                  } rounded-lg flex items-center justify-center flex-shrink-0`}>
                    <Truck className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-gray-600 mb-1">
                      {t('deliveryMode', language)}
                    </p>
                    <p className="text-lg font-bold text-gray-800">
                      {t(order.deliveryMode, language).toUpperCase()}
                    </p>
                  </div>
                </div>
              </div>

              {/* Payment Status */}
              <div className="bg-white rounded-xl p-4 shadow-md">
                <div className="flex items-start gap-3">
                  <div className={`w-12 h-12 ${
                    order.isPaid ? 'bg-green-600' : 'bg-red-600'
                  } rounded-lg flex items-center justify-center flex-shrink-0`}>
                    <DollarSign className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-gray-600 mb-1">
                      {t('paymentType', language)}
                    </p>
                    <p className="text-lg font-bold text-gray-800">
                      {t(order.paymentType, language)}
                    </p>
                    <Badge className={`mt-1 ${
                      order.isPaid 
                        ? 'bg-green-600 hover:bg-green-700' 
                        : 'bg-red-600 hover:bg-red-700'
                    }`}>
                      {order.isPaid ? t('paid', language) : t('unpaid', language)}
                    </Badge>
                  </div>
                </div>
              </div>

              {/* Occasion */}
              <div className="bg-white rounded-xl p-4 shadow-md">
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 bg-pink-500 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Package className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-gray-600 mb-1">
                      {t('occasion', language)}
                    </p>
                    <p className="text-lg font-bold text-gray-800 capitalize">
                      {t(order.occasion, language)}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Status Badge */}
            <div className="text-center">
              <Badge className={`text-lg px-6 py-2 ${
                order.status === 'done' ? 'bg-green-600 hover:bg-green-700' :
                order.status === 'in-progress' ? 'bg-blue-600 hover:bg-blue-700' :
                'bg-gray-600 hover:bg-gray-700'
              }`}>
                {language === 'en' && `Status: ${order.status.toUpperCase()}`}
                {language === 'hi' && `स्थिति: ${t(order.status, language).toUpperCase()}`}
                {language === 'kn' && `ಸ್ಥಿತಿ: ${t(order.status, language).toUpperCase()}`}
                {language === 'te' && `స్థితి: ${t(order.status, language).toUpperCase()}`}
              </Badge>
            </div>

            {/* Transaction ID if available */}
            {order.transactionId && (
              <div className="mt-4 bg-white rounded-xl p-3 shadow-md text-center">
                <p className="text-sm text-gray-600">
                  {t('transactionId', language)}: <span className="font-mono font-bold text-gray-800">{order.transactionId}</span>
                </p>
              </div>
            )}

            {/* Auto-close timer */}
            <div className="mt-6 text-center">
              <p className="text-sm text-gray-600">
                {language === 'en' && '⏱️ Auto-closing in 8 seconds...'}
                {language === 'hi' && '⏱️ 8 सेकंड में स्वतः बंद हो रहा है...'}
                {language === 'kn' && '⏱️ 8 ಸೆಕೆಂಡುಗಳಲ್ಲಿ ಸ್ವಯಂ ಮುಚ್ಚುತ್ತಿದೆ...'}
                {language === 'te' && '⏱️ 8 సెకన్లలో స్వయంచాలకంగా మూసివేస్తోంది...'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}