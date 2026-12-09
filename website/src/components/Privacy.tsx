import { ChevronRight, Shield, Eye, Lock, UserCheck, Database, AlertCircle } from 'lucide-react';
import logoImage from 'figma:asset/587b16f098ad5fb2346ed0f72357912801ca07e8.png';

interface PrivacyProps {
  onBack: () => void;
}

export function Privacy({ onBack }: PrivacyProps) {
  return (
    <div className="min-h-screen bg-[#111827] pb-24" dir="rtl">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-96 h-96 bg-[#EA580C] rounded-full blur-3xl opacity-20 -top-32 -right-32 animate-pulse"></div>
        <div className="absolute w-96 h-96 bg-[#FACC15] rounded-full blur-3xl opacity-20 top-64 -left-32"></div>
      </div>

      {/* Header */}
      <div className="relative z-10">
        <div className="bg-gradient-to-r from-[#EA580C] via-[#C2410C] to-[#EA580C] text-white p-6 rounded-b-3xl shadow-2xl">
          <div className="max-w-md mx-auto">
            <button
              onClick={onBack}
              className="mb-6 text-[#FACC15] hover:text-white flex items-center gap-2 transition-colors font-medium group"
            >
              <ChevronRight className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              <span>رجوع</span>
            </button>

            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-gradient-to-br from-[#FACC15] to-[#FDE047] rounded-2xl flex items-center justify-center shadow-2xl">
                <Shield className="w-8 h-8 text-[#374151]" />
              </div>
              <div>
                <h1 className="text-3xl font-bold mb-1">سياسة الخصوصية</h1>
                <p className="text-[#FACC15] text-sm font-medium">🔒 كيف نحمي بياناتك</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-md mx-auto px-4 -mt-4 relative z-10">
        <div className="bg-white/5 backdrop-blur-2xl rounded-3xl p-6 border border-white/10 shadow-2xl mb-6">
          <div className="mb-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-[#FACC15] to-[#FDE047] rounded-xl flex items-center justify-center shadow-lg">
                <Shield className="w-6 h-6 text-[#374151]" />
              </div>
              <h2 className="text-xl text-white font-bold">التزامنا بخصوصيتك</h2>
            </div>
            <p className="text-white/70 text-sm leading-relaxed">
              في BENINE LARBI SERVICES، نحن ملتزمون بحماية خصوصيتك وأمان بياناتك الشخصية. توضح هذه السياسة كيفية جمعنا واستخدامنا وحماية معلوماتك.
            </p>
          </div>

          <div className="space-y-6">
            {/* Section 1 */}
            <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-10 h-10 bg-gradient-to-br from-[#3B82F6] to-[#2563EB] rounded-xl flex items-center justify-center shadow-lg">
                  <Database className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-white font-bold">المعلومات التي نجمعها</h3>
              </div>
              <div className="pr-12 text-sm text-white/70 space-y-2">
                <p className="mb-2">نقوم بجمع المعلومات التالية:</p>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-[#FACC15] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>المعلومات الشخصية: الاسم، البريد الإلكتروني، رقم الهاتف</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-[#FACC15] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>معلومات البلاغات: تفاصيل العطل، المواعيد، العناوين</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-[#FACC15] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>معلومات الاستخدام: كيفية استخدامك للتطبيق</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Section 2 */}
            <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-10 h-10 bg-gradient-to-br from-[#10B981] to-[#059669] rounded-xl flex items-center justify-center shadow-lg">
                  <Eye className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-white font-bold">كيف نستخدم معلوماتك</h3>
              </div>
              <div className="pr-12 text-sm text-white/70 space-y-2">
                <p className="mb-2">نستخدم معلوماتك للأغراض التالية:</p>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-[#FACC15] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>تقديم خدمات توثيق الأعطال</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-[#FACC15] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>إدارة وتأكيد البلاغات</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-[#FACC15] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>التواصل معك بخصوص خدماتنا</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-[#FACC15] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>تحسين جودة خدماتنا</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Section 3 */}
            <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-10 h-10 bg-gradient-to-br from-[#EA580C] to-[#C2410C] rounded-xl flex items-center justify-center shadow-lg">
                  <Lock className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-white font-bold">حماية معلوماتك</h3>
              </div>
              <div className="pr-12 text-sm text-white/70 space-y-2">
                <p className="mb-2">نتخذ تدابير أمنية صارمة لحماية بياناتك:</p>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-[#FACC15] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>تشفير البيانات أثناء النقل والتخزين</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-[#FACC15] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>خوادم آمنة محمية بجدران نارية</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-[#FACC15] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>الوصول المحدود للبيانات للموظفين المصرح لهم فقط</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-[#FACC15] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>مراجعة وتحديث إجراءات الأمان بشكل منتظم</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Section 4 */}
            <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-10 h-10 bg-gradient-to-br from-[#8B5CF6] to-[#7C3AED] rounded-xl flex items-center justify-center shadow-lg">
                  <UserCheck className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-white font-bold">حقوقك</h3>
              </div>
              <div className="pr-12 text-sm text-white/70 space-y-2">
                <p className="mb-2">لديك الحق في:</p>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-[#FACC15] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>الوصول إلى بياناتك الشخصية</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-[#FACC15] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>تصحيح أو تحديث معلوماتك</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-[#FACC15] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>طلب حذف حسابك وبياناتك</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-[#FACC15] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>الاعتراض على معالجة بياناتك</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Section 5 */}
            <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-10 h-10 bg-gradient-to-br from-[#F59E0B] to-[#D97706] rounded-xl flex items-center justify-center shadow-lg">
                  <AlertCircle className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-white font-bold">مشاركة المعلومات</h3>
              </div>
              <div className="pr-12 text-sm text-white/70 space-y-2">
                <p className="mb-2">نحن لا نبيع أو نؤجر معلوماتك الشخصية لأطراف ثالثة. قد نشارك معلوماتك فقط في الحالات التالية:</p>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-[#FACC15] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>مع موافقتك الصريحة</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-[#FACC15] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>لتلبية متطلبات قانونية</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-[#FACC15] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>لحماية حقوقنا وممتلكاتنا</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Section */}
        <div className="bg-gradient-to-br from-[#FACC15] to-[#FDE047] rounded-3xl p-6 border-2 border-[#EA580C] shadow-2xl mb-6">
          <div className="flex items-start gap-3 mb-4">
            <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center p-2 flex-shrink-0">
              <img src={logoImage} alt="BENINE LARBI SERVICES" className="w-full h-full object-contain" />
            </div>
            <div>
              <h3 className="text-[#374151] font-bold mb-1">اتصل بنا</h3>
              <p className="text-sm text-gray-700 leading-relaxed">
                إذا كان لديك أي أسئلة حول سياسة الخصوصية، يرجى التواصل معنا:
              </p>
            </div>
          </div>
          <div className="space-y-2 text-sm text-gray-700">
            <p className="flex items-center gap-2">
              <span className="text-[#EA580C]">📧</span>
              <span className="font-medium">info@beninelarbiservices.shop</span>
            </p>
            <p className="flex items-center gap-2">
              <span className="text-[#EA580C]">🌐</span>
              <span className="font-medium">beninelarbiservices.shop</span>
            </p>
          </div>
        </div>

        {/* Last Updated */}
        <div className="text-center mb-6">
          <p className="text-xs text-white/50">آخر تحديث: 10 فبراير 2026</p>
        </div>
      </div>
    </div>
  );
}