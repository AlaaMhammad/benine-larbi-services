import { motion } from 'motion/react';
import { Link } from 'react-router';
import { 
  Camera, Star, Users, Clock, Shield, CheckCircle, 
  Zap, Droplet, Wind, Construction, PaintBucket,
  ArrowLeft, Download, MessageCircle, TrendingUp,
  Award, Target, Smartphone, Globe
} from 'lucide-react';
import { useState } from 'react';
import logoImage from 'figma:asset/587b16f098ad5fb2346ed0f72357912801ca07e8.png';
import heroImage from 'figma:asset/9d692e8eb80a64ca188cb092a3b8cc893e1b4f1d.png';

export function LandingPage() {
  const [email, setEmail] = useState('');
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('شكراً لاشتراكك! سنبقيك على اطلاع بآخر التحديثات.');
    setEmail('');
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('شكراً لتواصلك معنا! سنرد عليك في أقرب وقت ممكن.');
    setContactForm({ name: '', email: '', phone: '', message: '' });
  };

  const services = [
    {
      icon: Zap,
      name: 'أعطال الكهرباء',
      description: 'توثيق مشاكل الكهرباء بدقة عالية',
      color: 'from-yellow-400 to-orange-500'
    },
    {
      icon: Droplet,
      name: 'أعطال السباكة',
      description: 'تسجيل تسريبات المياه والأعطال',
      color: 'from-blue-400 to-cyan-500'
    },
    {
      icon: Wind,
      name: 'أعطال التكييف',
      description: 'مراقبة أعطال أنظمة التكييف',
      color: 'from-sky-400 to-blue-500'
    },
    {
      icon: Construction,
      name: 'أعطال البناء',
      description: 'توثيق التشققات والأضرار الهيكلية',
      color: 'from-gray-400 to-slate-500'
    },
    {
      icon: PaintBucket,
      name: 'الدهان والنجارة',
      description: 'تسجيل أعطال الدهان والخشب',
      color: 'from-purple-400 to-pink-500'
    }
  ];

  const features = [
    {
      icon: Camera,
      title: 'توثيق بالصور',
      description: 'التقط صوراً واضحة لجميع الأعطال مع تفاصيل دقيقة'
    },
    {
      icon: Clock,
      title: 'سريع وسهل',
      description: 'احجز خدمتك في أقل من 3 دقائق'
    },
    {
      icon: Shield,
      title: 'آمن وموثوق',
      description: 'بياناتك محمية بأعلى معايير الأمان'
    },
    {
      icon: Users,
      title: 'فريق محترف',
      description: 'خ��راء متخصصون في جميع المجلات'
    },
    {
      icon: TrendingUp,
      title: 'تتبع الحالة',
      description: 'راقب حالة طلبك لحظة بلحظة'
    },
    {
      icon: Award,
      title: 'جودة مضمونة',
      description: 'رضا العملاء هو أولويتنا الأولى'
    }
  ];

  const testimonials = [
    {
      name: 'فاطمة الأحمد',
      role: 'عميلة منذ 6 أشهر',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200',
      rating: 5,
      comment: 'تطبيق رائع! سهل الاستخدام ويوفر الوقت. الفريق محترف جداً في التعامل مع الأعطال.'
    },
    {
      name: 'خالد السالم',
      role: 'عميل منذ سنة',
      image: 'https://images.unsplash.com/photo-1595956936239-4cad0fa009e6?w=200',
      rating: 5,
      comment: 'خدمة ممتازة وسريعة. التوثيق بالصور يساعد كثيراً في فهم المشكلة بشكل دقيق.'
    },
    {
      name: 'نورة العتيبي',
      role: 'عميلة منذ 3 أشهر',
      image: 'https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=200',
      rating: 5,
      comment: 'أفضل تطبيق لتوثيق الأعطال! الواجهة سهلة والخدمة احترافية. أنصح به الجميع.'
    }
  ];

  const stats = [
    { value: '10,000+', label: 'عميل راضٍ' },
    { value: '25,000+', label: 'طلب مكتمل' },
    { value: '4.9/5', label: 'تقييم العملاء' },
    { value: '24/7', label: 'دعم مستمر' }
  ];

  return (
    <div className="min-h-screen bg-[#111827]" dir="rtl">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#1F2937]/95 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-[#EA580C] to-[#FACC15] rounded-2xl flex items-center justify-center p-2">
                <img src={logoImage} alt="BENINE LARBI SERVICES" className="w-full h-full object-contain" />
              </div>
              <div>
                <h1 className="text-white font-bold text-lg">BENINE LARBI SERVICES</h1>
                <p className="text-[#FACC15] text-xs">توثيق الأعطال</p>
              </div>
            </div>
            
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-white/70 hover:text-white transition-colors">المميزات</a>
              <a href="#services" className="text-white/70 hover:text-white transition-colors">الخدمات</a>
              <Link to="/blog" className="text-white/70 hover:text-white transition-colors">المدونة</Link>
              <a href="#contact" className="text-white/70 hover:text-white transition-colors">تواصل معنا</a>
            </div>

            <Link
              to="/app"
              className="bg-gradient-to-r from-[#EA580C] to-[#C2410C] text-white px-6 py-2.5 rounded-xl hover:shadow-xl hover:shadow-[#EA580C]/30 transition-all flex items-center gap-2 font-medium"
            >
              <span>دخول التطبيق</span>
              <ArrowLeft className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div className="absolute w-96 h-96 bg-[#EA580C] rounded-full blur-3xl opacity-20 -top-32 -right-32 animate-pulse"></div>
          <div className="absolute w-96 h-96 bg-[#FACC15] rounded-full blur-3xl opacity-20 top-64 -left-32 animate-pulse delay-1000"></div>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 bg-[#FACC15]/20 border border-[#FACC15]/30 rounded-full px-4 py-2 mb-6">
                <Star className="w-4 h-4 text-[#FACC15]" />
                <span className="text-[#FACC15] text-sm font-medium">طورته Hoska Dev</span>
              </div>

              <h1 className="text-5xl md:text-6xl font-black text-white mb-6 leading-tight">
                وثّق أعطالك
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FACC15] to-[#EA580C]">
                  بسهولة وسرعة
                </span>
              </h1>

              <p className="text-xl text-white/70 mb-8 leading-relaxed">
                تطبيق احترافي لتوثيق جميع أنواع الأعطال بالصور والتفاصيل. 
                احجز خدمتك الآن واحصل على حل سريع ومضمون من فريقنا المتخصص.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Link
                  to="/app"
                  className="bg-gradient-to-r from-[#EA580C] to-[#C2410C] text-white px-8 py-4 rounded-2xl hover:shadow-2xl hover:shadow-[#EA580C]/50 transition-all font-bold text-lg flex items-center justify-center gap-2 group"
                >
                  <span>ابدأ الآن مجاناً</span>
                  <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                </Link>

                <a
                  href="#download"
                  className="bg-white/10 backdrop-blur-sm border border-white/20 text-white px-8 py-4 rounded-2xl hover:bg-white/20 transition-all font-bold text-lg flex items-center justify-center gap-2"
                >
                  <Download className="w-5 h-5" />
                  <span>حمّل التطبيق</span>
                </a>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-4 gap-4">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-2xl font-bold text-[#FACC15] mb-1">{stat.value}</div>
                    <div className="text-xs text-white/60">{stat.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-[#EA580C] to-[#FACC15] rounded-3xl blur-3xl opacity-30"></div>
                <img
                  src={heroImage}
                  alt="App Interface"
                  className="relative rounded-3xl shadow-2xl border-4 border-white/10"
                />
              </div>
              
              {/* Floating Cards */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -top-6 -right-6 bg-white/10 backdrop-blur-xl rounded-2xl p-4 border border-white/20 shadow-xl"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-emerald-500 rounded-xl flex items-center justify-center">
                    <CheckCircle className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-white font-bold">98%</div>
                    <div className="text-white/60 text-xs">رضا العملاء</div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
                className="absolute -bottom-6 -left-6 bg-white/10 backdrop-blur-xl rounded-2xl p-4 border border-white/20 shadow-xl"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#EA580C] to-[#FACC15] rounded-xl flex items-center justify-center">
                    <Clock className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-white font-bold">24/7</div>
                    <div className="text-white/60 text-xs">دعم مستمر</div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 bg-blue-500/20 border border-blue-500/30 rounded-full px-4 py-2 mb-4"
            >
              <Target className="w-4 h-4 text-blue-400" />
              <span className="text-blue-400 text-sm font-medium">لماذا نحن؟</span>
            </motion.div>
            
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-black text-white mb-4"
            >
              مميزات تجعلنا الأفضل
            </motion.h2>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-xl text-white/70 max-w-2xl mx-auto"
            >
              نقدم حلولاً مبتكرة وسهلة الاستخدام لتوثيق جميع أنواع الأعطال
            </motion.p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10 hover:border-white/30 transition-all group hover:scale-105"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-[#EA580C] to-[#FACC15] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-white/70 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-6 relative bg-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-black text-white mb-4"
            >
              خدماتنا المتميزة
            </motion.h2>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-xl text-white/70 max-w-2xl mx-auto"
            >
              نغطي جميع أنواع الأعطال بكفاءة واحترافية عالية
            </motion.p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10 hover:border-white/30 transition-all group cursor-pointer"
              >
                <div className={`w-20 h-20 bg-gradient-to-br ${service.color} rounded-3xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-2xl`}>
                  <service.icon className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">{service.name}</h3>
                <p className="text-white/70 leading-relaxed">{service.description}</p>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/app"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-[#EA580C] to-[#C2410C] text-white px-8 py-4 rounded-2xl hover:shadow-2xl hover:shadow-[#EA580C]/50 transition-all font-bold text-lg group"
            >
              <span>احجز خدمتك الآن</span>
              <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-black text-white mb-4"
            >
              آراء عملائنا
            </motion.h2>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-xl text-white/70 max-w-2xl mx-auto"
            >
              اكتشف تجارب عملائنا الراضين معنا
            </motion.p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10"
              >
                <div className="flex items-center gap-4 mb-6">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full object-cover border-2 border-[#FACC15]"
                  />
                  <div>
                    <h4 className="text-white font-bold">{testimonial.name}</h4>
                    <p className="text-white/60 text-sm">{testimonial.role}</p>
                  </div>
                </div>

                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-[#FACC15] text-[#FACC15]" />
                  ))}
                </div>

                <p className="text-white/80 leading-relaxed">{testimonial.comment}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Download Section */}
      <section id="download" className="py-20 px-6 bg-gradient-to-br from-[#EA580C]/20 to-[#FACC15]/20">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <Smartphone className="w-20 h-20 text-[#FACC15] mx-auto mb-6" />
            
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
              حمّل التطبيق الآن
            </h2>
            
            <p className="text-xl text-white/70 mb-8 max-w-2xl mx-auto">
              متوفر على جميع المنصات. احصل على تجربة أفضل مع تطبيقنا على هاتفك
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button className="bg-white/10 backdrop-blur-xl border border-white/20 text-white px-8 py-4 rounded-2xl hover:bg-white/20 transition-all flex items-center gap-3">
                <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
                </svg>
                <div className="text-right">
                  <div className="text-xs text-white/60">متوفر على</div>
                  <div className="font-bold">App Store</div>
                </div>
              </button>

              <button className="bg-white/10 backdrop-blur-xl border border-white/20 text-white px-8 py-4 rounded-2xl hover:bg-white/20 transition-all flex items-center gap-3">
                <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.5,12.92 20.16,13.19L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z"/>
                </svg>
                <div className="text-right">
                  <div className="text-xs text-white/60">متوفر على</div>
                  <div className="font-bold">Google Play</div>
                </div>
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section id="contact" className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-black text-white mb-4"
            >
              تواصل معنا
            </motion.h2>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-xl text-white/70"
            >
              لديك استفسار؟ نحن هنا للمساعدة
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 md:p-12 border border-white/10"
          >
            <form onSubmit={handleContactSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-white/80 mb-2 font-medium">الاسم الكامل</label>
                  <input
                    type="text"
                    value={contactForm.name}
                    onChange={(e) => setContactForm({...contactForm, name: e.target.value})}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#FACC15] transition-all"
                    placeholder="أدخل اسمك"
                    required
                  />
                </div>

                <div>
                  <label className="block text-white/80 mb-2 font-medium">البريد الإلكتروني</label>
                  <input
                    type="email"
                    value={contactForm.email}
                    onChange={(e) => setContactForm({...contactForm, email: e.target.value})}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#FACC15] transition-all"
                    placeholder="example@email.com"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-white/80 mb-2 font-medium">رقم الهاتف</label>
                <input
                  type="tel"
                  value={contactForm.phone}
                  onChange={(e) => setContactForm({...contactForm, phone: e.target.value})}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#FACC15] transition-all"
                  placeholder="+966 5X XXX XXXX"
                  required
                />
              </div>

              <div>
                <label className="block text-white/80 mb-2 font-medium">الرسالة</label>
                <textarea
                  value={contactForm.message}
                  onChange={(e) => setContactForm({...contactForm, message: e.target.value})}
                  rows={5}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#FACC15] transition-all resize-none"
                  placeholder="كيف يمكننا مساعدتك؟"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-[#EA580C] to-[#C2410C] text-white py-4 rounded-xl hover:shadow-2xl hover:shadow-[#EA580C]/50 transition-all font-bold text-lg flex items-center justify-center gap-2 group"
              >
                <MessageCircle className="w-5 h-5" />
                <span>إرسال الرسالة</span>
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Blog CTA */}
      <section className="py-20 px-6 bg-white/5">
        <div className="max-w-4xl mx-auto text-center">
          <Globe className="w-16 h-16 text-[#FACC15] mx-auto mb-6" />
          
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
            تابع مدونتنا التقنية
          </h2>
          
          <p className="text-lg text-white/70 mb-8">
            مقالات متخصصة في البرمجة وتطوير التطبيقات من فريق Hoska Dev
          </p>

          <Link
            to="/blog"
            className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-xl border border-white/20 text-white px-8 py-4 rounded-2xl hover:bg-white/20 transition-all font-bold"
          >
            <span>زيارة المدونة</span>
            <ArrowLeft className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20 px-6">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
            اشترك في نشرتنا البريدية
          </h2>
          
          <p className="text-lg text-white/70 mb-8">
            احصل على آخر التحديثات والعروض الخاصة
          </p>

          <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-4">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="أدخل بريدك الإلكتروني"
              className="flex-1 px-6 py-4 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#FACC15] transition-all"
              required
            />
            <button
              type="submit"
              className="bg-gradient-to-r from-[#EA580C] to-[#C2410C] text-white px-8 py-4 rounded-xl hover:shadow-xl hover:shadow-[#EA580C]/30 transition-all font-bold whitespace-nowrap"
            >
              اشترك الآن
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-[#EA580C] to-[#FACC15] rounded-2xl flex items-center justify-center p-2">
                  <img src={logoImage} alt="Logo" className="w-full h-full object-contain" />
                </div>
                <div>
                  <h3 className="text-white font-bold">BENINE LARBI</h3>
                  <p className="text-[#FACC15] text-xs">SERVICES</p>
                </div>
              </div>
              <p className="text-white/60 text-sm">
                تطبيق احترافي لتوثيق الأعطال بالصور
              </p>
            </div>

            <div>
              <h4 className="text-white font-bold mb-4">روابط سريعة</h4>
              <ul className="space-y-2">
                <li><a href="#features" className="text-white/60 hover:text-white transition-colors text-sm">المميزات</a></li>
                <li><a href="#services" className="text-white/60 hover:text-white transition-colors text-sm">الخدمات</a></li>
                <li><Link to="/blog" className="text-white/60 hover:text-white transition-colors text-sm">المدونة</Link></li>
                <li><a href="#contact" className="text-white/60 hover:text-white transition-colors text-sm">تواصل معنا</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-4">الدعم</h4>
              <ul className="space-y-2">
                <li><Link to="/app" className="text-white/60 hover:text-white transition-colors text-sm">مركز المساعدة</Link></li>
                <li><Link to="/app" className="text-white/60 hover:text-white transition-colors text-sm">سياسة الخصوصية</Link></li>
                <li><Link to="/app" className="text-white/60 hover:text-white transition-colors text-sm">الشروط والأحكام</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-4">طورته Hoska Dev</h4>
              <p className="text-white/60 text-sm mb-4">
                شركة متخصصة في تطوير التطبيقات والحلول الرقمية المبتكرة
              </p>
              <a
                href="https://hoskadev.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#FACC15] hover:text-[#EA580C] transition-colors text-sm font-medium"
              >
                <span>زيارة الموقع</span>
                <ArrowLeft className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/60 text-sm">
              © 2024 BENINE LARBI SERVICES. جميع الحقوق محفوظة. | طورته{' '}
              <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#FACC15] hover:underline">
                Hoska Dev
              </a>
            </p>

            <div className="flex items-center gap-4">
              <a href="https://www.facebook.com/hoskadev" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white/5 hover:bg-white/10 rounded-full flex items-center justify-center transition-all">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a href="https://www.instagram.com/hoskadev" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white/5 hover:bg-white/10 rounded-full flex items-center justify-center transition-all">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678c-3.405 0-6.162 2.76-6.162 6.162 0 3.405 2.76 6.162 6.162 6.162 3.405 0 6.162-2.76 6.162-6.162 0-3.405-2.76-6.162-6.162-6.162zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405c0 .795-.646 1.44-1.44 1.44-.795 0-1.44-.646-1.44-1.44 0-.794.646-1.439 1.44-1.439.793-.001 1.44.645 1.44 1.439z"/>
                </svg>
              </a>
              <a href="https://www.linkedin.com/company/hoskadev" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white/5 hover:bg-white/10 rounded-full flex items-center justify-center transition-all">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}