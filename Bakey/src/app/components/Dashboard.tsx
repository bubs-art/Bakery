// Main Dashboard Component
import React, { useState, useEffect, useRef } from 'react';
import { Order, Language } from '../types/order';
import { t } from '../utils/translations';
import { OrderCard } from './OrderCard';
import { AddOrderDialog } from './AddOrderDialog';
import { CalendarView } from './CalendarView';
import { OrderDetailDialog } from './OrderDetailDialog';
import { PickupMethodDialog } from './PickupMethodDialog';
import { EventFlashcard } from './EventFlashcard';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { ChefHat, Calendar, List, CheckCircle2, LogOut, Bell } from 'lucide-react';
import { showPickupNotification, showOrderNotification } from './NotificationToast';
import { Toaster } from './ui/sonner';
import bakeyLogo from 'figma:asset/e1658fc91cfa1e1b3a8d6aa88a9382eec82d36f6.png';

interface DashboardProps {
  initialOrders: Order[];
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onLogout: () => void;
}

export function Dashboard({ initialOrders, language, onLanguageChange, onLogout }: DashboardProps) {
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [showOrderDetail, setShowOrderDetail] = useState(false);
  const [completedOrder, setCompletedOrder] = useState<Order | null>(null);
  const [showPickupDialog, setShowPickupDialog] = useState(false);
  const [flashcardOrder, setFlashcardOrder] = useState<Order | null>(null);
  const [visibleSections, setVisibleSections] = useState<Set<string>>(new Set());
  const observerRef = useRef<IntersectionObserver | null>(null);

  // Intersection Observer for scroll animations
  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const targetId = entry.target.getAttribute('data-scroll-id');
            if (targetId) {
              setVisibleSections(prev => new Set(prev).add(targetId));
            }
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, []);

  // Attach observer to elements
  useEffect(() => {
    const elements = document.querySelectorAll('[data-scroll-id]');
    elements.forEach(el => {
      if (observerRef.current) {
        observerRef.current.observe(el);
      }
    });

    return () => {
      elements.forEach(el => {
        if (observerRef.current) {
          observerRef.current.unobserve(el);
        }
      });
    };
  }, [orders]);

  // Auto-postpone unfinished tasks
  useEffect(() => {
    const checkAndPostpone = () => {
      const now = new Date();
      setOrders(prevOrders =>
        prevOrders.map(order => {
          const deadline = new Date(order.deadline);
          // If deadline has passed and order is not done, increase priority and move to next day
          if (deadline < now && order.status !== 'done') {
            const newDeadline = new Date(now);
            newDeadline.setDate(newDeadline.getDate() + 1);
            return {
              ...order,
              deadline: newDeadline,
              priority: order.priority + 10, // Increase priority
            };
          }
          return order;
        })
      );
    };

    // Check every minute
    const interval = setInterval(checkAndPostpone, 60000);
    checkAndPostpone(); // Run immediately

    return () => clearInterval(interval);
  }, []);

  const handleAddOrder = (newOrderData: Omit<Order, 'id' | 'createdAt' | 'priority'>) => {
    const newOrder: Order = {
      ...newOrderData,
      id: Date.now().toString(),
      createdAt: new Date(),
      priority: 1,
    };
    setOrders([...orders, newOrder]);
    showOrderNotification(t('orderAdded', language), 'success');
  };

  const handleAccept = (id: string) => {
    setOrders(orders.map(order =>
      order.id === id ? { ...order, accepted: true } : order
    ));
    showOrderNotification(t('orderAccepted', language), 'success');
  };

  const handleReject = (id: string) => {
    setOrders(orders.map(order =>
      order.id === id ? { ...order, accepted: false, status: 'done' } : order
    ));
    showOrderNotification(t('orderRejected', language), 'info');
  };

  const handleStartWork = (id: string) => {
    setOrders(orders.map(order =>
      order.id === id ? { ...order, status: 'in-progress' } : order
    ));
  };

  const handleMarkDone = (id: string) => {
    const order = orders.find(o => o.id === id);
    setOrders(orders.map(o =>
      o.id === id ? { ...o, status: 'done' } : o
    ));
    
    if (order) {
      showOrderNotification(t('orderCompleted', language), 'success');
      
      // Show pickup method dialog
      setCompletedOrder(order);
      setShowPickupDialog(true);
    }
  };

  const handleMarkPaid = (id: string) => {
    setOrders(orders.map(order =>
      order.id === id ? { ...order, isPaid: true } : order
    ));
  };

  // Get today's orders
  const getTodayOrders = () => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    return orders.filter(order => {
      const deadline = new Date(order.deadline);
      return deadline >= today && deadline < tomorrow && order.status !== 'done';
    }).sort((a, b) => b.priority - a.priority);
  };

  // Get orders by status
  const getPendingOrders = () => orders.filter(o => o.accepted === null);
  const getInProgressOrders = () => orders.filter(o => o.status === 'in-progress');
  const getDoneOrders = () => orders.filter(o => o.status === 'done');

  // Get regular customer orders
  const getRegularCustomerOrders = () => orders.filter(o => o.isRegularCustomer && o.status !== 'done');

  // Get urgency type for card hover effects
  const getUrgencyType = (order: Order) => {
    if (order.status === 'done') return 'done';
    
    const now = new Date();
    const deadline = new Date(order.deadline);
    const hoursUntilDeadline = (deadline.getTime() - now.getTime()) / (1000 * 60 * 60);
    
    if (hoursUntilDeadline <= 24) return 'red';
    if (hoursUntilDeadline <= 48) return 'yellow';
    return 'green';
  };

  const todayOrders = getTodayOrders();
  const pendingOrders = getPendingOrders();
  const inProgressOrders = getInProgressOrders();
  const doneOrders = getDoneOrders();

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F5F5DC' }}>
      <Toaster />
      
      {/* Header */}
      <header className="sticky top-0 z-10 relative rounded-[4px] px-[3px] py-[0px]" style={{ 
        backgroundColor: '#EAE7DC'
      }}>
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img 
                src={bakeyLogo} 
                alt="Bakey Logo" 
                className="w-16 h-16 object-contain"
              />
              <div>
                <h1 className="font-bold text-center font-[Allison] text-[40px]" style={{ color: '#5D4037' }}>
                  Bakey
                </h1>
                <p className="text-sm text-gray-600 font-[Allura]">{new Date().toLocaleDateString()}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              {/* Language Selector */}
              <Select value={language} onValueChange={(value) => onLanguageChange(value as Language)}>
                <SelectTrigger className="w-32 h-10 font-[Allura] text-[24px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="en">English</SelectItem>
                  <SelectItem value="hi">हिंदी</SelectItem>
                  <SelectItem value="kn">ಕನ್ನಡ</SelectItem>
                  <SelectItem value="te">తెలుగు</SelectItem>
                </SelectContent>
              </Select>

              {/* Logout Button */}
              <Button variant="outline" onClick={onLogout} className="h-10 font-[Allura] text-[36px]">
                <LogOut className="w-4 h-4 mr-2" />
                {language === 'en' && 'Logout'}
                {language === 'hi' && 'लॉगआउट'}
                {language === 'kn' && 'ಲಾಗ್ಔಟ್'}
                {language === 'te' && 'లాగౌట్'}
              </Button>
            </div>
          </div>
        </div>
        {/* Wavy border bottom */}
        <svg className="absolute bottom-0 left-0 w-full" height="8" viewBox="0 0 1200 8" preserveAspectRatio="none" style={{ display: 'block' }}>
          <path d="M0,4 Q15,0 30,4 T60,4 T90,4 T120,4 T150,4 T180,4 T210,4 T240,4 T270,4 T300,4 T330,4 T360,4 T390,4 T420,4 T450,4 T480,4 T510,4 T540,4 T570,4 T600,4 T630,4 T660,4 T690,4 T720,4 T750,4 T780,4 T810,4 T840,4 T870,4 T900,4 T930,4 T960,4 T990,4 T1020,4 T1050,4 T1080,4 T1110,4 T1140,4 T1170,4 T1200,4" 
                fill="none" 
                stroke="#5D4037" 
                strokeWidth="3"
          />
        </svg>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-6 space-y-6 relative overflow-hidden">
        {/* Beige gradient background */}
        <div 
          className="absolute pointer-events-none"
          style={{
            background: 'linear-gradient(135deg, #F5F5DC 0%, #EAE7DC 15%, #D4CAB8 30%, #C9B8A0 45%, #EAE7DC 60%, #F5F5DC 75%, #E8DCC8 90%, #F5F5DC 100%)',
            width: '100%',
            height: '100%',
            top: '0',
            left: '0',
            opacity: 0.4
          }}
        />
        <style>{`
          @keyframes floatIn {
            0% {
              opacity: 0;
              transform: translateY(40px) scale(0.95);
            }
            100% {
              opacity: 1;
              transform: translateY(0) scale(1);
            }
          }
          
          @keyframes rotateBackground {
            0% {
              transform: rotate(0deg) translateY(0);
            }
            100% {
              transform: rotate(360deg) translateY(100px);
            }
          }
          
          .float-card {
            animation: floatIn 0.6s ease-out forwards;
            opacity: 0;
          }
          
          .float-delay-1 { animation-delay: 0.1s; }
          .float-delay-2 { animation-delay: 0.2s; }
          .float-delay-3 { animation-delay: 0.3s; }
          .float-delay-4 { animation-delay: 0.4s; }
          .float-delay-5 { animation-delay: 0.5s; }
          .float-delay-6 { animation-delay: 0.6s; }
          
          /* Scroll animation classes */
          .scroll-animate {
            opacity: 0;
            transform: translateY(50px) scale(0.95);
            transition: opacity 0.6s ease-out, transform 0.6s ease-out;
          }
          
          .scroll-animate.visible {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
          
          /* Tab hover effects */
          button[role="tab"]:hover {
            background-color: #5D4037 !important;
            color: white !important;
            transition: all 0.3s ease;
          }
          
          button[role="tab"][data-state="active"] {
            background-color: #8D6E63 !important;
          }
          
          /* Order card hover effects */
          .order-card-wrapper {
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          }
          
          .order-card-wrapper:hover {
            transform: scale(1.08);
            z-index: 10;
          }
          
          /* Red border glow for urgent cards */
          .order-card-wrapper[data-urgency="red"]:hover {
            box-shadow: 0 0 25px 5px rgba(239, 68, 68, 0.8), 0 0 40px 10px rgba(239, 68, 68, 0.5);
          }
          
          /* Yellow border glow for upcoming cards */
          .order-card-wrapper[data-urgency="yellow"]:hover {
            box-shadow: 0 0 25px 5px rgba(234, 179, 8, 0.8), 0 0 40px 10px rgba(234, 179, 8, 0.5);
          }
          
          /* Green border glow for future cards */
          .order-card-wrapper[data-urgency="green"]:hover {
            box-shadow: 0 0 25px 5px rgba(34, 197, 94, 0.8), 0 0 40px 10px rgba(34, 197, 94, 0.5);
          }
          
          /* Gray border glow for done cards */
          .order-card-wrapper[data-urgency="done"]:hover {
            box-shadow: 0 0 25px 5px rgba(156, 163, 175, 0.8), 0 0 40px 10px rgba(156, 163, 175, 0.5);
          }
        `}</style>
        
        {/* Stats Cards */}
        <div 
          className="grid grid-cols-1 md:grid-cols-4 gap-4 px-[200px] py-[0px] relative z-10"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1659654155128-2cb67b54a7d2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWFsaXN0aWMlMjBkZWNvcmF0ZWQlMjBjYWtlJTIwYmFrZXJ5fGVufDF8fHx8MTc3MTMzNzM1MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')`,
            backgroundSize: '300px 300px',
            backgroundRepeat: 'repeat',
            backgroundPosition: 'center',
            borderRadius: '16px',
            padding: '20px'
          }}
        >
          <div className="bg-gradient-to-br from-red-500 to-red-600 text-white rounded-full w-34 h-34 flex flex-col items-center justify-center shadow-lg float-card float-delay-1">
            <div className="text-center">
              <p className="font-medium opacity-90 mb-1 font-[Bebas_Neue] text-[20px]">{t('dueToday', language)}</p>
              <div className="text-4xl font-bold">{todayOrders.length}</div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 text-white rounded-full w-32 h-32 flex flex-col items-center justify-center shadow-lg float-card float-delay-2">
            <div className="text-center">
              <p className="font-medium opacity-90 mb-1 text-[20px] font-[Bebas_Neue]">{t('pending', language)}</p>
              <div className="text-4xl font-bold">{pendingOrders.length}</div>
            </div>
          </div>

          <div className="rounded-full w-32 h-32 flex flex-col items-center justify-center shadow-lg float-card float-delay-3" style={{ background: 'linear-gradient(to bottom right, #F4E7A1, #E8D876)' }}>
            <div className="text-center">
              <p className="font-medium opacity-90 mb-1 font-[Bebas_Neue] text-[20px]" style={{ color: '#5D4037' }}>{t('inProgress', language)}</p>
              <div className="text-4xl font-bold" style={{ color: '#5D4037' }}>{inProgressOrders.length}</div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-500 to-green-600 text-white rounded-full w-32 h-32 flex flex-col items-center justify-center shadow-lg float-card float-delay-4">
            <div className="text-center">
              <p className="font-medium opacity-90 mb-1 font-[Bebas_Neue] text-[20px]">{t('done', language)}</p>
              <div className="text-4xl font-bold">{doneOrders.length}</div>
            </div>
          </div>
        </div>

        {/* Today's To-Do Section */}
        {todayOrders.length > 0 && (
          <div className="float-card float-delay-2">
            <Card 
              className="border-2 shadow-lg" 
              style={{ 
                backgroundColor: '#D4CAB8',
                borderColor: '#5D4037',
                borderStyle: 'solid',
                borderImage: 'repeating-linear-gradient(45deg, #5D4037 0px, #5D4037 10px, transparent 10px, transparent 15px, #5D4037 15px, #5D4037 25px) 2'
              }}
            >
              <CardHeader>
                <CardTitle className="text-2xl flex items-center gap-2" style={{ color: '#5D4037' }}>
                  <Bell className="w-6 h-6" />
                  {t('todayToDo', language)}
                  <Badge className="ml-2 text-white" style={{ backgroundColor: '#5D4037' }}>{todayOrders.length}</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {todayOrders.map((order, index) => (
                    <div key={order.id} className={`float-card float-delay-${Math.min(index + 1, 6)} order-card-wrapper`} data-urgency={getUrgencyType(order)}>
                      <OrderCard
                        order={order}
                        language={language}
                        onAccept={handleAccept}
                        onReject={handleReject}
                        onStartWork={handleStartWork}
                        onMarkDone={handleMarkDone}
                        onMarkPaid={handleMarkPaid}
                      />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Add Order Button */}
        <div className="flex justify-center float-card float-delay-3">
          <AddOrderDialog language={language} onAddOrder={handleAddOrder} />
        </div>

        {/* Tabs for Orders and Calendar */}
        <Tabs defaultValue="all" className="w-full float-card float-delay-4">
          <TabsList className="grid w-full grid-cols-2 h-14">
            <TabsTrigger value="all" className="font-[Allura] text-[36px]">
              <List className="w-5 h-5 mr-2" />
              {t('allOrders', language)}
            </TabsTrigger>
            <TabsTrigger value="calendar" className="font-[Allura] text-[32px]">
              <Calendar className="w-5 h-5 mr-2" />
              {t('calendar', language)}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-4 mt-6">
            {orders.length === 0 ? (
              <Card className="p-12 text-center">
                <p className="text-gray-500 text-lg">{t('noOrders', language)}</p>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {orders
                  .sort((a, b) => b.priority - a.priority)
                  .map((order, index) => (
                    <div key={order.id} className={`float-card float-delay-${Math.min((index % 6) + 1, 6)} order-card-wrapper`} data-urgency={getUrgencyType(order)}>
                      <OrderCard
                        order={order}
                        language={language}
                        onAccept={handleAccept}
                        onReject={handleReject}
                        onStartWork={handleStartWork}
                        onMarkDone={handleMarkDone}
                        onMarkPaid={handleMarkPaid}
                      />
                    </div>
                  ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="calendar" className="mt-6">
            <CalendarView
              orders={orders}
              language={language}
              onOrderClick={setFlashcardOrder}
            />
          </TabsContent>
        </Tabs>
      </main>

      {/* Event Flashcard - Shows when clicking calendar events */}
      <EventFlashcard
        order={flashcardOrder}
        language={language}
        onClose={() => setFlashcardOrder(null)}
      />

      {/* Order Detail Dialog */}
      {selectedOrder && (
        <OrderDetailDialog
          order={selectedOrder}
          language={language}
          open={!!selectedOrder}
          onClose={() => setSelectedOrder(null)}
          onAccept={handleAccept}
          onReject={handleReject}
          onStartWork={handleStartWork}
          onMarkDone={handleMarkDone}
          onMarkPaid={handleMarkPaid}
        />
      )}

      {/* Pickup Method Dialog */}
      {completedOrder && (
        <PickupMethodDialog
          order={completedOrder}
          language={language}
          open={showPickupDialog}
          onClose={() => setShowPickupDialog(false)}
        />
      )}
    </div>
  );
}