import { ChevronRight, FileText, CheckCircle, XCircle, AlertCircle, Scale, Clock } from 'lucide-react';
import logoImage from 'figma:asset/587b16f098ad5fb2346ed0f72357912801ca07e8.png';

interface TermsProps {
  onBack: () => void;
}

export function Terms({ onBack }: TermsProps) {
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
                <FileText className="w-8 h-8 text-[#374151]" />
              </div>
              <div>
                <h1 className="text-3xl font-bold mb-1">الشروط والأحكام</h1>
                <p className="text-[#FACC15] text-sm font-medium">📋 شروط استخدام الخدمة</p>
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
                <FileText className="w-6 h-6 text-[#374151]" />
              </div>
              <h2 className="text-xl text-white font-bold">مرحباً بك في BENINE LARBI SERVICES</h2>
            </div>
            <p className="text-white/70 text-sm leading-relaxed">
              باستخدامك لخدماتنا، فإنك توافق على الالتزام بالشروط والأحكام التالية. يرجى قراءتها بعناية.
            </p>
          </div>

          <div className="space-y-6">
            {/* Section 1 */}
            <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-10 h-10 bg-gradient-to-br from-[#3B82F6] to-[#2563EB] rounded-xl flex items-center justify-center shadow-lg">
                  <CheckCircle className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-white font-bold">الخدمات المقدمة</h3>
              </div>
              <div className="pr-12 text-sm text-white/70 space-y-2">
                <p className="mb-2">نقدم خدمات توثيق الأعطال بالصور تشمل:</p>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-[#FACC15] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>توثيق أعطال الكهرباء والتمديدات</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-[#FACC15] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>توثيق أعطال السباكة واتسريبات</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-[#FACC15] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>توثيق أعطال أنظمة التكييف</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-[#FACC15] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>توثيق التشققات وأعطال البناء</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-[#FACC15] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>توثيق أعطال الدهان والنجارة</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Section 2 */}
            <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-10 h-10 bg-gradient-to-br from-[#10B981] to-[#059669] rounded-xl flex items-center justify-center shadow-lg">
                  <Clock className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-white font-bold">الحجز والإلغاء</h3>
              </div>
              <div className="pr-12 text-sm text-white/70 space-y-2">
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-[#FACC15] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>الخدمة متاحة 24/7 على مدار الأسبوع</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-[#FACC15] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>يمكن إلغاء أو تعديل الحجز قبل 12 ساعة دون رسوم</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-[#FACC15] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>الإلغاء المتأخر (أقل من 12 ساعة) قد يخضع لرسوم إلغاء</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-[#FACC15] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>عدم الحضور في الموعد المحدد دون إشعار يُعتبر إلغاءً</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Section 3 */}
            <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-10 h-10 bg-gradient-to-br from-[#EA580C] to-[#C2410C] rounded-xl flex items-center justify-center shadow-lg">
                  <Scale className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-white font-bold">الأسعار والدفع</h3>
              </div>
              <div className="pr-12 text-sm text-white/70 space-y-2">
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-[#FACC15] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>جميع الأسعار شاملة ضريبة القيمة المضافة (15%)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-[#FACC15] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>الدفع نقداً فقط بعد الانتهاء من خدمة التوثيق</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-[#FACC15] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>قد تختلف الأسعار بناءً على نوع العطل ومستوى الأولوية</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-[#FACC15] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>سيتم إبلاغك بالسعر النهائي قبل تأكيد البلاغ</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Section 4 */}
            <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-10 h-10 bg-gradient-to-br from-[#8B5CF6] to-[#7C3AED] rounded-xl flex items-center justify-center shadow-lg">
                  <CheckCircle className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-white font-bold">التسليم وضمان الجودة</h3>
              </div>
              <div className="pr-12 text-sm text-white/70 space-y-2">
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-[#FACC15] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>تقرير تفصيلي مع صور عاية الجودة للعط</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-[#FACC15] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>توصيات مهنية لإصلاح العطل</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-[#FACC15] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>تسليم التقرير خلال 24 ساعة من التوثيق</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-[#FACC15] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>نلتزم بمعايير الدقة والاحترافية</span>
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
                <h3 className="text-white font-bold">مسؤوليات العميل</h3>
              </div>
              <div className="pr-12 text-sm text-white/70 space-y-2">
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-[#FACC15] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>توفير الوصول الآمن لموقع العطل</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-[#FACC15] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>تقديم وصف دقيق للعطل عند الحجز</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-[#FACC15] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>التواجد في الموقع أو توفير مفتاح الدخول</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-[#FACC15] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>توفير معلومات دقيقة عن العنوان والموقع</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Section 6 */}
            <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-10 h-10 bg-gradient-to-br from-[#EF4444] to-[#DC2626] rounded-xl flex items-center justify-center shadow-lg">
                  <XCircle className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-white font-bold">إخلاء المسؤولية</h3>
              </div>
              <div className="pr-12 text-sm text-white/70 space-y-2">
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-[#FACC15] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>الخدمة للتوثيق فقط ولا تشمل إصلاح الأعطال</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-[#FACC15] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>قد نؤجل الخدمة في حالة الطقس السيء للسلامة</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-[#FACC15] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>غير مسؤولين عن معلومات غير دقيقة من العميل</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Section 7 */}
            <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-10 h-10 bg-gradient-to-br from-[#06B6D4] to-[#0891B2] rounded-xl flex items-center justify-center shadow-lg">
                  <FileText className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-white font-bold">تعديل الشروط</h3>
              </div>
              <div className="pr-12 text-sm text-white/70 space-y-2">
                <p>
                  نحتفظ بالحق في تعديل هذه الشروط والأحكام في أي وقت. سيتم إشعارك بأي تغييرات جوهرية عبر البريد الإلكتروني أو من خلال التطبيق.
                </p>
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
              <h3 className="text-[#374151] font-bold mb-1">أسئلة حول الشروط؟</h3>
              <p className="text-sm text-gray-700 leading-relaxed">
                إذا كان لديك أي استفسارات حول شروط الاستخدام، لا تتردد في التواصل معنا:
              </p>
            </div>
          </div>
          <div className="space-y-2 text-sm text-gray-700">
            <p className="flex items-center gap-2">
              <span className="text-[#EA580C]">📧</span>
              <span className="font-medium">info@beninelarbiservices.shop</span>
            </p>
            <p className="flex items-center gap-2">
              <span className="text-[#EA580C]">📱</span>
              <span className="font-medium">+966 50 000 0000</span>
            </p>
          </div>
        </div>

        {/* Last Updated */}
        <div className="text-center mb-6">
          <p className="text-xs text-white/50">آخر تحديث: 10 فبراير 2026</p>
          <p className="text-xs text-white/40 mt-1">بقبولك لهذه الشروط، فإنك توافق على الالتزام بها</p>
        </div>
      </div>
    </div>
  );
}