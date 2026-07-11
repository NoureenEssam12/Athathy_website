// src/components/about/Awards.jsx
import React, { useEffect, useRef } from 'react';
import { Award, Trophy, Star, Medal, Sparkles, CheckCircle } from 'lucide-react';
import GlassCard from '../common/GlassCard';

export default function Awards() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const animatePage = async () => {
      const { gsap } = await import('gsap');
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              gsap.fromTo('.award-card',
                { scale: 0.8, opacity: 0, rotationY: 30 },
                { scale: 1, opacity: 1, rotationY: 0, duration: 0.6, stagger: 0.1, ease: 'back.out(0.8)' }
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

  const awards = [
    { icon: Trophy, title: 'جائزة التميز المؤسسي', year: '2024', organization: 'وزارة الموارد البشرية', description: 'تقديراً لجهود الجمعية في تمكين الأسر المحتاجة' },
    { icon: Medal, title: 'شهادة الجودة العالمية', year: '2023', organization: 'ISO', description: 'للتزام الجمعية بمعايير الجودة في إدارة العمليات' },
    { icon: Star, title: 'جائزة المبادرات البيئية', year: '2024', organization: 'وزارة البيئة', description: 'لمبادرة إعادة التدوير الخيري المبتكرة' },
    { icon: Award, title: 'جائزة الشريك المثالي', year: '2023', organization: 'برنامج جودة الحياة', description: 'للشراكة المتميزة في خدمة المجتمع' },
    { icon: Trophy, title: 'جائزة الريادة المجتمعية', year: '2024', organization: 'مجلس شؤون الأسرة', description: 'لمساهمة الجمعية في تعزيز التكافل الاجتماعي' },
    { icon: Medal, title: 'شهادة تقديرية', year: '2024', organization: 'وزارة البلدية والإسكان', description: 'لجهود الجمعية في الحد من التلوث البصري' },
  ];

  const certificates = [
    'شهادة الامتثال لمعايير الحوكمة - 2024',
    'شهادة الاعتماد المؤسسي - 2023',
    'شهادة التميز في إدارة المتطوعين - 2024',
    'شهادة الشفافية المالية - 2023',
  ];

  return (
    <div ref={sectionRef} className="pt-32 pb-20 px-4 min-h-screen relative overflow-hidden">
      <div className="container mx-auto max-w-6xl relative z-10">
        
        <div className="text-center mb-12">
          <span className="section-badge inline-flex items-center gap-2">
            <Sparkles className="w-3 h-3" />
            إنجازاتنا
          </span>
          <h1 className="section-title">
            الجوائز <span>وشهادات الشكر</span>
          </h1>
          <p className="section-subtitle">
            حصاد سنوات من العطاء والتميز، شهادات تقدير تعكس ثقة الشركاء ونجاح مسيرتنا
          </p>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mt-6"></div>
        </div>

        {/* الجوائز */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {awards.map((award, idx) => (
            <div key={idx} className="award-card opacity-0">
              <GlassCard className="p-6 text-center hover:scale-105 transition-all duration-500 h-full">
                <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-4">
                  <award.icon className="w-8 h-8 text-gold" />
                </div>
                <h3 className="text-lg font-bold text-[rgb(var(--text-primary))] mb-1">{award.title}</h3>
                <div className="flex items-center justify-center gap-2 mb-2">
                  <span className="text-gold text-sm font-bold">{award.year}</span>
                  <span className="text-xs text-[rgb(var(--text-secondary))]">-</span>
                  <span className="text-xs text-[rgb(var(--text-secondary))]">{award.organization}</span>
                </div>
                <p className="text-sm text-[rgb(var(--text-secondary))] leading-relaxed">{award.description}</p>
              </GlassCard>
            </div>
          ))}
        </div>

        {/* شهادات الشكر */}
        <h3 className="text-center text-2xl font-bold text-[rgb(var(--text-primary))] mb-6">شهادات شكر وتقدير</h3>
        <div className="grid sm:grid-cols-2 gap-4">
          {certificates.map((cert, idx) => (
            <div key={idx} className="award-card opacity-0">
              <GlassCard className="p-4 flex items-center gap-3 hover:border-gold/30 transition-all duration-500">
                <CheckCircle className="w-6 h-6 text-gold flex-shrink-0" />
                <p className="text-sm text-[rgb(var(--text-primary))] font-medium">{cert}</p>
              </GlassCard>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <p className="text-xs text-[rgb(var(--text-secondary))]">
            نسعى دائماً للحصول على المزيد من الشهادات والجوائز التي تثبت جودة خدماتنا وتميز أدائنا
          </p>
        </div>
      </div>
    </div>
  );
}