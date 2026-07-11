// src/components/media/Photos.jsx
import React, { useEffect, useRef, useState } from 'react';
import { Camera, X } from 'lucide-react';

export default function Photos() {
  const sectionRef = useRef(null);
  const [selectedImage, setSelectedImage] = useState(null);
  const [filter, setFilter] = useState('all');

  const photos = [
    { id: 1, url: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=600', title: 'تجهيز منزل مستفيد', category: 'توزيع', date: '2024-03-10' },
    { id: 2, url: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=600', title: 'فعالية تطوعية', category: 'فعاليات', date: '2024-03-05' },
    { id: 3, url: 'https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?w=600', title: 'ورشة عمل تدريبية', category: 'تدريب', date: '2024-02-28' },
    { id: 4, url: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=600', title: 'تكريم المتطوعين', category: 'جوائز', date: '2024-02-20' },
    { id: 5, url: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=600', title: 'توزيع كسوة الشتاء', category: 'توزيع', date: '2024-01-15' },
    { id: 6, url: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600', title: 'افتتاح فرع جديد', category: 'فعاليات', date: '2024-01-10' },
    { id: 7, url: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=600', title: 'تسلم جائزة التميز', category: 'جوائز', date: '2023-12-05' },
    { id: 8, url: 'https://images.unsplash.com/photo-1527525443983-6e60c75fff46?w=600', title: 'ورشة إعادة تدوير', category: 'تدريب', date: '2023-11-20' },
    { id: 9, url: 'https://images.unsplash.com/photo-1543269865-cbf427effbad?w=600', title: 'حفل تكريم', category: 'جوائز', date: '2023-11-10' },
  ];

  const categories = ['all', ...new Set(photos.map(p => p.category))];
  const filteredPhotos = filter === 'all' ? photos : photos.filter(p => p.category === filter);


  useEffect(() => {
    const animatePhotos = async () => {
      const { gsap } = await import('gsap');
      gsap.killTweensOf('.photo-card'); 
      gsap.fromTo('.photo-card',
        { scale: 0.95, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.4, stagger: 0.05, ease: 'power2.out' }
      );
    };
    animatePhotos();
  }, [filter]);

  return (
    <div ref={sectionRef} className="pt-32 pb-20 px-4 min-h-screen relative overflow-hidden">
      <div className="container mx-auto max-w-7xl relative z-10">
        
        <div className="text-center mb-12">
          <span className="section-badge inline-flex items-center gap-2">
            <Camera className="w-3 h-3" />
            المركز الإعلامي
          </span>
          <h1 className="section-title">
            معرض <span>الصور</span>
          </h1>
          <p className="section-subtitle">
            ألبوم يوثق أبرز فعاليات وأنشطة جمعية أثاثي
          </p>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mt-6"></div>
        </div>

        {/* فلاتر التصنيفات */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                filter === cat
                  ? 'bg-gold text-[#1E1611] shadow-lg shadow-gold/20'
                  : 'bg-[rgb(var(--card-bg))] border border-[rgb(var(--border-color))] text-[rgb(var(--text-secondary))] hover:border-gold/50'
              }`}
            >
              {cat === 'all' ? 'الكل' : cat}
            </button>
          ))}
        </div>

        {/* شبكة الصور */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredPhotos.map((photo) => (
            <div
              key={photo.id}
              className="photo-card opacity-0 cursor-pointer group"
              onClick={() => setSelectedImage(photo)}
            >
              <div className="relative overflow-hidden rounded-xl aspect-square bg-[rgb(var(--border-color))]">
                <img
                  src={photo.url}
                  alt={photo.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-3">
                  <p className="text-white text-sm font-bold mb-0.5">{photo.title}</p>
                  <p className="text-gold text-xs font-medium">{photo.category}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Modal عرض الصورة مكبرة */}
        {selectedImage && (
          <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm" onClick={() => setSelectedImage(null)}>
            <div className="relative max-w-3xl w-full" onClick={(e) => e.stopPropagation()}>
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute -top-12 left-0 p-2 rounded-full bg-white/10 text-white hover:bg-red-500 transition-all"
              >
                <X className="w-6 h-6" />
              </button>
              <img
                src={selectedImage.url}
                alt={selectedImage.title}
                className="w-full max-h-[75vh] object-contain rounded-xl shadow-2xl mx-auto"
              />
              <div className="text-center mt-4">
                <p className="text-white text-lg font-bold">{selectedImage.title}</p>
                <p className="text-gold text-sm">{selectedImage.category} - {selectedImage.date}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}