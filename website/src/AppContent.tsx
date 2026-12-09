import { useState, useEffect } from 'react';
import { Home, Calendar, User, ClipboardList } from 'lucide-react';
import { LoginScreen } from './components/LoginScreen';
import { ForgotPassword } from './components/ForgotPassword';
import { ServiceSelection } from './components/ServiceSelection';
import { OrderForm } from './components/OrderForm';
import { OrderHistory } from './components/OrderHistory';
import { Profile } from './components/Profile';
import { SignUp } from './components/SignUp';
import { AccountInfo } from './components/AccountInfo';
import { Help } from './components/Help';
import { Privacy } from './components/Privacy';
import { HomeScreen } from './components/HomeScreen';
import { Terms } from './components/Terms';
import { DeleteAccountModal } from './components/DeleteAccountModal';

export type ServiceType = 'electrical' | 'plumbing' | 'ac-issues' | 'construction' | 'paint-carpentry';

export interface Order {
  id: string;
  serviceType: ServiceType;
  date: string;
  time: string;
  address: string;
  status: 'pending' | 'in-progress' | 'completed' | 'cancelled';
  price: number;
  details?: string;
  numberOfPeople?: number;
  tourDuration?: string;
  pickupLocation?: string;
  specialRequests?: string;
  photos?: string[];
  issueDescription?: string;
}

export interface User {
  name: string;
  email: string;
  photoURL: string;
}

const DEMO_EMAIL = 'demo@beninelarbiservices.shop';

