// Pickup Method Dialog - Shows delivery/pickup info when order is marked done
import React from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Order, Language } from '../types/order';
import { t, getCustomerName, getCakeType } from '../utils/translations';
import { Package, Truck, User, Calendar, MapPin, Phone, CheckCircle2 } from 'lucide-react';
import { format } from 'date-fns';

interface PickupMethodDialogProps {
  order: Order | null;
  language: Language;
  open: boolean;
  onClose: () => void;
}

export function PickupMethodDialog({
  order,
  language,
  open,
  onClose
}: PickupMethodDialogProps) {
  if (!order) return null;

  const isPickup = order.deliveryMode === 'pickup';

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-sm border-2 border-green-500 bg-gradient-to-br from-green-50 to-emerald-50">
        <DialogHeader>
          <div className="flex items-center justify-center mb-2">
            <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
              <CheckCircle2 className="w-7 h-7 text-white" />
            </div>
          </div>
          <DialogTitle className="text-xl font-bold text-center text-green-700">
            {language === 'en' && '✓ Order Completed!'}
            {language === 'hi' && '✓ ऑर्डर पूर्ण!'}
            {language === 'kn' && '✓ ಆರ್ಡರ್ ಪೂರ್ಣಗೊಂಡಿತು!'}
            {language === 'te' && '✓ ఆర్డర్ పూర్తయింది!'}
          </DialogTitle>
          <DialogDescription className="sr-only">
            {language === 'en' && 'Order completion details and delivery method'}
            {language === 'hi' && 'ऑर्डर पूर्ण विवरण और डिलीवरी विधि'}
            {language === 'kn' && 'ಆರ್ಡರ್ ಪೂರ್ಣತೆಯ ವಿವರಗಳು ಮತ್ತು ವಿತರಣಾ ವಿಧಾನ'}
            {language === 'te' && 'ఆర్డర్ పూర్తి వివరాలు మరియు డెలివరీ పద్ధతి'}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-3 pt-2">
          {/* Delivery Method Highlight */}
          <div className={`p-3 rounded-lg border-2 ${
            isPickup 
              ? 'bg-blue-100 border-blue-500' 
              : 'bg-purple-100 border-purple-500'
          }`}>
            <div className="flex items-center gap-3">
              {isPickup ? (
                <Package className="w-8 h-8 text-blue-600" />
              ) : (
                <Truck className="w-8 h-8 text-purple-600" />
              )}
              <div className="flex-1">
                <h3 className={`text-lg font-bold ${
                  isPickup ? 'text-blue-700' : 'text-purple-700'
                }`}>
                  {isPickup 
                    ? t('pickup', language).toUpperCase()
                    : t('delivery', language).toUpperCase()
                  }
                </h3>
                <p className="text-sm text-gray-700 font-medium">
                  {isPickup 
                    ? (language === 'en' && 'Customer will pick up'
                       || language === 'hi' && 'ग्राहक उठाएंगे'
                       || language === 'kn' && 'ಗ್ರಾಹಕರು ತೆಗೆದುಕೊಳ್ಳುತ್ತಾರೆ'
                       || language === 'te' && 'కస్టమర్ తీసుకుంటారు')
                    : (language === 'en' && 'Needs delivery'
                       || language === 'hi' && 'डिलीवरी की जरूरत है'
                       || language === 'kn' && 'ವಿತರಣೆ ಅಗತ್ಯವಿದೆ'
                       || language === 'te' && 'డెలివరీ అవసరం')
                  }
                </p>
              </div>
            </div>
          </div>

          {/* Customer Information */}
          <div className="bg-white p-3 rounded-lg border border-gray-300 space-y-2">
            <div className="flex items-center gap-2">
              <User className="w-5 h-5 text-gray-600" />
              <div className="flex-1">
                <p className="text-xs text-gray-600 font-semibold">{t('customerName', language)}</p>
                <p className="text-base font-bold">{getCustomerName(order.customerName, order.customerNameKey, language)}</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-gray-600" />
              <div className="flex-1">
                <p className="text-xs text-gray-600 font-semibold">
                  {language === 'en' && 'Pickup/Delivery'}
                  {language === 'hi' && 'पिकअप/डिलीवरी'}
                  {language === 'kn' && 'ಪಿಕಪ್/ವಿತರಣಾ'}
                  {language === 'te' && 'పికప్/డెలివరీ'}
                </p>
                <p className="text-sm font-bold">
                  {format(new Date(order.deadline), 'MMM dd, hh:mm a')}
                </p>
              </div>
            </div>

            {/* Cake Details */}
            <div className="pt-2 border-t border-gray-200">
              <p className="text-xs text-gray-600 font-semibold mb-1">
                {language === 'en' && 'Cake'}
                {language === 'hi' && 'केक'}
                {language === 'kn' && 'ಕೇಕ್'}
                {language === 'te' && 'కేక్'}
              </p>
              <p className="text-sm font-bold text-orange-600">
                {getCakeType(order.cakeType, order.cakeTypeKey, language)} - {order.size}
              </p>
            </div>
          </div>

          {/* Close Button */}
          <Button 
            onClick={onClose}
            className="w-full h-10 text-base font-semibold bg-green-600 hover:bg-green-700"
          >
            {language === 'en' && '✓ Got it!'}
            {language === 'hi' && '✓ समझ गया!'}
            {language === 'kn' && '✓ ಅರ್ಥವಾಯಿತು!'}
            {language === 'te' && '✓ అర్థమైంది!'}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
