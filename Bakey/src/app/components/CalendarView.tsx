// Calendar View Component with color-coded orders
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Order, Language } from '../types/order';
import { t, getCustomerName, getCakeType } from '../utils/translations';
import { format, isSameDay, startOfMonth, endOfMonth, eachDayOfInterval, startOfWeek, endOfWeek } from 'date-fns';
import { Badge } from './ui/badge';

interface CalendarViewProps {
  orders: Order[];
  language: Language;
  onOrderClick: (order: Order) => void;
}

export function CalendarView({ orders, language, onOrderClick }: CalendarViewProps) {
  const today = new Date();
  const monthStart = startOfMonth(today);
  const monthEnd = endOfMonth(today);
  const calendarStart = startOfWeek(monthStart);
  const calendarEnd = endOfWeek(monthEnd);
  
  const days = eachDayOfInterval({ start: calendarStart, end: calendarEnd });

  const getOrdersForDay = (day: Date) => {
    return orders.filter(order => isSameDay(new Date(order.deadline), day));
  };

  const getUrgencyColor = (order: Order) => {
    const now = new Date();
    const deadline = new Date(order.deadline);
    const hoursUntilDeadline = (deadline.getTime() - now.getTime()) / (1000 * 60 * 60);
    
    if (hoursUntilDeadline <= 24) return 'bg-red-500';
    if (hoursUntilDeadline <= 48) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  const handleOrderClick = (order: Order, e: React.MouseEvent) => {
    e.stopPropagation();
    onOrderClick(order);
  };
  
  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle className="text-2xl flex items-center justify-between">
          <span>{t('calendar', language)}</span>
          <span className="text-lg font-normal text-gray-600">
            {format(today, 'MMMM yyyy')}
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        {/* Calendar Grid */}
        <div className="grid grid-cols-7 gap-2">
          {/* Weekday Headers */}
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
            <div key={day} className="text-center font-semibold text-sm text-gray-600 pb-2">
              {day}
            </div>
          ))}

          {/* Calendar Days */}
          {days.map((day, index) => {
            const dayOrders = getOrdersForDay(day);
            const isToday = isSameDay(day, today);
            const isCurrentMonth = day.getMonth() === today.getMonth();

            return (
              <div
                key={index}
                className={`min-h-24 p-2 border rounded-lg ${
                  isToday ? 'bg-blue-50 border-blue-400 border-2' : 'border-gray-200'
                } ${!isCurrentMonth ? 'bg-gray-50 opacity-50' : 'bg-white'}`}
              >
                <div className={`text-sm font-semibold mb-1 ${isToday ? 'text-blue-600' : 'text-gray-700'}`}>
                  {format(day, 'd')}
                </div>
                <div className="space-y-1">
                  {dayOrders.slice(0, 3).map(order => (
                    <div
                      key={order.id}
                      onClick={(e) => handleOrderClick(order, e)}
                      className={`text-xs p-1 rounded cursor-pointer text-white truncate ${getUrgencyColor(order)} hover:opacity-80 transition-opacity`}
                      title={`${getCustomerName(order.customerName, order.customerNameKey, language)} - ${getCakeType(order.cakeType, order.cakeTypeKey, language)}`}
                    >
                      {getCustomerName(order.customerName, order.customerNameKey, language)}
                    </div>
                  ))}
                  {dayOrders.length > 3 && (
                    <div className="text-xs text-gray-500 text-center">
                      +{dayOrders.length - 3} more
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Legend */}
        <div className="flex items-center justify-center gap-6 mt-6 pt-4 border-t">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-red-500 rounded"></div>
            <span className="text-sm">{t('urgentToday', language)}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-yellow-500 rounded"></div>
            <span className="text-sm">{t('upcomingTomorrow', language)}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-green-500 rounded"></div>
            <span className="text-sm">{t('future', language)}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}