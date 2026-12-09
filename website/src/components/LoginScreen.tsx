import { Mail, Lock, Eye, EyeOff, AlertCircle, Camera, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router';
import logoImage from 'figma:asset/587b16f098ad5fb2346ed0f72357912801ca07e8.png';

interface LoginScreenProps {
  onLogin: (email: string, password: string) => void;
  onForgotPassword: () => void;
  onSignUp: () => void;
  onPrivacy?: () => void;
  onTerms?: () => void;
}

export function LoginScreen({ onLogin, onForgotPassword, onSignUp, onPrivacy, onTerms }: LoginScreenProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Simulate loading
    setTimeout(() => {
      if (email === 'demo@beninelarbiservices.shop' && password === '123456') {
        onLogin(email, password);
      } else {
        setError('البريد الإلكتروني أو كلمة المرور غير صحيحة');
        setIsLoading(false);
      }
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#111827] flex items-center justify-center p-4 relative overflow-hidden" dir="rtl">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-96 h-96 bg-[#EA580C] rounded-full blur-3xl opacity-20 -top-48 -right-48 animate-pulse"></div>
        <div className="absolute w-96 h-96 bg-[#FACC15] rounded-full blur-3xl opacity-20 -bottom-48 -left-48 animate-pulse delay-1000"></div>
        <div className="absolute w-64 h-64 bg-[#3B82F6] rounded-full blur-3xl opacity-10 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></div>
      </div>

      <div className="w-full max-w-md relative z-10">
        {/* Back to Website Button */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 mb-6 text-white/70 hover:text-white transition-colors bg-white/5 backdrop-blur-sm rounded-2xl px-5 py-3 border border-white/10 font-medium group"
        >
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          <span>العودة للموقع</span>
        </Link>

        {/* Logo Section - Redesigned */}
        <div className="text-center mb-12">
          <div className="relative mb-8">
            <div className="mb-6 flex justify-center">
              <div className="absolute inset-0 bg-gradient-to-r from-[#EA580C] to-[#FACC15] rounded-3xl blur-xl opacity-50"></div>
              <div className="relative w-32 h-32 bg-gradient-to-br from-[#EA580C] via-[#C2410C] to-[#FACC15] rounded-3xl flex items-center justify-center shadow-2xl transform hover:scale-110 transition-transform duration-300 p-5">
                <img src={logoImage} alt="BENINE LARBI SERVICES" className="w-full h-full object-contain drop-shadow-2xl" />
              </div>
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl text-white mb-3 font-black tracking-tight">
            BENINE LARBI SERVICES
          </h1>
          <div className="flex items-center justify-center gap-2 text-[#FACC15] text-lg mb-4">
            <Camera className="w-5 h-5" />
            <p className="font-medium">توثيق الأعطال بالصور</p>
          </div>
        </div>

        {/* Login Form - Completely Redesigned */}
        <div className="bg-white/10 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-white/20">
          <div className="flex items-center justify-center gap-3 mb-8">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent to-white/30"></div>
            <h2 className="text-2xl text-white font-bold">تسجيل الدخول</h2>
            <div className="flex-1 h-px bg-gradient-to-l from-transparent to-white/30"></div>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email Input */}
            <div>
              <label className="block text-sm text-white/80 mb-2 font-medium">البريد الإلكتروني</label>
              <div className="relative group">
                <Mail className="absolute right-4 top-1/2 transform -translate-y-1/2 text-[#FACC15] w-5 h-5" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pr-12 pl-4 py-4 bg-white/5 border-2 border-white/10 rounded-2xl focus:outline-none focus:border-[#FACC15] focus:bg-white/10 transition-all text-white placeholder-white/40"
                  placeholder="example@beninelarbiservices.shop"
                />
              </div>
            </div>

            {/* Password Input */}
            <div>
              <label className="block text-sm text-white/80 mb-2 font-medium">كلمة المرور</label>
              <div className="relative group">
                <Lock className="absolute right-4 top-1/2 transform -translate-y-1/2 text-[#FACC15] w-5 h-5" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pr-12 pl-12 py-4 bg-white/5 border-2 border-white/10 rounded-2xl focus:outline-none focus:border-[#FACC15] focus:bg-white/10 transition-all text-white placeholder-white/40"
                  placeholder="••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/60 hover:text-[#FACC15] transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="flex items-center gap-3 p-4 bg-red-500/20 border border-red-500/50 rounded-2xl text-red-200 backdrop-blur-sm">
                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                <span className="text-sm font-medium">{error}</span>
              </div>
            )}

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 cursor-pointer group">
                <input
                  type="checkbox"
                  className="w-4 h-4 rounded border-white/20 bg-white/5 text-[#EA580C] focus:ring-[#FACC15] focus:ring-2"
                />
                <span className="text-white/70 group-hover:text-white transition-colors">تذكرني</span>
              </label>
              <button
                type="button"
                onClick={onForgotPassword}
                className="text-[#FACC15] hover:text-[#EA580C] transition-colors font-medium"
              >
                نسيت كلمة المرور؟
              </button>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="relative w-full bg-gradient-to-r from-[#EA580C] via-[#C2410C] to-[#EA580C] text-white py-4 rounded-2xl font-bold text-lg shadow-2xl hover:shadow-[#EA580C]/50 transition-all duration-300 transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden group"
            >
              <span className="relative z-10">{isLoading ? 'جاري التحقق...' : 'دخول'}</span>
              <div className="absolute inset-0 bg-gradient-to-r from-[#FACC15] to-[#EA580C] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>
          </form>
        </div>

        {/* Sign Up Link */}
        <div className="text-center mt-8 bg-white/5 backdrop-blur-md rounded-2xl p-4 border border-white/10">
          <p className="text-white/70">
            ليس لديك حساب؟{' '}
            <button
              onClick={onSignUp}
              className="text-[#FACC15] font-bold hover:text-[#EA580C] transition-colors"
            >
              إنشاء حساب جديد
            </button>
          </p>
        </div>

        {/* Footer Links */}
        <div className="flex justify-center gap-4 mt-6 text-sm text-white/50">
          <button 
            onClick={onPrivacy}
            className="hover:text-[#FACC15] transition-colors"
          >
            سياسة الخصوصية
          </button>
          <span>•</span>
          <button 
            onClick={onTerms}
            className="hover:text-[#FACC15] transition-colors"
          >
            الشروط والأحكام
          </button>
        </div>
      </div>
    </div>
  );
}