export default function AppContent() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentScreen, setCurrentScreen] = useState<'home' | 'service' | 'order' | 'history' | 'profile' | 'forgot-password' | 'signup' | 'account-info' | 'help' | 'privacy' | 'terms'>('home');
  const [previousScreen, setPreviousScreen] = useState<string>('home');
  const [selectedService, setSelectedService] = useState<ServiceType | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    const savedOrders = localStorage.getItem('orders');
    const savedIsLoggedIn = localStorage.getItem('isLoggedIn');

    if (savedIsLoggedIn === 'true' && savedUser) {
      try {
        const parsedUser = JSON.parse(savedUser);
        setUser(parsedUser);
        setIsLoggedIn(true);
        
        if (savedOrders) {
          setOrders(JSON.parse(savedOrders));
        }
      } catch (error) {
        console.error('Error parsing saved data:', error);
        localStorage.removeItem('user');
        localStorage.removeItem('orders');
        localStorage.removeItem('isLoggedIn');
      }
    }
  }, []);

  const handleLogin = (email: string, password: string) => {
    let loginUser: User;

    if (email === DEMO_EMAIL && password === '123456') {
      loginUser = {
        name: 'أمل العتيبي',
        email: DEMO_EMAIL,
        photoURL: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400'
      };
      
      const defaultOrders: Order[] = [
        {
          id: '1',
          serviceType: 'electrical',
          date: '2024-02-15',
          time: '10:00 ص',
          address: 'الرياض، حي النرجس، شارع التخصصي',
          status: 'completed',
          price: 250,
          issueDescription: 'انقطاع التيار الكهربائي في غرفة المعيشة',
          photos: []
        },
        {
          id: '2',
          serviceType: 'plumbing',
          date: '2024-02-20',
          time: '02:00 م',
          address: 'الرياض، حي العليا، طريق الملك فهد',
          status: 'in-progress',
          price: 180,
          issueDescription: 'تسريب مياه من الحمام الرئيسي',
          photos: []
        }
      ];
      setOrders(defaultOrders);
      localStorage.setItem('orders', JSON.stringify(defaultOrders));
    } else {
      const savedUser = localStorage.getItem('user');
      if (savedUser) {
        loginUser = JSON.parse(savedUser);
      } else {
        return;
      }
    }

    setUser(loginUser);
    setIsLoggedIn(true);
    localStorage.setItem('user', JSON.stringify(loginUser));
    localStorage.setItem('isLoggedIn', 'true');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentScreen('home');
    setUser(null);
    setOrders([]);
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('user');
    localStorage.removeItem('orders');
  };

  const handleDeleteAccount = () => {
    setShowDeleteModal(true);
  };

  const confirmDeleteAccount = () => {
    setIsLoggedIn(false);
    setCurrentScreen('home');
    setUser(null);
    setOrders([]);
    localStorage.clear();
    setShowDeleteModal(false);
  };

  const handleUpdateUser = (updatedUser: User) => {
    setUser(updatedUser);
    localStorage.setItem('user', JSON.stringify(updatedUser));
  };

  const loadDefaultOrders = () => {
    const defaultOrders: Order[] = [
      {
        id: '1',
        serviceType: 'electrical',
        date: '2024-02-15',
        time: '10:00 ص',
        address: 'الرياض، حي النرجس، شارع التخصصي',
        status: 'completed',
        price: 250,
        issueDescription: 'انقطاع التيار الكهربائي في غرفة المعيشة',
        photos: []
      },
      {
        id: '2',
        serviceType: 'plumbing',
        date: '2024-02-20',
        time: '02:00 م',
        address: 'الرياض، حي العليا، طريق الملك فهد',
        status: 'in-progress',
        price: 180,
        issueDescription: 'تسريب مياه من الحمام الرئيسي',
        photos: []
      }
    ];

    if (user?.email === DEMO_EMAIL) {
      setOrders(defaultOrders);
      localStorage.setItem('orders', JSON.stringify(defaultOrders));
    }
  };

  const handleSignUp = (userData: User) => {
    setUser(userData);
    setIsLoggedIn(true);
    localStorage.setItem('user', JSON.stringify(userData));
    setOrders([]);
    localStorage.setItem('orders', JSON.stringify([]));
    localStorage.setItem('isLoggedIn', 'true');
    setCurrentScreen('home');
  };

  const handleSelectService = (service: ServiceType) => {
    setSelectedService(service);
    setCurrentScreen('order');
  };

  const handleOrderSubmit = (order: Order) => {
    const newOrders = [...orders, order];
    setOrders(newOrders);
    localStorage.setItem('orders', JSON.stringify(newOrders));
    setCurrentScreen('history');
  };

  const handleCancelOrder = (orderId: string) => {
    const updatedOrders = orders.map(order =>
      order.id === orderId ? { ...order, status: 'cancelled' as const } : order
    );
    setOrders(updatedOrders);
    localStorage.setItem('orders', JSON.stringify(updatedOrders));
  };

  if (!isLoggedIn) {
    if (currentScreen === 'forgot-password') {
      return <ForgotPassword onBack={() => setCurrentScreen('home')} />;
    }
    
    if (currentScreen === 'signup') {
      return (
        <SignUp 
          onSignUp={handleSignUp} 
          onBack={() => setCurrentScreen('home')}
          onPrivacy={() => {
            setPreviousScreen('signup');
            setCurrentScreen('privacy');
          }}
          onTerms={() => {
            setPreviousScreen('signup');
            setCurrentScreen('terms');
          }}
        />
      );
    }
    
    if (currentScreen === 'privacy') {
      return <Privacy onBack={() => {
        if (previousScreen === 'signup') {
          setCurrentScreen('signup');
        } else if (previousScreen === 'home') {
          setCurrentScreen('home');
        } else {
          setCurrentScreen(previousScreen as any);
        }
      }} />;
    }
    
    if (currentScreen === 'terms') {
      return <Terms onBack={() => {
        if (previousScreen === 'signup') {
          setCurrentScreen('signup');
        } else if (previousScreen === 'home') {
          setCurrentScreen('home');
        } else {
          setCurrentScreen(previousScreen as any);
        }
      }} />;
    }
    
    return (
      <LoginScreen 
        onLogin={handleLogin}
        onForgotPassword={() => setCurrentScreen('forgot-password')}
        onSignUp={() => setCurrentScreen('signup')}
        onPrivacy={() => {
          setPreviousScreen('home');
          setCurrentScreen('privacy');
        }}
        onTerms={() => {
          setPreviousScreen('home');
          setCurrentScreen('terms');
        }}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#111827]" dir="rtl">
      {showDeleteModal && (
        <DeleteAccountModal
          onConfirm={confirmDeleteAccount}
          onCancel={() => setShowDeleteModal(false)}
        />
      )}

      <div className="pb-20">
        {currentScreen === 'home' && (
          <HomeScreen onSelectService={() => setCurrentScreen('service')} />
        )}
        
        {currentScreen === 'service' && (
          <ServiceSelection onSelectService={handleSelectService} />
        )}
        
        {currentScreen === 'order' && selectedService && (
          <OrderForm
            serviceType={selectedService}
            onSubmit={handleOrderSubmit}
            onBack={() => setCurrentScreen('service')}
          />
        )}
        
        {currentScreen === 'history' && (
          <OrderHistory
            orders={orders}
            onCancelOrder={handleCancelOrder}
            onLoadDefault={loadDefaultOrders}
          />
        )}
        
        {currentScreen === 'profile' && user && (
          <Profile
            user={user}
            onLogout={handleLogout}
            onDeleteAccount={handleDeleteAccount}
            onNavigateToAccountInfo={() => setCurrentScreen('account-info')}
            onNavigateToHelp={() => setCurrentScreen('help')}
            onNavigateToPrivacy={() => setCurrentScreen('privacy')}
            onNavigateToTerms={() => setCurrentScreen('terms')}
          />
        )}
        
        {currentScreen === 'account-info' && user && (
          <AccountInfo user={user} onBack={() => setCurrentScreen('profile')} onUpdateUser={handleUpdateUser} />
        )}
        
        {currentScreen === 'help' && (
          <Help onBack={() => setCurrentScreen('profile')} />
        )}
        
        {currentScreen === 'privacy' && (
          <Privacy onBack={() => setCurrentScreen('profile')} />
        )}
        
        {currentScreen === 'terms' && (
          <Terms onBack={() => setCurrentScreen('profile')} />
        )}
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-[#1F2937]/95 backdrop-blur-2xl border-t-2 border-[#EA580C]/30 max-w-md mx-auto shadow-2xl z-50">
        <div className="flex items-center justify-around py-3 px-2">
          <button
            onClick={() => setCurrentScreen('home')}
            className="relative group flex-1 py-2"
          >
            <div className={`flex flex-col items-center gap-1 transition-all duration-300 ${
              currentScreen === 'home' ? 'transform -translate-y-1' : ''
            }`}>
              {currentScreen === 'home' && (
                <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-12 h-1 bg-gradient-to-r from-[#EA580C] to-[#FACC15] rounded-full"></div>
              )}
              <div className={`rounded-2xl p-3 transition-all duration-300 ${
                currentScreen === 'home'
                  ? 'bg-gradient-to-br from-[#EA580C] to-[#C2410C] shadow-xl shadow-[#EA580C]/50 scale-110'
                  : 'bg-white/5 group-hover:bg-white/10'
              }`}>
                <Home className={`w-5 h-5 transition-all ${
                  currentScreen === 'home' ? 'text-white' : 'text-white/50 group-hover:text-white/80'
                }`} />
              </div>
              <span className={`text-xs transition-all duration-300 ${
                currentScreen === 'home'
                  ? 'text-[#FACC15] font-bold'
                  : 'text-white/50 group-hover:text-white/70'
              }`}>
                الرئيسية
              </span>
            </div>
          </button>

          <button
            onClick={() => setCurrentScreen('service')}
            className="relative group flex-1 py-2"
          >
            <div className={`flex flex-col items-center gap-1 transition-all duration-300 ${
              currentScreen === 'service' || currentScreen === 'order' ? 'transform -translate-y-1' : ''
            }`}>
              {(currentScreen === 'service' || currentScreen === 'order') && (
                <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-12 h-1 bg-gradient-to-r from-[#EA580C] to-[#FACC15] rounded-full"></div>
              )}
              <div className={`rounded-2xl p-3 transition-all duration-300 ${
                currentScreen === 'service' || currentScreen === 'order'
                  ? 'bg-gradient-to-br from-[#EA580C] to-[#C2410C] shadow-xl shadow-[#EA580C]/50 scale-110'
                  : 'bg-white/5 group-hover:bg-white/10'
              }`}>
                <ClipboardList className={`w-5 h-5 transition-all ${
                  currentScreen === 'service' || currentScreen === 'order' ? 'text-white' : 'text-white/50 group-hover:text-white/80'
                }`} />
              </div>
              <span className={`text-xs transition-all duration-300 ${
                currentScreen === 'service' || currentScreen === 'order'
                  ? 'text-[#FACC15] font-bold'
                  : 'text-white/50 group-hover:text-white/70'
              }`}>
                الخدمات
              </span>
            </div>
          </button>

          <button
            onClick={() => setCurrentScreen('history')}
            className="relative group flex-1 py-2"
          >
            <div className={`flex flex-col items-center gap-1 transition-all duration-300 ${
              currentScreen === 'history' ? 'transform -translate-y-1' : ''
            }`}>
              {currentScreen === 'history' && (
                <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-12 h-1 bg-gradient-to-r from-[#EA580C] to-[#FACC15] rounded-full"></div>
              )}
              <div className={`rounded-2xl p-3 transition-all duration-300 ${
                currentScreen === 'history'
                  ? 'bg-gradient-to-br from-[#EA580C] to-[#C2410C] shadow-xl shadow-[#EA580C]/50 scale-110'
                  : 'bg-white/5 group-hover:bg-white/10'
              }`}>
                <Calendar className={`w-5 h-5 transition-all ${
                  currentScreen === 'history' ? 'text-white' : 'text-white/50 group-hover:text-white/80'
                }`} />
              </div>
              <span className={`text-xs transition-all duration-300 ${
                currentScreen === 'history'
                  ? 'text-[#FACC15] font-bold'
                  : 'text-white/50 group-hover:text-white/70'
              }`}>
                حجوزاتي
              </span>
            </div>
          </button>

          <button
            onClick={() => setCurrentScreen('profile')}
            className="relative group flex-1 py-2"
          >
            <div className={`flex flex-col items-center gap-1 transition-all duration-300 ${
              currentScreen === 'profile' || currentScreen === 'account-info' || currentScreen === 'help' || currentScreen === 'privacy' || currentScreen === 'terms'
                ? 'transform -translate-y-1' 
                : ''
            }`}>
              {(currentScreen === 'profile' || currentScreen === 'account-info' || currentScreen === 'help' || currentScreen === 'privacy' || currentScreen === 'terms') && (
                <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-12 h-1 bg-gradient-to-r from-[#EA580C] to-[#FACC15] rounded-full"></div>
              )}
              <div className={`rounded-2xl p-3 transition-all duration-300 ${
                currentScreen === 'profile' || currentScreen === 'account-info' || currentScreen === 'help' || currentScreen === 'privacy' || currentScreen === 'terms'
                  ? 'bg-gradient-to-br from-[#EA580C] to-[#C2410C] shadow-xl shadow-[#EA580C]/50 scale-110'
                  : 'bg-white/5 group-hover:bg-white/10'
              }`}>
                <User className={`w-5 h-5 transition-all ${
                  currentScreen === 'profile' || currentScreen === 'account-info' || currentScreen === 'help' || currentScreen === 'privacy' || currentScreen === 'terms' ? 'text-white' : 'text-white/50 group-hover:text-white/80'
                }`} />
              </div>
              <span className={`text-xs transition-all duration-300 ${
                currentScreen === 'profile' || currentScreen === 'account-info' || currentScreen === 'help' || currentScreen === 'privacy' || currentScreen === 'terms'
                  ? 'text-[#FACC15] font-bold'
                  : 'text-white/50 group-hover:text-white/70'
              }`}>
                حسابي
              </span>
            </div>
          </button>
        </div>
      </div>

      <button
        onClick={() => setCurrentScreen('service')}
        className="fixed bottom-24 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-[#EA580C] to-[#C2410C] text-white px-8 py-4 rounded-full shadow-2xl hover:shadow-[#EA580C]/50 transition-all duration-300 hover:scale-110 font-bold text-sm flex items-center gap-2 z-40 max-w-md"
      >
        <ClipboardList className="w-5 h-5" />
        <span>احجز خدمة الآن</span>
      </button>
    </div>
  );
}