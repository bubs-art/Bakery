// Order Detail Dialog - Shows full order info when clicked from calendar
import React from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { 
  Calendar,
  Package,
  Truck,
  CreditCard,
  Star,
  Clock,
  User,
  Cake,
  Tag,
  CheckCircle2,
  XCircle,
  PlayCircle
} from 'lucide-react';
import { Order, Language } from '../types/order';
import { t } from '../utils/translations';
import { format } from 'date-fns';

interface OrderDetailDialogProps {
  order: Order | null;
  language: Language;
  open: boolean;
  onClose: () => void;
  onAccept: (id: string) => void;
  onReject: (id: string) => void;
  onStartWork: (id: string) => void;
  onMarkDone: (id: string) => void;
  onMarkPaid: (id: string) => void;
}

export function OrderDetailDialog({
  order,
  language,
  open,
  onClose,
  onAccept,
  onReject,
  onStartWork,
  onMarkDone,
  onMarkPaid
}: OrderDetailDialogProps) {
  if (!order) return null;

  const getUrgencyColor = (deadline: string) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const deadlineDate = new Date(deadline);
    deadlineDate.setHours(0, 0, 0, 0);
    const diffDays = Math.floor((deadlineDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));

    if (diffDays <= 0) return 'bg-red-100 border-red-500 text-red-700';
    if (diffDays <= 2) return 'bg-yellow-100 border-yellow-500 text-yellow-700';
    return 'bg-green-100 border-green-500 text-green-700';
  };

  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'pending': return 'bg-blue-100 text-blue-700 border-blue-300';
      case 'in_progress': return 'bg-orange-100 text-orange-700 border-orange-300';
      case 'done': return 'bg-green-100 text-green-700 border-green-300';
      case 'rejected': return 'bg-gray-100 text-gray-700 border-gray-300';
      default: return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">
            {t('orderDetails', language)}
          </DialogTitle>
          <DialogDescription className="sr-only">
            {language === 'en' && 'Complete order information and available actions'}
            {language === 'hi' && 'संपूर्ण ऑर्डर जानकारी और उपलब्ध कार्य'}
            {language === 'kn' && 'ಸಂಪೂರ್ಣ ಆರ್ಡರ್ ಮಾಹಿತಿ ಮತ್ತು ಲಭ್ಯವಿರುವ ಕ್ರಿಯೆಗಳು'}
            {language === 'te' && 'పూర్తి ఆర్డర్ సమాచారం మరియు అందుబాటులో ఉన్న చర్యలు'}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {/* Status and Urgency Badges */}
          <div className="flex gap-2 flex-wrap">
            <Badge className={`${getStatusColor(order.status)} border px-3 py-1 text-sm font-semibold`}>
              {t(order.status, language)}
            </Badge>
            <Badge className={`${getUrgencyColor(order.deadline)} border px-3 py-1 text-sm font-semibold`}>
              {new Date(order.deadline) <= new Date() ? t('urgent', language) : t('upcoming', language)}
            </Badge>
            {order.isRegularCustomer && (
              <Badge className="bg-purple-100 text-purple-700 border border-purple-300 px-3 py-1 text-sm font-semibold flex items-center gap-1">
                <Star className="w-4 h-4" />
                {t('regular', language)}
              </Badge>
            )}
          </div>

          {/* Customer Information */}
          <div className="bg-gray-50 p-4 rounded-lg space-y-3">
            <div className="flex items-center gap-3">
              <User className="w-5 h-5 text-gray-600" />
              <div>
                <p className="text-sm text-gray-600">{t('customerName', language)}</p>
                <p className="font-semibold text-lg">{order.customerName}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Calendar className="w-5 h-5 text-gray-600" />
              <div>
                <p className="text-sm text-gray-600">{t('deadline', language)}</p>
                <p className="font-semibold">{format(new Date(order.deadline), 'PPP p')}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Cake className="w-5 h-5 text-gray-600" />
              <div>
                <p className="text-sm text-gray-600">{t('cakeType', language)}</p>
                <p className="font-semibold">{order.cakeType} - {order.size}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              {order.deliveryMode === 'pickup' ? (
                <Package className="w-5 h-5 text-gray-600" />
              ) : (
                <Truck className="w-5 h-5 text-gray-600" />
              )}
              <div>
                <p className="text-sm text-gray-600">{t('deliveryMode', language)}</p>
                <p className="font-semibold">{t(order.deliveryMode, language)}</p>
              </div>
            </div>

            {order.specialInstructions && (
              <div className="flex items-start gap-3">
                <Tag className="w-5 h-5 text-gray-600 mt-1" />
                <div>
                  <p className="text-sm text-gray-600">{t('specialInstructions', language)}</p>
                  <p className="font-semibold">{order.specialInstructions}</p>
                </div>
              </div>
            )}
          </div>

          {/* Payment Information */}
          <div className="bg-gray-50 p-4 rounded-lg space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <CreditCard className="w-5 h-5 text-gray-600" />
                <div>
                  <p className="text-sm text-gray-600">{t('paymentStatus', language)}</p>
                  <p className="font-semibold text-lg">₹{order.price}</p>
                </div>
              </div>
              <Badge className={order.isPaid ? 'bg-green-100 text-green-700 border-green-300' : 'bg-red-100 text-red-700 border-red-300'}>
                {order.isPaid ? t('paid', language) : t('unpaid', language)}
              </Badge>
            </div>
            {order.transactionId && (
              <p className="text-sm text-gray-600">
                {t('transactionId', language)}: <span className="font-mono">{order.transactionId}</span>
              </p>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2 flex-wrap pt-4 border-t">
            {order.status === 'pending' && (
              <>
                <Button
                  onClick={() => {
                    onAccept(order.id);
                    onClose();
                  }}
                  className="flex-1 bg-green-600 hover:bg-green-700"
                >
                  <CheckCircle2 className="w-4 h-4 mr-2" />
                  {t('accept', language)}
                </Button>
                <Button
                  onClick={() => {
                    onReject(order.id);
                    onClose();
                  }}
                  variant="outline"
                  className="flex-1 border-red-500 text-red-600 hover:bg-red-50"
                >
                  <XCircle className="w-4 h-4 mr-2" />
                  {t('reject', language)}
                </Button>
              </>
            )}

            {order.status === 'in_progress' && (
              <Button
                onClick={() => {
                  onMarkDone(order.id);
                  onClose();
                }}
                className="flex-1 bg-green-600 hover:bg-green-700"
              >
                <CheckCircle2 className="w-4 h-4 mr-2" />
                {t('markDone', language)}
              </Button>
            )}

            {!order.isPaid && order.status !== 'rejected' && (
              <Button
                onClick={() => {
                  onMarkPaid(order.id);
                }}
                variant="outline"
                className="flex-1 border-green-500 text-green-600 hover:bg-green-50"
              >
                <CreditCard className="w-4 h-4 mr-2" />
                {t('markPaid', language)}
              </Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}