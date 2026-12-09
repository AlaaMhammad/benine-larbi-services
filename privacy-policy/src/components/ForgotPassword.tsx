import { useState } from 'react';
import { ChevronRight, Mail, CheckCircle, KeyRound } from 'lucide-react';
import logoImage from 'figma:asset/587b16f098ad5fb2346ed0f72357912801ca07e8.png';

interface ForgotPasswordProps {
  onBack: () => void;
}

export function ForgotPassword({ onBack }: ForgotPasswordProps) {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-[#111827] flex items-center justify-center p-4" dir="rtl">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div className="absolute w-96 h-96 bg-[#EA580C] rounded-full blur-3xl opacity-20 -top-32 -right-32 animate-pulse"></div>
          <div className="absolute w-96 h-96 bg-[#FACC15] rounded-full blur-3xl opacity-20 -bottom-32 -left-32 animate-pulse"></div>
        </div>

        <div className="max-w-md w-full relative z-10">
          <div className="bg-white/5 backdrop-blur-2xl rounded-3xl p-8 border border-white/10 shadow-2xl text-center">
            <div className="flex justify-center mb-6">
              <div className="w-24 h-24 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center shadow-2xl">
                <CheckCircle className="w-14 h-14 text-white" />
              </div>
            </div>
            <h2 className="text-3xl text-white font-bold mb-4">تم إرسال الرابط!</h2>
            <p className="text-white/70 mb-8 leading-relaxed text-lg">
              تم إرسال رابط إعادة تعيين كلمة المرور إلى بريدك الإلكتروني. يرجى التحقق من صندوق الوارد الخاص بك.
            </p>
            <button
              onClick={onBack}
              className="w-full bg-gradient-to-r from-[#EA580C] to-[#C2410C] text-white py-4 rounded-2xl hover:shadow-2xl hover:shadow-[#EA580C]/50 transition-all font-medium text-lg"
            >
              العودة لتسجيل الدخول
            </button>
          </div>
        </div>
      </div>
    );
  }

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
            <KeyRound className="w-8 h-8 text-[#FACC15]" />
            <h1 className="text-3xl text-white font-bold">استعادة كلمة المرور</h1>
          </div>
          <p className="text-sm text-[#FACC15] font-medium">BENINE LARBI SERVICES</p>
        </div>

        {/* Form */}
        <div className="bg-white/5 backdrop-blur-2xl rounded-3xl p-8 border border-white/10 shadow-2xl">
          <p className="text-white/70 mb-8 text-center leading-relaxed">
            أدخل بريدك الإلكتروني وسنرسل لك رابطاً لإعادة تعيين كلمة المرور
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email Input */}
            <div>
              <label className="block text-sm text-white/80 mb-3 font-medium">البريد الإلكتروني</label>
              <div className="relative group">
                <Mail className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white/40 w-5 h-5 group-focus-within:text-[#FACC15] transition-colors" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pr-12 pl-4 py-4 border-2 border-white/10 rounded-2xl focus:outline-none focus:border-[#FACC15] transition-all bg-white/5 text-white placeholder-white/40"
                  placeholder="example@beninelarbiservices.shop"
                  required
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-[#EA580C] to-[#C2410C] text-white py-4 rounded-2xl hover:shadow-2xl hover:shadow-[#EA580C]/50 transition-all duration-300 transform hover:scale-[1.02] font-medium text-lg"
            >
              إرسال رابط الاستعادة
            </button>
          </form>

          {/* Info Box */}
          <div className="mt-6 bg-[#FACC15]/10 border border-[#FACC15]/30 rounded-2xl p-4 backdrop-blur-sm">
            <p className="text-xs text-white/60 text-center leading-relaxed">
              💡 قد يستغرق وصول البريد بضع دقائق. تحقق من مجلد الرسائل غير المرغوب فيها إذا لم تجد الرسالة.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}