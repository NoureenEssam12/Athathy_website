// src/components/media/MediaCenter.jsx
import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Newspaper, Camera, BookOpen, Sparkles, ChevronLeft } from 'lucide-react';
import GlassCard from '../common/GlassCard';

export default function MediaCenter() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const animatePage = async () => {
      const { gsap } = await import('gsap');
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              gsap.fromTo('.media-card',
                { y: 40, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.6, stagger: 0.15, ease: 'power3.out' }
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
    animatePage();
  }, []);

  const mediaSections = [
    {
      path: '/news',
      icon: Newspaper,
      title: 'الأخبار',
      description: 'آخر المستجدات والإعلانات الرسمية للجمعية',
      color: 'from-blue-500/20',
      badge: 'آخر الأخبار'
    },
    {
      path: '/photos',
      icon: Camera,
      title: 'الصور',
      description: 'ألبوم الصور والفعاليات والمناسبات',
      color: 'from-green-500/20',
      badge: 'معرض الصور'
    },
    {
      path: '/publications',
      icon: BookOpen,
      title: 'المطبوعات',
      description: 'التقارير والمنشورات والكتيبات التعريفية',
      color: 'from-amber-500/20',
      badge: 'المنشورات'
    }
  ];

  return (
    <div ref={sectionRef} className="pt-32 pb-20 px-4 min-h-screen relative overflow-hidden">
      <div className="container mx-auto max-w-6xl relative z-10">
        
        <div className="text-center mb-12">
          <span className="section-badge inline-flex items-center gap-2">
            <Sparkles className="w-3 h-3" />
            المركز الإعلامي
          </span>
          <h1 className="section-title">
            المركز <span>الإعلامي</span>
          </h1>
          <p className="section-subtitle">
            ننقل لكم آخر أخبار الجمعية، أنشطتها، وإنجازاتها
          </p>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mt-6"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {mediaSections.map((section, idx) => (
            <Link key={idx} to={section.path} className="media-card opacity-0">
              <GlassCard className="p-8 text-center hover:border-gold/40 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-gold/20 group h-full flex flex-col items-center">
                <div className={`w-20 h-20 rounded-full bg-gradient-to-br ${section.color} to-gold/10 flex items-center justify-center mb-5 group-hover:scale-110 transition-all duration-300`}>
                  <section.icon className="w-10 h-10 text-gold" />
                </div>
                <div className="mb-2">
                  <span className="text-xs text-gold bg-gold/10 px-2 py-0.5 rounded-full">
                    {section.badge}
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-[rgb(var(--text-primary))] mb-3 group-hover:text-gold transition-colors">
                  {section.title}
                </h3>
                <p className="text-[rgb(var(--text-secondary))] text-sm leading-relaxed">
                  {section.description}
                </p>
                <div className="mt-6 flex items-center gap-1 text-gold text-sm font-semibold group-hover:gap-2 transition-all">
                  <span>استكشف</span>
                  <ChevronLeft className="w-4 h-4" />
                </div>
              </GlassCard>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}