import { ChevronRight, Phone, MessageSquare, Mail, Globe, Clock, HelpCircle, Camera } from 'lucide-react';
import { useState } from 'react';
import logoImage from 'figma:asset/587b16f098ad5fb2346ed0f72357912801ca07e8.png';

interface HelpProps {
  onBack: () => void;
}

export function Help({ onBack }: HelpProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqs = [
    {
      question: 'كيف يمكنني توثيق عطل؟',
      answer: 'يمكنك توثيق العطل بسهولة عن طريق اختيار نوع العطل من الصفحة الرئيسية، ثم تعبئة معلومات البلاغ مع وصف تفصيلي للمشكلة واختيار موعد التوثيق. سيتم تأكيد البلاغ فوراً.'
    },
    {
      question: 'ما هي مدة عملية التوثيق؟',
      answer: 'عادة ما يستغرق توثيق العطل من 30 دقيقة إلى ساعة واحدة حسب حجم العطل وعدد المواقع المراد تصويرها. سنوفر لك تقرير مفصل بالصور.'
    },
    {
      question: 'ما هي طرق الدفع المتاحة؟',
      answer: 'حالياً نقبل الدفع نقداً فقط بعد الانتهاء من خدمة التوثيق. جميع الأسعار المعروضة شاملة ضيبة القيمة المضافة 15%.'
    },
    {
      question: 'هل يمكنني إلغاء أو تعديل موعد البلاغ؟',
      answer: 'نعم، يمكنك إلغاء أو تعديل موعد التوثيق قبل 12 ساعة من الموعد المحدد دون أي رسوم إضافية. للتعديل يرجى التواصل معنا عبر الهاتف أو البريد الإلكتروني.'
    },
    {
      question: 'ماذا أحصل بعد التوثيق؟',
      answer: 'ستحصل على تقرير تفصيلي مع الصور عالية الجودة، وصف دقيق للعطل، وتوصيات للإصلاح. يمكن استخدام هذا التقرير مع المقاولين أو شركات التأمين.'
    },
    {
      question: 'هل الخدمة متاحة على مدار الساعة؟',
      answer: 'نعم، نقدم خدمة التوثيق 24/7 أيام الأسبوع. يمكنك حجز موعد في أي وقت يناسبك، حتى في الأعطال العاجلة.'
    }
  ];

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
                <HelpCircle className="w-8 h-8 text-[#374151]" />
              </div>
              <div>
                <h1 className="text-3xl font-bold mb-1">المساعدة والدعم</h1>
                <p className="text-[#FACC15] text-sm font-medium">💬 نحن هنا للمساعدة</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Methods */}
      <div className="max-w-md mx-auto px-4 -mt-4 relative z-10">
        <div className="bg-white/5 backdrop-blur-2xl rounded-3xl p-6 border border-white/10 shadow-2xl mb-6">
          <h2 className="text-xl text-white mb-5 flex items-center gap-2 font-bold">
            <MessageSquare className="w-6 h-6 text-[#FACC15]" />
            تواصل معنا
          </h2>

          <div className="space-y-3">
            <a
              href="tel:+966500000000"
              className="flex items-center gap-4 p-4 bg-gradient-to-r from-[#FACC15] to-[#FDE047] rounded-2xl hover:shadow-2xl hover:shadow-[#FACC15]/20 transition-all group"
            >
              <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                <Phone className="w-7 h-7 text-[#EA580C]" />
              </div>
              <div>
                <p className="text-sm text-gray-600 font-medium">اتصل بنا</p>
                <p className="text-[#374151] font-bold text-lg">+966 50 000 0000</p>
              </div>
            </a>

            <a
              href="mailto:info@beninelarbiservices.shop"
              className="flex items-center gap-4 p-4 bg-gradient-to-r from-[#FACC15] to-[#FDE047] rounded-2xl hover:shadow-2xl hover:shadow-[#FACC15]/20 transition-all group"
            >
              <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                <Mail className="w-7 h-7 text-[#3B82F6]" />
              </div>
              <div>
                <p className="text-sm text-gray-600 font-medium">البريد الإلكتروني</p>
                <p className="text-[#374151] font-bold">info@beninelarbiservices.shop</p>
              </div>
            </a>

            <a
              href="https://beninelarbiservices.shop"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-4 bg-gradient-to-r from-[#FACC15] to-[#FDE047] rounded-2xl hover:shadow-2xl hover:shadow-[#FACC15]/20 transition-all group"
            >
              <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                <Globe className="w-7 h-7 text-[#6B7280]" />
              </div>
              <div>
                <p className="text-sm text-gray-600 font-medium">الموقع الإلكتروني</p>
                <p className="text-[#374151] font-bold">beninelarbiservices.shop</p>
              </div>
            </a>

            <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-[#FACC15] to-[#FDE047] rounded-2xl">
              <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center shadow-lg">
                <Clock className="w-7 h-7 text-[#374151]" />
              </div>
              <div>
                <p className="text-sm text-gray-600 font-medium">ساعات العمل</p>
                <p className="text-[#374151] font-bold text-lg">متاح 24/7</p>
              </div>
            </div>
          </div>
        </div>

        {/* FAQs */}
        <div className="bg-white/5 backdrop-blur-2xl rounded-3xl p-6 border border-white/10 shadow-2xl mb-6">
          <h2 className="text-xl text-white mb-5 flex items-center gap-2 font-bold">
            <HelpCircle className="w-6 h-6 text-[#FACC15]" />
            الأسئلة الشائعة
          </h2>

          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <div key={index} className="border-2 border-white/10 rounded-2xl overflow-hidden bg-white/5">
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full flex items-center justify-between p-4 hover:bg-[#FACC15]/10 transition-all group"
                >
                  <span className="text-right text-white font-medium pr-2">{faq.question}</span>
                  <ChevronRight 
                    className={`w-5 h-5 text-[#FACC15] transform transition-transform flex-shrink-0 ${
                      openFaq === index ? 'rotate-90' : ''
                    } group-hover:scale-110`}
                  />
                </button>
                {openFaq === index && (
                  <div className="p-4 pt-0 text-white/70 text-sm leading-relaxed border-t border-white/10 bg-white/5">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Service Info */}
        <div className="bg-gradient-to-br from-[#FACC15] to-[#FDE047] rounded-3xl p-6 border-2 border-[#EA580C] shadow-2xl">
          <div className="flex items-start gap-4">
            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center flex-shrink-0 p-3 shadow-lg">
              <img src={logoImage} alt="BENINE LARBI SERVICES" className="w-full h-full object-contain" />
            </div>
            <div>
              <h3 className="text-[#374151] font-bold mb-2 text-lg">BENINE LARBI SERVICES</h3>
              <p className="text-sm text-gray-700 leading-relaxed mb-3">
                نحن متخصصون في خدمات توثيق الأعطال بالصور بأحدث المعدات والتقنيات. فريقنا من المحترفين جاهز لخدمتك.
              </p>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-center gap-2">
                  <Camera className="w-4 h-4 text-[#EA580C]" />
                  <span className="font-medium">توثيق احترافي عالي الجودة</span>
                </li>
                <li className="flex items-center gap-2">
                  <Camera className="w-4 h-4 text-[#EA580C]" />
                  <span className="font-medium">تقارير مفصلة مع الصور</span>
                </li>
                <li className="flex items-center gap-2">
                  <Camera className="w-4 h-4 text-[#EA580C]" />
                  <span className="font-medium">خدمة سريعة ومتاحة 24/7</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}