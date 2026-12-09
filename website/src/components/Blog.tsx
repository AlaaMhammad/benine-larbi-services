import { ChevronRight, Calendar, User, Clock, ArrowLeft, BookOpen, TrendingUp } from 'lucide-react';
import logoImage from 'figma:asset/587b16f098ad5fb2346ed0f72357912801ca07e8.png';

interface BlogProps {
  onBack: () => void;
  onArticle: (articleId: number) => void;
}

export function Blog({ onBack, onArticle }: BlogProps) {
  const articles = [
    {
      id: 1,
      title: 'تطوير تطبيقات الويب الحديثة: كيف تبني Hoska Dev حلولاً متطورة',
      excerpt: 'استكشف عالم تطوير تطبيقات الويب الحديثة وكيف تستخدم Hoska Dev أحدث التقنيات مثل React وTypeScript لبناء تطبيقات قوية وسريعة...',
      image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800',
      date: '15 فبراير 2026',
      author: 'فريق Hoska Dev',
      readTime: '8 دقائق',
      category: 'تطوير الويب'
    },
    {
      id: 2,
      title: 'أهمية تجربة المستخدم وواجهات المستخدم في نجاح التطبيقات',
      excerpt: 'لماذا تُعد تجربة المستخدم وواجهات المستخدم عاملاً حاسماً في نجاح أي تطبيق؟ تعرف على منهجية Hoska Dev في تصميم تجارب استثنائية...',
      image: 'https://images.unsplash.com/photo-1559028012-481c04fa702d?w=800',
      date: '10 فبراير 2026',
      author: 'فريق Hoska Dev',
      readTime: '7 دقائق',
      category: 'تصميم UI/UX'
    },
    {
      id: 3,
      title: 'التقنيات الحديثة في البرمجة: رحلة Hoska Dev مع أحدث الأدوات',
      excerpt: 'نظرة شاملة على التقنيات والأدوات الحديثة التي تستخدمها Hoska Dev في تطوير المشاريع، من Tailwind CSS إلى أدوات الذكاء الاصطناعي...',
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800',
      date: '5 فبراير 2026',
      author: 'فريق Hoska Dev',
      readTime: '10 دقائق',
      category: 'تقنيات البرمجة'
    }
  ];

  const categories = [
    'جميع المقالات',
    'تطوير الويب',
    'تصميم UI/UX',
    'تقنيات البرمجة',
    'أخبار التقنية'
  ];

  return (
    <div className="min-h-screen bg-[#111827]" dir="rtl">
      {/* Navigation Bar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#111827]/95 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-[#EA580C] to-[#FACC15] rounded-2xl flex items-center justify-center p-2 shadow-xl">
                <img src={logoImage} alt="BENINE LARBI SERVICES" className="w-full h-full object-contain" />
              </div>
              <div>
                <h1 className="text-white font-bold text-lg">BENINE LARBI SERVICES</h1>
                <p className="text-[#FACC15] text-xs">SERVICES</p>
              </div>
            </div>

            {/* Back Button */}
            <button
              onClick={onBack}
              className="bg-white/5 backdrop-blur-xl border border-white/20 text-white px-6 py-2.5 rounded-xl hover:bg-white/10 transition-all font-medium flex items-center gap-2"
            >
              <ChevronRight className="w-4 h-4" />
              <span>العودة للرئيسية</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0">
          <div className="absolute w-96 h-96 bg-[#EA580C] rounded-full blur-3xl opacity-20 top-0 right-0 animate-pulse"></div>
          <div className="absolute w-96 h-96 bg-[#FACC15] rounded-full blur-3xl opacity-20 bottom-0 left-0 animate-pulse"></div>
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-[#FACC15]/10 border border-[#FACC15]/30 rounded-full px-4 py-2 mb-6">
            <BookOpen className="w-4 h-4 text-[#FACC15]" />
            <span className="text-[#FACC15] text-sm font-medium">مدونة BENINE LARBI SERVICES</span>
          </div>

          <h1 className="text-5xl md:text-6xl text-white font-bold mb-6 leading-tight">
            مقالات في
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FACC15] to-[#EA580C]">
              البرمجة والتقنية
            </span>
          </h1>

          <p className="text-white/70 text-xl leading-relaxed max-w-2xl mx-auto">
            اكتشف أحدث المقالات والإرشادات في عالم تطوير البرمجيات والتقنيات الحديثة مع شركة Hoska Dev
          </p>
        </div>
      </section>

      {/* Categories */}
      <section className="px-6 pb-12">
        <div className="max-w-7xl mx-auto">
          <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-hide">
            {categories.map((category, index) => (
              <button
                key={index}
                className={`px-6 py-3 rounded-2xl whitespace-nowrap transition-all font-medium ${
                  index === 0
                    ? 'bg-gradient-to-r from-[#EA580C] to-[#C2410C] text-white shadow-lg'
                    : 'bg-white/5 backdrop-blur-xl border border-white/10 text-white/70 hover:bg-white/10 hover:text-white'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Article */}
      <section className="px-6 pb-12">
        <div className="max-w-7xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/30 rounded-full px-4 py-2 mb-6">
            <TrendingUp className="w-4 h-4 text-orange-400" />
            <span className="text-orange-400 text-sm font-medium">المقال المميز</span>
          </div>

          <div 
            onClick={() => onArticle(1)}
            className="group bg-white/5 backdrop-blur-xl rounded-3xl overflow-hidden border border-white/10 hover:border-[#FACC15]/50 transition-all hover:scale-[1.02] cursor-pointer"
          >
            <div className="grid md:grid-cols-2 gap-0">
              <div className="h-80 md:h-auto overflow-hidden">
                <img 
                  src={articles[0].image} 
                  alt={articles[0].title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-8 md:p-12 flex flex-col justify-center">
                <div className="inline-flex items-center gap-2 bg-[#FACC15]/10 border border-[#FACC15]/30 rounded-full px-3 py-1 mb-4 w-fit">
                  <span className="text-[#FACC15] text-sm font-medium">{articles[0].category}</span>
                </div>
                <h2 className="text-3xl md:text-4xl text-white font-bold mb-4 group-hover:text-[#FACC15] transition-colors">
                  {articles[0].title}
                </h2>
                <p className="text-white/70 text-lg mb-6 leading-relaxed">
                  {articles[0].excerpt}
                </p>
                <div className="flex items-center gap-6 text-white/60 text-sm mb-6">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>{articles[0].date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    <span>{articles[0].readTime}</span>
                  </div>
                </div>
                <button className="flex items-center gap-2 text-[#FACC15] font-bold group-hover:gap-3 transition-all">
                  <span>اقرأ المزيد</span>
                  <ArrowLeft className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* All Articles */}
      <section className="px-6 pb-20">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl text-white font-bold mb-8">جميع المقالات</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((article) => (
              <div 
                key={article.id}
                onClick={() => onArticle(article.id)}
                className="group bg-white/5 backdrop-blur-xl rounded-3xl overflow-hidden border border-white/10 hover:border-[#FACC15]/50 transition-all hover:scale-105 cursor-pointer"
              >
                <div className="h-56 overflow-hidden relative">
                  <img 
                    src={article.image} 
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4">
                    <div className="bg-[#FACC15]/90 backdrop-blur-sm rounded-xl px-3 py-1.5">
                      <span className="text-[#111827] text-xs font-bold">{article.category}</span>
                    </div>
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-white text-xl font-bold mb-3 group-hover:text-[#FACC15] transition-colors line-clamp-2">
                    {article.title}
                  </h3>
                  
                  <p className="text-white/70 mb-4 line-clamp-3">
                    {article.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between text-white/60 text-sm mb-4 pb-4 border-b border-white/10">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span>{article.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      <span>{article.readTime}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4 text-white/60" />
                      <span className="text-white/60 text-sm">{article.author}</span>
                    </div>
                    <button className="flex items-center gap-1 text-[#FACC15] font-medium group-hover:gap-2 transition-all">
                      <span className="text-sm">اقرأ</span>
                      <ArrowLeft className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="px-6 pb-20">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-[#EA580C] to-[#C2410C] rounded-3xl p-12 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#FACC15] rounded-full blur-3xl opacity-20"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-white rounded-full blur-3xl opacity-10"></div>
            
            <div className="relative z-10 text-center">
              <h2 className="text-3xl md:text-4xl text-white font-bold mb-4">
                اشترك في نشرتنا الإخبارية
              </h2>
              <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
                احصل على آخر المقالات والتحديثات في صندوق بريدك مباشرةً
              </p>
              
              <div className="flex flex-col md:flex-row gap-4 max-w-xl mx-auto">
                <input
                  type="email"
                  placeholder="بريدك الإلكتروني"
                  className="flex-1 px-6 py-4 bg-white/20 backdrop-blur-xl border-2 border-white/30 rounded-2xl focus:outline-none focus:border-white text-white placeholder-white/60"
                />
                <button className="bg-white text-[#EA580C] px-8 py-4 rounded-2xl font-bold hover:bg-[#FACC15] hover:text-white transition-all whitespace-nowrap">
                  اشترك الآن
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hoska Dev Banner */}
      <section className="px-6 pb-20">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 md:p-12 border border-white/10">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="flex-1">
                <h3 className="text-2xl md:text-3xl text-white font-bold mb-4">
                  مطور هذا التطبيق
                </h3>
                <p className="text-white/70 text-lg leading-relaxed mb-6">
                  تم تطوير هذا التطبيق بواسطة <span className="text-[#FACC15] font-bold">Hoska Dev</span>، شركة رائدة في تطوير حلول البرمجيات المبتكرة. نحن متخصصون في بناء تطبيقات ويب وموبايل عالية الجودة باستخدام أحدث التقنيات.
                </p>
                <div className="flex flex-wrap gap-4">
                  <a 
                    href="https://hoskadev.com/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="bg-gradient-to-r from-[#EA580C] to-[#C2410C] text-white px-8 py-4 rounded-2xl font-bold hover:shadow-2xl hover:shadow-[#EA580C]/50 transition-all flex items-center gap-2 group"
                  >
                    <span>زيارة موقع Hoska Dev</span>
                    <ArrowLeft className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </a>
                  <a 
                    href="https://hoskadev.com/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="bg-white/5 backdrop-blur-xl border border-white/20 text-white px-8 py-4 rounded-2xl font-bold hover:bg-white/10 transition-all"
                  >
                    تواصل معنا
                  </a>
                </div>
              </div>
              <div className="w-full md:w-auto">
                <div className="bg-gradient-to-br from-[#FACC15] to-[#EA580C] rounded-3xl p-8 shadow-2xl">
                  <div className="text-center">
                    <div className="w-24 h-24 bg-white rounded-3xl flex items-center justify-center mx-auto mb-4 shadow-xl">
                      <span className="text-4xl font-black text-[#EA580C]">HD</span>
                    </div>
                    <h4 className="text-white font-bold text-xl mb-2">Hoska Dev</h4>
                    <p className="text-white/80 text-sm">نبني المستقبل الرقمي</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}