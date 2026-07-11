// src/components/home/PartnersSection.jsx
import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Building2, Sparkles } from 'lucide-react';
import GlassCard from '../common/GlassCard';

const PartnersSection = () => {
  const sectionRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [itemsToShow, setItemsToShow] = useState(3);

  const partners = [
    { 
      id: 1, 
      name: 'بنيان',
      logo: 'https://athathy.sa/wp-content/uploads/2025/08/شركاء-النجاح-1-150x150.png',
    },
    { 
      id: 2, 
      name: 'جمعية كبار السن الأهلية',
      logo: 'https://athathy.sa/wp-content/uploads/2025/08/شركاء-النجاح-2-150x150.png',
    },
    { 
      id: 3, 
      name: 'مداد لتطوير العمل التنموي',
      logo: 'https://athathy.sa/wp-content/uploads/2025/08/شركاء-النجاح-150x150.png',
    },
  ];

  const totalItems = partners.length;

  useEffect(() => {
    const updateItemsToShow = () => {
      if (window.innerWidth < 640) {
        setItemsToShow(1);
      } else if (window.innerWidth < 768) {
        setItemsToShow(2);
      } else {
        setItemsToShow(3);
      }
    };
    
    updateItemsToShow();
    window.addEventListener('resize', updateItemsToShow);
    return () => window.removeEventListener('resize', updateItemsToShow);
  }, []);

  const maxScrollIndex = totalItems - itemsToShow;

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev >= maxScrollIndex ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev <= 0 ? maxScrollIndex : prev - 1));
  };

  useEffect(() => {
    if (isHovered) return;
    
    const interval = setInterval(() => {
      nextSlide();
    }, 4000);
    
    return () => clearInterval(interval);
  }, [isHovered, itemsToShow, maxScrollIndex]);

  useEffect(() => {
    const animatePartners = async () => {
      const { gsap } = await import('gsap');
      
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              gsap.fromTo(sectionRef.current,
                { y: 60, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }
              );
              observer.disconnect();
            }
          });
        },
        { threshold: 0.1 }
      );

      if (sectionRef.current) observer.observe(sectionRef.current);
      return () => observer.disconnect();
    };
    
    animatePartners();
  }, []);

  const cardWidth = 100 / itemsToShow;

  return (
    <section ref={sectionRef} className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gold/[0.02] to-transparent"></div>
      
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-gold/20 rounded-full animate-float"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 4}s`
            }}
          ></div>
        ))}
      </div>

      <div className="container mx-auto px-6 relative z-10">
        
        <div className="text-center mb-12 opacity-0 animate-fadeInUp">
          <span className="section-badge inline-flex items-center gap-2">
            <Building2 className="w-3 h-3" />
            شركاء النجاح
          </span>
          <h2 className="section-title">
            شركاؤنا <span>الاستراتيجيون</span>
          </h2>
          <p className="section-subtitle">
            نفتخر بشراكاتنا مع أبرز المؤسسات والجهات الداعمة لمسيرتنا
          </p>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mt-6"></div>
        </div>

        <div 
          className="relative"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {totalItems > itemsToShow && (
            <>
              <button
                onClick={prevSlide}
                className="absolute -left-3 md:-left-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 md:w-12 md:h-12 rounded-full bg-[rgb(var(--card-bg))] border border-[rgb(var(--border-color))] flex items-center justify-center text-gold hover:bg-gold hover:text-[#1E1611] transition-all duration-300 hover:scale-110 shadow-xl"
                aria-label="السابق"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
              
              <button
                onClick={nextSlide}
                className="absolute -right-3 md:-right-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 md:w-12 md:h-12 rounded-full bg-[rgb(var(--card-bg))] border border-[rgb(var(--border-color))] flex items-center justify-center text-gold hover:bg-gold hover:text-[#1E1611] transition-all duration-300 hover:scale-110 shadow-xl"
                aria-label="التالي"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            </>
          )}

          {/* السلايدر */}
          <div className="overflow-hidden rounded-2xl py-2">
            <div 
              className="flex transition-transform duration-500 ease-out"
              style={{ 
                transform: `translateX(${currentIndex * cardWidth}%)`
              }}
            >
              {partners.map((partner) => (
                <div
                  key={partner.id}
                  className="flex-shrink-0 px-3"
                  style={{ width: `${cardWidth}%` }}
                >
                  <div className="group h-full">
                    <GlassCard className="p-6 text-center hover:border-gold/40 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-gold/20 cursor-pointer h-full flex flex-col items-center justify-center">
                      <div className="relative">
                        <div className="w-28 h-28 mx-auto relative">
                          <div className="absolute inset-0 bg-gold/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                          <img
                            src={partner.logo}
                            alt={partner.name}
                            className="w-full h-full object-contain rounded-xl transition-all duration-500 group-hover:scale-110 group-hover:rotate-3"
                          />
                        </div>
                      </div>
                      
                      <h3 className="font-bold text-[rgb(var(--text-primary))] text-sm md:text-base mt-4 group-hover:text-gold transition-colors duration-300">
                        {partner.name}
                      </h3>
                      
                      <div className="w-0 h-0.5 bg-gradient-to-r from-gold to-transparent mx-auto mt-3 group-hover:w-full transition-all duration-500"></div>
                    </GlassCard>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {totalItems > itemsToShow && (
            <div className="flex justify-center gap-2 mt-8">
              {Array.from({ length: maxScrollIndex + 1 }).map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`transition-all duration-300 rounded-full ${
                    currentIndex === idx
                      ? 'w-8 h-2 bg-gold'
                      : 'w-2 h-2 bg-[rgb(var(--text-secondary))] opacity-50 hover:opacity-100'
                  }`}
                  aria-label={`الشريك ${idx + 1}`}
                />
              ))}
            </div>
          )}
        </div>

        <div className="text-center mt-12">
          <div className="inline-flex items-center gap-3 text-[rgb(var(--text-secondary))] text-sm flex-wrap justify-center">
            <span className="w-8 h-px bg-gold/50 hidden sm:inline-block"></span>
            <Sparkles className="w-4 h-4 text-gold animate-pulse" />
            <span>نسعى دائماً لتوسيع شراكاتنا لخدمة المجتمع بشكل أفضل</span>
            <Sparkles className="w-4 h-4 text-gold animate-pulse" />
            <span className="w-8 h-px bg-gold/50 hidden sm:inline-block"></span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PartnersSection;