// src/components/about/GeneralAssembly.jsx
import React, { useEffect, useRef } from 'react';
import { Users, Sparkles, FileText, CheckCircle } from 'lucide-react';
import GlassCard from '../common/GlassCard';

export default function GeneralAssembly() {
  const sectionRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    const animatePage = async () => {
      const { gsap } = await import('gsap');
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              gsap.fromTo(contentRef.current,
                { y: 40, opacity: 0 },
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
    animatePage();
  }, []);

  return (
    <div ref={sectionRef} className="pt-32 pb-20 px-4 min-h-screen relative overflow-hidden">
      <div className="container mx-auto max-w-4xl relative z-10">
        
        <div className="text-center mb-12">
          <span className="section-badge inline-flex items-center gap-2">
            <Users className="w-3 h-3" />
            من نحن
          </span>
          <h1 className="section-title">
            الجمعية <span>العمومية</span>
          </h1>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mt-6"></div>
        </div>

        <div ref={contentRef}>
          <GlassCard className="p-8 md:p-12 text-center">
            <div className="w-20 h-20 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-6">
              <FileText className="w-10 h-10 text-gold" />
            </div>
            <h2 className="text-2xl font-bold text-[rgb(var(--text-primary))] mb-4">قيد الإعداد</h2>
            <p className="text-[rgb(var(--text-secondary))] text-lg leading-relaxed">
              سيتم إضافة معلومات الجمعية العمومية وأعضائها قريباً.
            </p>
            <div className="mt-8 flex justify-center gap-2">
              <CheckCircle className="w-5 h-5 text-gold" />
              <span className="text-sm text-[rgb(var(--text-secondary))]">نعمل على تحديث المحتوى باستمرار</span>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}