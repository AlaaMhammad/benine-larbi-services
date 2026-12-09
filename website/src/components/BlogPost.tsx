import { motion } from 'motion/react';
import { Link, useParams } from 'react-router';
import { ArrowLeft, Clock, Calendar, User, Tag, Share2, Facebook, Twitter, Linkedin } from 'lucide-react';
import { getBlogPostById, getRelatedPosts } from '../data/blogPosts';
import logoImage from 'figma:asset/587b16f098ad5fb2346ed0f72357912801ca07e8.png';

export function BlogPost() {
  const { postId } = useParams();
  const post = getBlogPostById(postId || '');
  const relatedPosts = getRelatedPosts(postId || '', 2);

  if (!post) {
    return (
      <div className="min-h-screen bg-[#111827] flex items-center justify-center" dir="rtl">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white mb-4">المقال غير موجود</h1>
          <Link
            to="/blog"
            className="text-[#FACC15] hover:text-[#EA580C] transition-colors flex items-center gap-2 justify-center"
          >
            <span>العودة إلى المدونة</span>
            <ArrowLeft className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );
  }

  const handleShare = (platform: string) => {
    const url = window.location.href;
    const text = post.title;

    const shareUrls: Record<string, string> = {
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
      twitter: `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`
    };

    if (shareUrls[platform]) {
      window.open(shareUrls[platform], '_blank', 'width=600,height=400');
    }
  };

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
                to="/blog"
                className="text-white/70 hover:text-white transition-colors flex items-center gap-2"
              >
                <span>المدونة</span>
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
      <section className="pt-32 pb-12 px-6 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute w-96 h-96 bg-[#EA580C] rounded-full blur-3xl opacity-20 -top-32 -right-32"></div>
          <div className="absolute w-96 h-96 bg-[#FACC15] rounded-full blur-3xl opacity-20 top-64 -left-32"></div>
        </div>

        <div className="max-w-4xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-white/70 hover:text-white transition-colors mb-6"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>العودة إلى المدونة</span>
            </Link>

            {/* Category Badge */}
            <div className="inline-block bg-gradient-to-r from-[#EA580C] to-[#C2410C] text-white text-sm px-4 py-2 rounded-full font-medium mb-6">
              {post.category}
            </div>

            <h1 className="text-4xl md:text-5xl font-black text-white mb-6 leading-tight">
              {post.title}
            </h1>

            {/* Meta Info */}
            <div className="flex flex-wrap items-center gap-6 mb-8 text-white/70">
              <div className="flex items-center gap-2">
                <User className="w-5 h-5 text-[#FACC15]" />
                <div>
                  <div className="text-white font-medium">{post.author}</div>
                  <div className="text-sm">{post.authorRole}</div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-[#FACC15]" />
                <span>{new Date(post.date).toLocaleDateString('ar-SA', { 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}</span>
              </div>

              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-[#FACC15]" />
                <span>{post.readTime}</span>
              </div>
            </div>

            {/* Share Buttons */}
            <div className="flex items-center gap-3 mb-8">
              <span className="text-white/70 text-sm flex items-center gap-2">
                <Share2 className="w-4 h-4" />
                مشاركة:
              </span>
              <button
                onClick={() => handleShare('facebook')}
                className="w-10 h-10 bg-white/5 hover:bg-white/10 rounded-full flex items-center justify-center transition-all"
                aria-label="Share on Facebook"
              >
                <Facebook className="w-5 h-5 text-white" />
              </button>
              <button
                onClick={() => handleShare('twitter')}
                className="w-10 h-10 bg-white/5 hover:bg-white/10 rounded-full flex items-center justify-center transition-all"
                aria-label="Share on Twitter"
              >
                <Twitter className="w-5 h-5 text-white" />
              </button>
              <button
                onClick={() => handleShare('linkedin')}
                className="w-10 h-10 bg-white/5 hover:bg-white/10 rounded-full flex items-center justify-center transition-all"
                aria-label="Share on LinkedIn"
              >
                <Linkedin className="w-5 h-5 text-white" />
              </button>
            </div>
          </motion.div>

          {/* Featured Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="relative rounded-3xl overflow-hidden mb-12 border border-white/10"
          >
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-auto"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#111827]/50 to-transparent"></div>
          </motion.div>
        </div>
      </section>

      {/* Article Content */}
      <section className="py-12 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 md:p-12 border border-white/10">
              <div className="text-white/80 leading-relaxed space-y-4">
                {post.content.split('\n\n').map((paragraph, index) => {
                  // Skip code blocks for simplicity
                  if (paragraph.startsWith('```') || paragraph.includes('```')) {
                    return null;
                  }
                  
                  // Headers
                  if (paragraph.startsWith('# ')) {
                    return <h1 key={index} className="text-4xl font-black text-white mb-6 mt-8">{paragraph.slice(2)}</h1>;
                  }
                  if (paragraph.startsWith('## ')) {
                    return <h2 key={index} className="text-3xl font-bold text-white mb-4 mt-8">{paragraph.slice(3)}</h2>;
                  }
                  if (paragraph.startsWith('### ')) {
                    return <h3 key={index} className="text-2xl font-bold text-white mb-3 mt-6">{paragraph.slice(4)}</h3>;
                  }
                  
                  // Regular paragraphs
                  return (
                    <p key={index} className="text-white/80 leading-relaxed">
                      {paragraph.split('\n').map((line, i) => (
                        <span key={i}>
                          {line}
                          {i < paragraph.split('\n').length - 1 && <br />}
                        </span>
                      ))}
                    </p>
                  );
                })}
              </div>
            </div>
          </motion.article>

          {/* Tags */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <Tag className="w-5 h-5 text-[#FACC15]" />
            {post.tags.map((tag, index) => (
              <span
                key={index}
                className="bg-white/5 text-white/80 px-4 py-2 rounded-full text-sm border border-white/10"
              >
                {tag}
              </span>
            ))}
          </motion.div>

          {/* Hoska Dev CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-12 bg-gradient-to-br from-[#EA580C]/20 to-[#FACC15]/20 backdrop-blur-xl rounded-3xl p-8 md:p-12 border border-white/20"
          >
            <div className="text-center">
              <h3 className="text-3xl font-black text-white mb-4">
                تم تطوير هذا المقال بواسطة Hoska Dev
              </h3>
              <p className="text-white/70 mb-6 max-w-2xl mx-auto">
                نحن في Hoska Dev متخصصون في تطوير التطبيقات والحلول الرقمية المبتكرة. 
                تواصل معنا لتحويل فكرتك إلى مشروع ناجح!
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
                  <span>تواصل معنا</span>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <section className="py-20 px-6 bg-white/5">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-black text-white mb-12 text-center">
              مقالات ذات صلة
            </h2>

            <div className="grid md:grid-cols-2 gap-8">
              {relatedPosts.map((relatedPost, index) => (
                <motion.article
                  key={relatedPost.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link to={`/blog/${relatedPost.id}`}>
                    <div className="bg-white/5 backdrop-blur-xl rounded-3xl overflow-hidden border border-white/10 hover:border-white/30 transition-all group">
                      <div className="relative h-48 overflow-hidden">
                        <img
                          src={relatedPost.image}
                          alt={relatedPost.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#111827] to-transparent opacity-60"></div>
                      </div>

                      <div className="p-6">
                        <div className="inline-block bg-gradient-to-r from-[#EA580C] to-[#C2410C] text-white text-xs px-3 py-1.5 rounded-full font-medium mb-3">
                          {relatedPost.category}
                        </div>

                        <h3 className="text-xl font-bold text-white mb-3 line-clamp-2 group-hover:text-[#FACC15] transition-colors">
                          {relatedPost.title}
                        </h3>

                        <p className="text-white/70 text-sm mb-4 line-clamp-2">
                          {relatedPost.excerpt}
                        </p>

                        <div className="flex items-center justify-between">
                          <div className="text-white/60 text-xs">
                            {relatedPost.readTime}
                          </div>

                          <div className="text-[#FACC15] text-sm font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                            <span>اقرأ المزيد</span>
                            <ArrowLeft className="w-4 h-4" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.article>
              ))}
            </div>

            <div className="text-center mt-12">
              <Link
                to="/blog"
                className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-xl border border-white/20 text-white px-8 py-4 rounded-2xl hover:bg-white/20 transition-all font-bold"
              >
                <span>عرض جميع المقالات</span>
                <ArrowLeft className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </section>
      )}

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