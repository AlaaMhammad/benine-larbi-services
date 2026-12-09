import { Calendar, Clock, CheckCircle, ChevronLeft, User, History, HelpCircle, Settings, LogOut, Zap, Droplet, Wind, Home as HomeIcon, PaintBucket, Camera, TrendingUp, MapPin, Construction, Sparkles, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import logoImage from 'figma:asset/587b16f098ad5fb2346ed0f72357912801ca07e8.png';

interface Order {
  id: string;
  serviceType: string;
  date: string;
  time: string;
  address: string;
  status: 'pending' | 'in-progress' | 'completed' | 'cancelled';
  price: number;
  details?: string;
}

interface HomeScreenProps {
  onSelectService: () => void;
  onViewHistory: () => void;
  onViewProfile: () => void;
  orders: Order[];
}

export function HomeScreen({ onSelectService, onViewHistory, orders }: HomeScreenProps) {
  const pendingOrders = orders.filter(order => order.status === 'pending');
  const inProgressOrders = orders.filter(order => order.status === 'in-progress');
  const completedOrders = orders.filter(order => order.status === 'completed');

  const services = [
    { icon: Zap, name: 'الكهرباء', color: 'from-yellow-400 to-orange-500', count: 15 },
    { icon: Droplet, name: 'السباكة', color: 'from-blue-400 to-cyan-500', count: 12 },
    { icon: Wind, name: 'التكييف', color: 'from-sky-400 to-blue-500', count: 8 },
    { icon: Construction, name: 'البناء', color: 'from-gray-400 to-slate-600', count: 20 },
    { icon: PaintBucket, name: 'الدهان', color: 'from-purple-400 to-pink-500', count: 10 },
  ];

  return (
    <div className="min-h-screen bg-[#111827] pb-24">
      {/* Hero Section - Completely Redesigned */}
      <div className="relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div className="absolute w-96 h-96 bg-[#EA580C] rounded-full blur-3xl opacity-20 -top-32 -right-32 animate-pulse"></div>
          <div className="absolute w-96 h-96 bg-[#FACC15] rounded-full blur-3xl opacity-20 top-32 -left-32"></div>
        </div>

        <div className="relative z-10 px-6 pt-8 pb-16">
          {/* Logo & Title */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 bg-gradient-to-br from-[#EA580C] to-[#FACC15] rounded-2xl flex items-center justify-center p-2 shadow-xl">
                <img src={logoImage} alt="BENINE LARBI SERVICES" className="w-full h-full object-contain" />
              </div>
              <div>
                <h1 className="text-xl text-white font-bold">BENINE LARBI SERVICES</h1>
                <p className="text-[#FACC15] text-sm">توثيق الأعطال</p>
              </div>
            </div>
            <div className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20">
              <Sparkles className="w-5 h-5 text-[#FACC15]" />
            </div>
          </div>

          {/* Welcome Card */}
          <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-3xl p-6 border border-white/20 shadow-2xl mb-8">
            <div className="flex items-start gap-4 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-[#FACC15] to-[#EA580C] rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg">
                <Camera className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <h2 className="text-2xl text-white font-bold mb-2">مرحباً بك! 👋</h2>
                <p className="text-white/70 text-sm leading-relaxed">
                  وثق أعطالك بسهولة من خلال خدماتنا الاحترافية للكهرباء، السباكة، التكييف، البناء والدهان
                </p>
              </div>
            </div>
            <button
              onClick={onSelectService}
              className="w-full bg-gradient-to-r from-[#EA580C] via-[#C2410C] to-[#EA580C] text-white py-4 rounded-2xl font-bold hover:shadow-2xl hover:shadow-[#EA580C]/50 transition-all duration-300 transform hover:scale-[1.02] flex items-center justify-center gap-2 group"
            >
              <span>ابدأ التوثيق الآن</span>
              <ArrowRight className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-white/5 backdrop-blur-md rounded-2xl p-4 border border-white/10">
              <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl flex items-center justify-center mb-3 shadow-lg">
                <Clock className="w-5 h-5 text-white" />
              </div>
              <p className="text-3xl text-white font-bold mb-1">{pendingOrders.length}</p>
              <p className="text-xs text-white/60">قيد الانتظار</p>
            </div>
            
            <div className="bg-white/5 backdrop-blur-md rounded-2xl p-4 border border-white/10">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-500 rounded-xl flex items-center justify-center mb-3 shadow-lg">
                <TrendingUp className="w-5 h-5 text-white" />
              </div>
              <p className="text-3xl text-white font-bold mb-1">{inProgressOrders.length}</p>
              <p className="text-xs text-white/60">جاري العمل</p>
            </div>
            
            <div className="bg-white/5 backdrop-blur-md rounded-2xl p-4 border border-white/10">
              <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-emerald-500 rounded-xl flex items-center justify-center mb-3 shadow-lg">
                <CheckCircle className="w-5 h-5 text-white" />
              </div>
              <p className="text-3xl text-white font-bold mb-1">{completedOrders.length}</p>
              <p className="text-xs text-white/60">مكتملة</p>
            </div>
          </div>
        </div>
      </div>

      {/* Services Grid */}
      <div className="px-6 mb-8">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl text-white font-bold">خدماتنا المميزة</h3>
          <button className="text-[#FACC15] text-sm hover:text-[#EA580C] transition-colors">
            عرض الكل
          </button>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          {services.map((service, index) => (
            <button
              key={index}
              onClick={onSelectService}
              className="group bg-white/5 backdrop-blur-md rounded-3xl p-6 border border-white/10 hover:border-white/30 transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl"
            >
              <div className={`w-16 h-16 bg-gradient-to-br ${service.color} rounded-2xl flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform`}>
                <service.icon className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-white font-bold text-lg mb-2">{service.name}</h4>
              <div className="flex items-center justify-between text-sm">
                <span className="text-white/60">{service.count}+ بلاغ</span>
                <ArrowRight className="w-4 h-4 text-[#FACC15] group-hover:-translate-x-1 transition-transform" />
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Recent Orders Section */}
      {orders.length > 0 && (
        <div className="px-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl text-white font-bold">آخر البلاغات</h3>
            <button
              onClick={onViewHistory}
              className="text-[#FACC15] text-sm hover:text-[#EA580C] transition-colors flex items-center gap-1"
            >
              <span>عرض الكل</span>
              <ChevronLeft className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-3">
            {orders.slice(0, 3).map((order) => (
              <div
                key={order.id}
                className="bg-white/5 backdrop-blur-md rounded-2xl p-4 border border-white/10 hover:border-white/20 transition-all"
              >
                <div className="flex items-start gap-3">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${
                    order.status === 'pending' ? 'bg-yellow-500/20 text-yellow-400' :
                    order.status === 'in-progress' ? 'bg-blue-500/20 text-blue-400' :
                    'bg-green-500/20 text-green-400'
                  }`}>
                    <Camera className="w-6 h-6" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-white font-medium mb-1">{order.details}</h4>
                    <div className="flex items-center gap-2 text-xs text-white/60 mb-2">
                      <Calendar className="w-3 h-3" />
                      <span>{order.date}</span>
                      <span>•</span>
                      <Clock className="w-3 h-3" />
                      <span>{order.time}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className={`text-xs px-3 py-1 rounded-full ${
                        order.status === 'pending' ? 'bg-yellow-500/20 text-yellow-400' :
                        order.status === 'in-progress' ? 'bg-blue-500/20 text-blue-400' :
                        'bg-green-500/20 text-green-400'
                      }`}>
                        {order.status === 'pending' ? 'قيد الانتظار' :
                         order.status === 'in-progress' ? 'جاري التنفيذ' :
                         'مكتمل'}
                      </span>
                      <span className="text-[#FACC15] font-bold">{order.price} ر.س</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Empty State */}
      {orders.length === 0 && (
        <div className="px-6">
          <div className="bg-white/5 backdrop-blur-md rounded-3xl p-8 border border-white/10 text-center">
            <div className="w-20 h-20 bg-gradient-to-br from-[#EA580C] to-[#FACC15] rounded-full flex items-center justify-center mx-auto mb-4 shadow-xl">
              <Camera className="w-10 h-10 text-white" />
            </div>
            <h3 className="text-xl text-white font-bold mb-2">لا توجد بلاغات بعد</h3>
            <p className="text-white/60 mb-6">ابدأ بتوثيق أول عطل الآن</p>
            <button
              onClick={onSelectService}
              className="bg-gradient-to-r from-[#EA580C] to-[#C2410C] text-white px-8 py-3 rounded-2xl font-bold hover:shadow-2xl transition-all transform hover:scale-105"
            >
              إنشاء بلاغ جديد
            </button>
          </div>
        </div>
      )}
    </div>
  );
}