// Order Card Component - displays individual order with workflow tracking
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { 
  Clock, 
  CheckCircle2, 
  XCircle, 
  PlayCircle, 
  Package, 
  Truck, 
  CreditCard,
  Star,
  Calendar
} from 'lucide-react';
import { Order, Language } from '../types/order';
import { t, getCustomerName, getCakeType } from '../utils/translations';
import { format } from 'date-fns';

interface OrderCardProps {
  order: Order;
  language: Language;
  onAccept: (id: string) => void;
  onReject: (id: string) => void;
  onStartWork: (id: string) => void;
  onMarkDone: (id: string) => void;
  onMarkPaid: (id: string) => void;
}

export function OrderCard({ 
  order, 
  language, 
  onAccept, 
  onReject, 
  onStartWork, 
  onMarkDone,
  onMarkPaid 
}: OrderCardProps) {
  
  // Calculate urgency color
  const getUrgencyColor = () => {
    const now = new Date();
    const deadline = new Date(order.deadline);
    const hoursUntilDeadline = (deadline.getTime() - now.getTime()) / (1000 * 60 * 60);
    
    if (hoursUntilDeadline < 0) return 'bg-red-50 border-red-300';
    if (hoursUntilDeadline <= 24) return 'bg-red-50 border-red-300';
    if (hoursUntilDeadline <= 48) return 'bg-yellow-50 border-yellow-300';
    return 'bg-green-50 border-green-300';
  };

  const getUrgencyBadge = () => {
    const now = new Date();
    const deadline = new Date(order.deadline);
    const hoursUntilDeadline = (deadline.getTime() - now.getTime()) / (1000 * 60 * 60);
    
    if (hoursUntilDeadline < 0) return <Badge className="bg-red-600 text-white">{t('urgent', language)}</Badge>;
    if (hoursUntilDeadline <= 24) return <Badge className="bg-red-500 text-white">{t('urgentToday', language)}</Badge>;
    if (hoursUntilDeadline <= 48) return <Badge className="bg-yellow-500 text-white">{t('upcomingTomorrow', language)}</Badge>;
    return <Badge className="bg-green-500 text-white">{t('future', language)}</Badge>;
  };

  const getStatusBadge = () => {
    switch (order.status) {
      case 'pending':
        return <Badge variant="outline" className="border-gray-400 text-gray-700">{t('pending', language)}</Badge>;
      case 'in-progress':
        return <Badge style={{ backgroundColor: '#F4E7A1', color: '#5D4037' }}>{t('inProgress', language)}</Badge>;
      case 'done':
        return <Badge className="bg-green-600 text-white">{t('done', language)}</Badge>;
    }
  };

  return (
    <Card className={`${getUrgencyColor()} border-2 shadow-lg transition-all hover:shadow-xl`}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <CardTitle className="text-xl font-bold truncate">
              {getCustomerName(order.customerName, order.customerNameKey, language)}
              {order.isRegularCustomer && (
                <Star className="inline-block w-5 h-5 ml-2 text-yellow-500 fill-yellow-500" />
              )}
            </CardTitle>
          </div>
          <div className="flex flex-col gap-2">
            {getUrgencyBadge()}
            {getStatusBadge()}
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* Order Details */}
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div>
            <p className="font-semibold text-gray-600">{t('cakeType', language)}</p>
            <p className="font-bold text-lg">{getCakeType(order.cakeType, order.cakeTypeKey, language)}</p>
          </div>
          <div>
            <p className="font-semibold text-gray-600">{t('size', language)}</p>
            <p className="font-bold text-lg">{order.size}</p>
          </div>
          <div>
            <p className="font-semibold text-gray-600">{t('occasion', language)}</p>
            <p className="capitalize">{t(order.occasion, language)}</p>
          </div>
          <div>
            <p className="font-semibold text-gray-600">{t('deadline', language)}</p>
            <p className="font-bold flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              {format(new Date(order.deadline), 'MMM dd, HH:mm')}
            </p>
          </div>
        </div>

        {/* Payment and Delivery Info */}
        <div className="flex flex-wrap gap-2">
          <Badge 
            variant={order.isPaid ? 'default' : 'outline'} 
            className={order.isPaid ? 'bg-green-600' : 'bg-red-100 text-red-700 border-red-300'}
          >
            <CreditCard className="w-3 h-3 mr-1" />
            {order.isPaid ? t('paid', language) : t('unpaid', language)}
          </Badge>
          
          <Badge variant="outline" className="border-blue-400 text-blue-700">
            {order.deliveryMode === 'pickup' ? (
              <><Package className="w-3 h-3 mr-1" /> {t('pickup', language)}</>
            ) : (
              <><Truck className="w-3 h-3 mr-1" /> {t('delivery', language)}</>
            )}
          </Badge>

          <Badge variant="outline" className="border-purple-400 text-purple-700">
            {t(order.paymentType, language)}
          </Badge>

          {order.transactionId && (
            <Badge variant="outline" className="border-gray-400 text-gray-700 text-xs">
              ID: {order.transactionId}
            </Badge>
          )}
        </div>

        {/* Workflow Progress Tracker */}
        <div className="flex items-center justify-between pt-2 border-t">
          <div className={`flex flex-col items-center ${order.status === 'pending' || order.status === 'in-progress' || order.status === 'done' ? 'text-green-600' : 'text-gray-400'}`}>
            <CheckCircle2 className={`w-6 h-6 ${order.accepted ? 'fill-green-600' : ''}`} />
            <span className="text-xs mt-1">{t('accepted', language)}</span>
          </div>
          <div className="flex-1 h-1 bg-gray-300 mx-2">
            <div className={`h-full ${order.status === 'in-progress' || order.status === 'done' ? 'bg-green-600' : 'bg-gray-300'}`} />
          </div>
          <div className={`flex flex-col items-center ${order.status === 'in-progress' || order.status === 'done' ? 'text-blue-600' : 'text-gray-400'}`}>
            <PlayCircle className={`w-6 h-6 ${order.status === 'in-progress' || order.status === 'done' ? 'fill-blue-600' : ''}`} />
            <span className="text-xs mt-1">{t('inProgress', language)}</span>
          </div>
          <div className="flex-1 h-1 bg-gray-300 mx-2">
            <div className={`h-full ${order.status === 'done' ? 'bg-green-600' : 'bg-gray-300'}`} />
          </div>
          <div className={`flex flex-col items-center ${order.status === 'done' ? 'text-green-600' : 'text-gray-400'}`}>
            <CheckCircle2 className={`w-6 h-6 ${order.status === 'done' ? 'fill-green-600' : ''}`} />
            <span className="text-xs mt-1">{t('done', language)}</span>
          </div>
        </div>

        {/* Action Buttons - Large and Kitchen-Friendly */}
        <div className="grid grid-cols-2 gap-2 pt-2">
          {order.accepted === null && (
            <>
              <Button 
                onClick={() => onAccept(order.id)} 
                className="h-14 text-base font-semibold bg-green-600 hover:bg-green-700"
              >
                <CheckCircle2 className="w-5 h-5 mr-2" />
                {t('accept', language)}
              </Button>
              <Button 
                onClick={() => onReject(order.id)} 
                variant="destructive"
                className="h-14 text-base font-semibold"
              >
                <XCircle className="w-5 h-5 mr-2" />
                {t('reject', language)}
              </Button>
            </>
          )}

          {order.accepted === true && order.status === 'pending' && (
            <Button 
              onClick={() => onStartWork(order.id)} 
              className="col-span-2 h-14 text-base font-semibold bg-blue-600 hover:bg-blue-700"
            >
              <PlayCircle className="w-5 h-5 mr-2" />
              {t('startWork', language)}
            </Button>
          )}

          {order.status === 'in-progress' && (
            <Button 
              onClick={() => onMarkDone(order.id)} 
              className="col-span-2 h-14 text-base font-semibold bg-green-600 hover:bg-green-700"
            >
              <CheckCircle2 className="w-5 h-5 mr-2" />
              {t('markDone', language)}
            </Button>
          )}

          {!order.isPaid && order.accepted === true && (
            <Button 
              onClick={() => onMarkPaid(order.id)} 
              variant="outline"
              className="col-span-2 h-12 text-sm font-semibold border-green-600 text-green-700 hover:bg-green-50"
            >
              <CreditCard className="w-4 h-4 mr-2" />
              {t('markPaid', language)}
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}