import { useState } from 'react';
import { User } from '../App';
import { ChevronRight, User as UserIcon, Mail, Lock, Eye, EyeOff, UserPlus, Shield } from 'lucide-react';
import logoImage from 'figma:asset/587b16f098ad5fb2346ed0f72357912801ca07e8.png';

interface SignUpProps {
  onSignUp: (user: User) => void;
  onBack: () => void;
  onPrivacy: () => void;
  onTerms: () => void;
}

export function SignUp({ onSignUp, onBack, onPrivacy, onTerms }: SignUpProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirmPassword) {
      alert('كلمات المرور غير متطابقة');
      return;
    }

    if (!agreedToTerms) {
      alert('يرجى الموافقة على الشروط والأحكام');
      return;
    }

    const newUser: User = {
      name: formData.name,
      email: formData.email,
      photoURL: 'https://images.unsplash.com/photo-1655249493799-9cee4fe983bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMHBlcnNvbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc3MDcwNzcxNXww&ixlib=rb-4.1.0&q=80&w=1080'
    };

    onSignUp(newUser);
  };

  return (
    <div className="min-h-screen bg-[#111827] flex items-center justify-center p-4" dir="rtl">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute w-96 h-96 bg-[#EA580C] rounded-full blur-3xl opacity-20 -top-32 -right-32 animate-pulse"></div>
        <div className="absolute w-96 h-96 bg-[#FACC15] rounded-full blur-3xl opacity-20 -bottom-32 -left-32 animate-pulse"></div>
      </div>

      <div className="max-w-md w-full my-8 relative z-10">
        <button
          onClick={onBack}
          className="mb-8 text-[#FACC15] hover:text-white flex items-center gap-2 transition-colors bg-white/5 backdrop-blur-sm rounded-2xl px-5 py-3 border border-white/10 font-medium group"
        >
          <ChevronRight className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          <span>رجوع</span>
        </button>

        {/* Logo Section */}
        <div className="text-center mb-10">
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-[#EA580C] to-[#FACC15] rounded-3xl blur-2xl opacity-50"></div>
              <div className="relative w-24 h-24 bg-gradient-to-br from-[#EA580C] to-[#FACC15] rounded-3xl flex items-center justify-center shadow-2xl p-4">
                <img src={logoImage} alt="BENINE LARBI SERVICES" className="w-full h-full object-contain" />
              </div>
            </div>
          </div>
          <div className="flex items-center justify-center gap-3 mb-3">
            <UserPlus className="w-8 h-8 text-[#FACC15]" />
            <h1 className="text-3xl text-white font-bold">إنشاء حساب جديد</h1>
          </div>
          <p className="text-sm text-[#FACC15] font-medium">BENINE LARBI SERVICES</p>
        </div>

        {/* Sign Up Form */}
        <div className="bg-white/5 backdrop-blur-2xl rounded-3xl p-8 border border-white/10 shadow-2xl">
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Name Input */}
            <div>
              <label className="block text-sm text-white/80 mb-3 font-medium">الاسم الكامل</label>
              <div className="relative group">
                <UserIcon className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white/40 w-5 h-5 group-focus-within:text-[#FACC15] transition-colors" />
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full pr-12 pl-4 py-4 border-2 border-white/10 rounded-2xl focus:outline-none focus:border-[#FACC15] transition-all bg-white/5 text-white placeholder-white/40"
                  placeholder="أحمد محمد"
                  required
                />
              </div>
            </div>

            {/* Email Input */}
            <div>
              <label className="block text-sm text-white/80 mb-3 font-medium">البريد الإلكتروني</label>
              <div className="relative group">
                <Mail className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white/40 w-5 h-5 group-focus-within:text-[#FACC15] transition-colors" />
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full pr-12 pl-4 py-4 border-2 border-white/10 rounded-2xl focus:outline-none focus:border-[#FACC15] transition-all bg-white/5 text-white placeholder-white/40"
                  placeholder="example@beninelarbiservices.shop"
                  required
                />
              </div>
            </div>

            {/* Password Input */}
            <div>
              <label className="block text-sm text-white/80 mb-3 font-medium">كلمة المرور</label>
              <div className="relative group">
                <Lock className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white/40 w-5 h-5 group-focus-within:text-[#FACC15] transition-colors" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="w-full pr-12 pl-12 py-4 border-2 border-white/10 rounded-2xl focus:outline-none focus:border-[#FACC15] transition-all bg-white/5 text-white placeholder-white/40"
                  placeholder="••••••"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/40 hover:text-[#FACC15] transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Confirm Password Input */}
            <div>
              <label className="block text-sm text-white/80 mb-3 font-medium">تأكيد كلمة المرور</label>
              <div className="relative group">
                <Lock className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white/40 w-5 h-5 group-focus-within:text-[#FACC15] transition-colors" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                  className="w-full pr-12 pl-4 py-4 border-2 border-white/10 rounded-2xl focus:outline-none focus:border-[#FACC15] transition-all bg-white/5 text-white placeholder-white/40"
                  placeholder="••••••"
                  required
                />
              </div>
            </div>

            {/* Terms Agreement */}
            <div className="flex items-start gap-3 p-4 bg-[#FACC15]/10 border border-[#FACC15]/30 rounded-2xl backdrop-blur-sm">
              <input
                type="checkbox"
                id="terms"
                checked={agreedToTerms}
                onChange={(e) => setAgreedToTerms(e.target.checked)}
                className="mt-1 w-5 h-5 rounded-lg border-[#FACC15] text-[#EA580C] focus:ring-[#FACC15] bg-white/10"
              />
              <label htmlFor="terms" className="text-sm text-white/80 cursor-pointer leading-relaxed">
                أوافق على{' '}
                <button type="button" onClick={onTerms} className="text-[#FACC15] hover:underline font-medium">
                  الشروط والأحكام
                </button>
                {' '}و{' '}
                <button type="button" onClick={onPrivacy} className="text-[#FACC15] hover:underline font-medium">
                  سياسة الخصوصية
                </button>
              </label>
            </div>

            {/* Sign Up Button */}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-[#EA580C] to-[#C2410C] text-white py-4 rounded-2xl hover:shadow-2xl hover:shadow-[#EA580C]/50 transition-all duration-300 transform hover:scale-[1.02] font-medium text-lg flex items-center justify-center gap-2"
            >
              <UserPlus className="w-5 h-5" />
              <span>إنشاء الحساب</span>
            </button>
          </form>

          {/* Security Note */}
          <div className="mt-6 flex items-start gap-3 p-4 bg-blue-500/10 border border-blue-500/30 rounded-2xl">
            <Shield className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
            <p className="text-xs text-blue-200 leading-relaxed">
              🔒 بياناتك آمنة ومحمية. نحن نستخدم أعلى معايير الأمان لحماية معلوماتك الشخصية.
            </p>
          </div>
        </div>

        {/* Login Link */}
        <div className="text-center mt-6 bg-white/5 backdrop-blur-sm rounded-2xl p-4 border border-white/10">
          <p className="text-white/70 text-sm">
            لديك حساب بالفعل؟{' '}
            <button
              onClick={onBack}
              className="text-[#FACC15] font-medium hover:underline"
            >
              تسجيل الدخول
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}