// src/components/media/News.jsx
import React, { useEffect, useRef, useState } from 'react';
import { Newspaper, Calendar, User, ChevronLeft, ChevronRight, X } from 'lucide-react';
import GlassCard from '../common/GlassCard';

export default function News() {
  const sectionRef = useRef(null);
  const [selectedNews, setSelectedNews] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const newsList = [
    {
      id: 1,
      title: 'جمعية أثاثي توقع اتفاقية تعاون مع وزارة البلدية والإسكان',
      summary: 'تهدف الاتفاقية إلى تعزيز التعاون في مجال إعادة تدوير الأثاث والحد من الهدر',
      content: 'وقعت جمعية أثاثي الأهلية اتفاقية تعاون استراتيجية مع وزارة البلدية والإسكان بهدف تعزيز الجهود المشتركة في مجال إعادة تدوير الأثاث والحد من الهدر. تأتي هذه الاتفاقية ضمن رؤية المملكة 2030 لتحقيق الاستدامة البيئية ودعم الأسر المحتاجة.',
      date: '2024-03-15',
      author: 'فريق العلاقات العامة',
      image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800',
      category: 'اتفاقيات'
    },
    {
      id: 2,
      title: 'إطلاق حملة "كسوة الشتاء" لدعم الأسر المحتاجة',
      summary: 'تهدف الحملة إلى توفير الملابس الشتوية والبطانيات للأسر الأشد حاجة',
      content: 'أطلقت جمعية أثاثي حملة "كسوة الشتاء" السنوية التي تهدف إلى توفير الملابس الشتوية والبطانيات للأسر المحتاجة في مختلف مناطق المملكة. وتستمر الحملة لمدة شهر كامل تحت إشراف متطوعي الجمعية.',
      date: '2024-01-10',
      author: 'فريق التطوع',
      image: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=800',
      category: 'حملات'
    },
    {
      id: 3,
      title: 'جمعية أثاثي تحقق جائزة التميز المؤسسي',
      summary: 'حصلت الجمعية على جائزة التميز في دورتها الثالثة تقديراً لجهودها',
      content: 'حصدت جمعية أثاثي جائزة التميز المؤسسي في دورتها الثالثة، وذلك تقديراً لجهودها المتميزة في خدمة المجتمع وتحقيق الاستدامة البيئية. وقد تسلم الجائزة رئيس مجلس الإدارة في حفل أقيم بالرياض.',
      date: '2023-11-20',
      author: 'فريق الإعلام',
      image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800',
      category: 'جوائز'
    },
    {
      id: 4,
      title: 'تدريب 50 متطوعاً على إعادة تدوير الأثاث',
      summary: 'اختتمت الجمعية برنامجاً تدريبياً متخصصاً في مجال إعادة تدوير الأثاث',
      content: 'اختتمت جمعية أثاثي برنامجاً تدريبياً مكثفاً استهدف 50 متطوعاً ومتطوعة، بهدف تأهيلهم في مجال إعادة تدوير الأثاث وصيانته. وحصل المشاركون على شهادات معتمدة من المؤسسة العامة للتدريب التقني والمهني.',
      date: '2023-10-05',
      author: 'فريق التدريب',
      image: 'https://images.unsplash.com/photo-1527525443983-6e60c75fff46?w=800',
      category: 'تدريب'
    },
    {
      id: 5,
      title: 'شراكة جديدة مع إحدى كبرى شركات الأثاث',
      summary: 'تهدف الشراكة إلى توفير أثاث عالي الجودة للأسر المستفيدة',
      content: 'أعلنت جمعية أثاثي عن توقيع اتفاقية شراكة مع إحدى كبرى شركات الأثاث بالمملكة، بهدف توفير أثاث عالي الجودة للأسر المستفيدة من خدمات الجمعية، مع خصومات تصل إلى 30%.',
      date: '2023-09-12',
      author: 'فريق الشراكات',
      image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=800',
      category: 'شراكات'
    },
    {
      id: 6,
      title: 'جمعية أثاثي تشارك في معرض العمل التطوعي',
      summary: 'تعرض الجمعية إنجازاتها وبرامجها التطوعية في المعرض',
      content: 'شاركت جمعية أثاثي في فعاليات معرض العمل التطوعي الذي نظمته وزارة الموارد البشرية والتنمية الاجتماعية، حيث عرضت إنجازاتها وبرامجها التطوعية، واستقطبت العديد من الراغبين في التطوع.',
      date: '2023-08-25',
      author: 'فريق التطوع',
      image: 'https://images.unsplash.com/photo-1543269865-cbf427effbad?w=800',
      category: 'فعاليات'
    }
  ];

  const totalPages = Math.ceil(newsList.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const displayedNews = newsList.slice(startIndex, startIndex + itemsPerPage);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ar-SA', { year: 'numeric', month: 'long', day: 'numeric' });
  };

 
  useEffect(() => {
    const animateCards = async () => {
      const { gsap } = await import('gsap');
      gsap.killTweensOf('.news-card'); 
      gsap.fromTo('.news-card',
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.08, ease: 'power3.out' }
      );
    };
    animateCards();
  }, [currentPage]);

  useEffect(() => {
    if (selectedNews) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedNews]);

  return (
    <div ref={sectionRef} className="pt-32 pb-20 px-4 min-h-screen relative overflow-hidden">
      <div className="container mx-auto max-w-6xl relative z-10">
        
        <div className="text-center mb-12">
          <span className="section-badge inline-flex items-center gap-2">
            <Newspaper className="w-3 h-3" />
            المركز الإعلامي
          </span>
          <h1 className="section-title">
            آخر <span>الأخبار</span>
          </h1>
          <p className="section-subtitle">
            تابعوا آخر المستجدات والإعلانات الصادرة عن جمعية أثاثي
          </p>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mt-6"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayedNews.map((news) => (
            <div key={news.id} className="news-card opacity-0">
              <GlassCard className="overflow-hidden hover:border-gold/40 transition-all duration-500 h-full flex flex-col group">
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={news.image} 
                    alt={news.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-3 right-3">
                    <span className="px-2 py-1 text-xs rounded-full bg-gold text-[#1E1611] font-bold">
                      {news.category}
                    </span>
                  </div>
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex items-center gap-4 text-xs text-[rgb(var(--text-secondary))] mb-3">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {formatDate(news.date)}
                    </span>
                    <span className="flex items-center gap-1">
                      <User className="w-3 h-3" />
                      {news.author}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-[rgb(var(--text-primary))] mb-2 line-clamp-2">
                    {news.title}
                  </h3>
                  <p className="text-sm text-[rgb(var(--text-secondary))] mb-4 line-clamp-3 flex-1">
                    {news.summary}
                  </p>
                  <button
                    onClick={() => setSelectedNews(news)}
                    className="self-start text-gold text-sm font-semibold hover:gap-1 transition-all flex items-center gap-0.5"
                  >
                    <span>اقرأ المزيد</span>
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                </div>
              </GlassCard>
            </div>
          ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center gap-2 mt-10">
            <button
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="p-2 rounded-lg bg-[rgb(var(--card-bg))] border border-[rgb(var(--border-color))] text-gold disabled:opacity-50 disabled:cursor-not-allowed hover:border-gold/50 transition-all"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
            {[...Array(totalPages)].map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentPage(i + 1)}
                className={`w-10 h-10 rounded-lg transition-all ${
                  currentPage === i + 1
                    ? 'bg-gold text-[#1E1611] font-bold'
                    : 'bg-[rgb(var(--card-bg))] border border-[rgb(var(--border-color))] text-[rgb(var(--text-secondary))] hover:border-gold/50'
                }`}
              >
                {i + 1}
              </button>
            ))}
            <button
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="p-2 rounded-lg bg-[rgb(var(--card-bg))] border border-[rgb(var(--border-color))] text-gold disabled:opacity-50 disabled:cursor-not-allowed hover:border-gold/50 transition-all"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          </div>
        )}

        {selectedNews && (
          <div 
            className="fixed inset-0 z-[2000] flex items-center justify-center p-4 bg-black/70 backdrop-blur-md transition-opacity duration-300" 
            onClick={() => setSelectedNews(null)}
          >
            <div 
              className="relative max-w-2xl w-full max-h-[90vh] overflow-y-auto rounded-2xl bg-[rgb(var(--card-bg))] border border-[rgb(var(--border-color))] shadow-2xl transition-transform duration-300 scale-100"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6">
                <button
                  onClick={() => setSelectedNews(null)}
                  className="absolute top-4 left-4 z-10 p-2 rounded-full bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white transition-all"
                >
                  <X className="w-5 h-5" />
                </button>
                <img 
                  src={selectedNews.image} 
                  alt={selectedNews.title} 
                  className="w-full h-64 object-cover rounded-xl mb-4" 
                />
                <div className="flex items-center gap-4 text-xs text-[rgb(var(--text-secondary))] mb-3 flex-wrap">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {formatDate(selectedNews.date)}
                  </span>
                  <span className="flex items-center gap-1">
                    <User className="w-3 h-3" />
                    {selectedNews.author}
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-gold/10 text-gold text-xs font-semibold">
                    {selectedNews.category}
                  </span>
                </div>
                <h2 className="text-2xl font-bold text-[rgb(var(--text-primary))] mb-4 leading-snug">
                  {selectedNews.title}
                </h2>
                <div className="w-full h-[1px] bg-[rgb(var(--border-color))] mb-4"></div>
                <p className="text-[rgb(var(--text-primary))] opacity-90 leading-relaxed whitespace-pre-line text-base">
                  {selectedNews.content}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}