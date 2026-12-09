import { motion } from 'motion/react';
import { Link } from 'react-router';
import { ArrowLeft, Clock, Calendar, User, TrendingUp } from 'lucide-react';
import { blogPosts } from '../data/blogPosts';
import logoImage from 'figma:asset/587b16f098ad5fb2346ed0f72357912801ca07e8.png';

export function BlogPage() {
  const categories = ['الكل', 'تطوير التطبيقات', 'تصميم الويب', 'البرمجة'];
  const selectedCategory = 'الكل';

  return (
    <div className="min-h-screen bg-[#111827]" dir="rtl">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#1F2937]/95 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-[#EA580C] to-[#FACC15] rounded-2xl flex items-center justify-center p-2">
                <img src={logoImage} alt="BENINE LARBI SERVICES" className="w-full h-full object-contain" />
              </div>
              <div>
                <h1 className="text-white font-bold text-lg">BENINE LARBI SERVICES</h1>
                <p className="text-[#FACC15] text-xs">المدونة التقنية</p>
              </div>
            </Link>
            
            <div className="flex items-center gap-4">
              <Link
                to="/"
                className="text-white/70 hover:text-white transition-colors flex items-center gap-2"
              >
                <span>الرئيسية</span>
                <ArrowLeft className="w-4 h-4" />
              </Link>

              <Link
                to="/app"
                className="bg-gradient-to-r from-[#EA580C] to-[#C2410C] text-white px-6 py-2.5 rounded-xl hover:shadow-xl hover:shadow-[#EA580C]/30 transition-all font-medium"
              >
                دخول التطبيق
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-6 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute w-96 h-96 bg-[#EA580C] rounded-full blur-3xl opacity-20 -top-32 -right-32 animate-pulse"></div>
          <div className="absolute w-96 h-96 bg-[#FACC15] rounded-full blur-3xl opacity-20 top-64 -left-32 animate-pulse"></div>
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 bg-[#FACC15]/20 border border-[#FACC15]/30 rounded-full px-4 py-2 mb-6"
          >
            <TrendingUp className="w-4 h-4 text-[#FACC15]" />
            <span className="text-[#FACC15] text-sm font-medium">مقالات تقنية من Hoska Dev</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-6xl font-black text-white mb-6"
          >
            مدونة <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FACC15] to-[#EA580C]">التقنية</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-white/70 mb-8"
          >
            مقالات متخصصة في البرمجة وتطوير التطبيقات من فريق Hoska Dev
          </motion.p>

          {/* Categories */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap justify-center gap-3"
          >
            {categories.map((category, index) => (
              <button
                key={index}
                className={`px-6 py-2 rounded-full font-medium transition-all ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-[#EA580C] to-[#C2410C] text-white shadow-lg'
                    : 'bg-white/5 text-white/70 hover:bg-white/10'
                }`}
              >
                {category}
              </button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <Link to={`/blog/${post.id}`}>
                  <div className="bg-white/5 backdrop-blur-xl rounded-3xl overflow-hidden border border-white/10 hover:border-white/30 transition-all">
                    {/* Image */}
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#111827] to-transparent opacity-60"></div>
                      
                      {/* Category Badge */}
                      <div className="absolute top-4 right-4 bg-gradient-to-r from-[#EA580C] to-[#C2410C] text-white text-xs px-3 py-1.5 rounded-full font-medium">
                        {post.category}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6">
                      {/* Meta Info */}
                      <div className="flex items-center gap-4 mb-4 text-white/60 text-sm">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          <span>{new Date(post.date).toLocaleDateString('ar-SA')}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          <span>{post.readTime}</span>
                        </div>
                      </div>

                      {/* Title */}
                      <h2 className="text-xl font-bold text-white mb-3 line-clamp-2 group-hover:text-[#FACC15] transition-colors">
                        {post.title}
                      </h2>

                      {/* Excerpt */}
                      <p className="text-white/70 text-sm mb-4 line-clamp-3">
                        {post.excerpt}
                      </p>

                      {/* Author & Tags */}
                      <div className="flex items-center justify-between pt-4 border-t border-white/10">
                        <div className="flex items-center gap-2">
                          <User className="w-4 h-4 text-[#FACC15]" />
                          <span className="text-white/80 text-sm">{post.author}</span>
                        </div>

                        <div className="text-[#FACC15] text-sm font-medium group-hover:gap-2 flex items-center gap-1 transition-all">
                          <span>اقرأ المزيد</span>
                          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Hoska Dev CTA */}
      <section className="py-20 px-6 bg-gradient-to-br from-[#EA580C]/20 to-[#FACC15]/20">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
              تبحث عن شريك تقني؟
            </h2>
            
            <p className="text-xl text-white/70 mb-8 max-w-2xl mx-auto">
              في <span className="text-[#FACC15] font-bold">Hoska Dev</span> نحن متخصصون في تطوير التطبيقات والحلول الرقمية المبتكرة. 
              تواصل معنا لتحويل فكرتك إلى واقع رقمي مذهل!
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://hoskadev.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-[#EA580C] to-[#C2410C] text-white px-8 py-4 rounded-2xl hover:shadow-2xl hover:shadow-[#EA580C]/50 transition-all font-bold flex items-center justify-center gap-2"
              >
                <span>زيارة موقع Hoska Dev</span>
                <ArrowLeft className="w-5 h-5" />
              </a>

              <a
                href="https://www.linkedin.com/company/hoskadev"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 backdrop-blur-xl border border-white/20 text-white px-8 py-4 rounded-2xl hover:bg-white/20 transition-all font-bold flex items-center justify-center gap-2"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
                <span>تابعنا على LinkedIn</span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-12 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-white/60 text-sm mb-4">
            © 2024 BENINE LARBI SERVICES. جميع الحقوق محفوظة. | طورته{' '}
            <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#FACC15] hover:underline">
              Hoska Dev
            </a>
          </p>

          <div className="flex items-center justify-center gap-4">
            <a href="https://www.facebook.com/hoskadev" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white transition-colors">
              Facebook
            </a>
            <span className="text-white/30">•</span>
            <a href="https://www.instagram.com/hoskadev" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white transition-colors">
              Instagram
            </a>
            <span className="text-white/30">•</span>
            <a href="https://www.linkedin.com/company/hoskadev" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white transition-colors">
              LinkedIn
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}