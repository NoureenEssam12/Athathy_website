// src/components/media/Publications.jsx
import React, { useEffect, useRef, useState } from 'react';
import { BookOpen, Download, Search, ChevronLeft, ChevronRight } from 'lucide-react';
import GlassCard from '../common/GlassCard';

export default function Publications() {
  const sectionRef = useRef(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const publications = [
    {
      id: 1,
      title: 'التقرير السنوي 2024',
      description: 'ملخص إنجازات وإحصائيات جمعية أثاثي خلال العام 2024',
      type: 'تقرير سنوي',
      date: '2024-01-15',
      size: '2.5 MB',
      pdfUrl: '#',
      coverImage: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=400'
    },
    {
      id: 2,
      title: 'دليل المستفيد',
      description: 'دليل شامل يشرح خدمات الجمعية وآلية التقديم',
      type: 'دليل',
      date: '2023-12-01',
      size: '1.2 MB',
      pdfUrl: '#',
      coverImage: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=400'
    },
    {
      id: 3,
      title: 'النشرة الإخبارية - يناير 2024',
      description: 'أحدث أخبار وفعاليات جمعية أثاثي',
      type: 'نشرة إخبارية',
      date: '2024-01-30',
      size: '0.8 MB',
      pdfUrl: '#',
      coverImage: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=400'
    },
    {
      id: 4,
      title: 'دليل المتطوع',
      description: 'دليل تعريفي للمتطوعين في جمعية أثاثي',
      type: 'دليل',
      date: '2023-11-15',
      size: '1.5 MB',
      pdfUrl: '#',
      coverImage: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=400'
    },
    {
      id: 5,
      title: 'التقرير السنوي 2023',
      description: 'ملخص إنجازات جمعية أثاثي خلال العام 2023',
      type: 'تقرير سنوي',
      date: '2023-01-20',
      size: '2.2 MB',
      pdfUrl: '#',
      coverImage: 'https://images.unsplash.com/photo-1586281380117-5a60ae2050cc?w=400'
    },
    {
      id: 6,
      title: 'كتيب التعريف بالجمعية',
      description: 'نبذة تعريفية عن جمعية أثاثي ورؤيتها ورسالتها',
      type: 'كتيب',
      date: '2023-10-10',
      size: '1.0 MB',
      pdfUrl: '#',
      coverImage: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400'
    },
    {
      id: 7,
      title: 'النشرة الإخبارية - ديسمبر 2023',
      description: 'أخبار وفعاليات الجمعية لشهر ديسمبر',
      type: 'نشرة إخبارية',
      date: '2023-12-25',
      size: '0.9 MB',
      pdfUrl: '#',
      coverImage: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=400'
    },
    {
      id: 8,
      title: 'دليل الشراكات',
      description: 'دليل التعاون والشراكة مع المؤسسات والشركات',
      type: 'دليل',
      date: '2023-09-05',
      size: '1.3 MB',
      pdfUrl: '#',
      coverImage: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=400'
    }
  ];

  const filteredPublications = publications.filter(pub =>
    pub.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    pub.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    pub.type.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPages = Math.ceil(filteredPublications.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const displayedPublications = filteredPublications.slice(startIndex, startIndex + itemsPerPage);

  useEffect(() => {
    const animatePubs = async () => {
      const { gsap } = await import('gsap');
      gsap.killTweensOf('.publication-card'); 
      gsap.fromTo('.publication-card',
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.4, stagger: 0.05, ease: 'power2.out' }
      );
    };
    animatePubs();
  }, [searchTerm, currentPage]);

  const getTypeColor = (type) => {
    switch (type) {
      case 'تقرير سنوي': return 'bg-blue-500/10 text-blue-500';
      case 'دليل': return 'bg-green-500/10 text-green-500';
      case 'نشرة إخبارية': return 'bg-amber-500/10 text-amber-500';
      case 'كتيب': return 'bg-purple-500/10 text-purple-500';
      default: return 'bg-gold/10 text-gold';
    }
  };

  return (
    <div ref={sectionRef} className="pt-32 pb-20 px-4 min-h-screen relative overflow-hidden">
      <div className="container mx-auto max-w-6xl relative z-10">
        
        <div className="text-center mb-12">
          <span className="section-badge inline-flex items-center gap-2">
            <BookOpen className="w-3 h-3" />
            المركز الإعلامي
          </span>
          <h1 className="section-title">
            <span>المطبوعات</span>
          </h1>
          <p className="section-subtitle">
            تصفح أحدث التقارير والمنشورات والكتيبات الصادرة عن الجمعية
          </p>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mt-6"></div>
        </div>

        {/* شريط البحث */}
        <div className="max-w-md mx-auto mb-10">
          <div className="relative">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[rgb(var(--text-secondary))]" />
            <input
              type="text"
              placeholder="ابحث في المطبوعات..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full pr-10 pl-4 py-3 bg-[rgb(var(--card-bg))] border border-[rgb(var(--border-color))] rounded-xl text-[rgb(var(--text-primary))] focus:outline-none focus:border-gold transition-all"
            />
          </div>
        </div>

        {/* قائمة المطبوعات */}
        {displayedPublications.length > 0 ? (
          <div className="grid md:grid-cols-2 gap-6">
            {displayedPublications.map((pub) => (
              <div key={pub.id} className="publication-card opacity-0">
                <GlassCard className="p-4 hover:border-gold/40 transition-all duration-500">
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-24 h-24 rounded-lg overflow-hidden bg-[rgb(var(--border-color))]">
                      <img src={pub.coverImage} alt={pub.title} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${getTypeColor(pub.type)}`}>
                          {pub.type}
                        </span>
                        <span className="text-xs text-[rgb(var(--text-secondary))]">{pub.date}</span>
                      </div>
                      <h3 className="font-bold text-[rgb(var(--text-primary))] mb-1">{pub.title}</h3>
                      <p className="text-sm text-[rgb(var(--text-secondary))] mb-3 line-clamp-2">{pub.description}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-[rgb(var(--text-secondary))]">{pub.size}</span>
                        <a
                          href={pub.pdfUrl}
                          download
                          className="flex items-center gap-1 text-gold text-sm font-semibold transition-all hover:opacity-80"
                        >
                          <Download className="w-4 h-4" />
                          تحميل PDF
                        </a>
                      </div>
                    </div>
                  </div>
                </GlassCard>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 text-[rgb(var(--text-secondary))]">
            لا توجد نتائج مطابقة لبحثك.
          </div>
        )}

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
      </div>
    </div>
  );
}