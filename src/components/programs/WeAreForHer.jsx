// src/components/programs/WeAreForHer.jsx
import React, { useEffect, useRef } from 'react';
import { Heart, Sparkles, Target, Users, BookOpen, Award, Shield } from 'lucide-react';
import GlassCard from '../common/GlassCard';

export default function WeAreForHer() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const animatePage = async () => {
      const { gsap } = await import('gsap');
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              gsap.fromTo('.program-card',
                { y: 40, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power3.out' }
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
      <div className="container mx-auto max-w-6xl relative z-10">
        
        <div className="text-center mb-12">
          <span className="section-badge inline-flex items-center gap-2">
            <Sparkles className="w-3 h-3" />
            برامجنا
          </span>
          <h1 className="section-title">
            حنا <span>لها</span>
          </h1>
          <p className="section-subtitle">
            برنامج متخصص لدعم وتمكين المرأة في المجتمع
          </p>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mt-6"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="program-card opacity-0">
            <GlassCard className="p-8 h-full text-center">
              <Heart className="w-12 h-12 text-gold mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-[rgb(var(--text-primary))] mb-4">رؤيتنا</h2>
              <p className="text-[rgb(var(--text-secondary))] leading-relaxed">
                تمكين المرأة ودمجها في المجتمع من خلال توفير الدعم اللازم وتأهيلها لسوق العمل،
                لتكون شريكاً فاعلاً في بناء المجتمع وتحقيق رؤية المملكة 2030.
              </p>
            </GlassCard>
          </div>

          <div className="program-card opacity-0">
            <GlassCard className="p-8 h-full text-center">
              <Target className="w-12 h-12 text-gold mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-[rgb(var(--text-primary))] mb-4">رسالتنا</h2>
              <p className="text-[rgb(var(--text-secondary))] leading-relaxed">
                توفير برامج تدريبية وتأهيلية متخصصة للمرأة، مع تقديم الدعم النفسي والمادي،
                وتوفير فرص العمل المناسبة.
              </p>
            </GlassCard>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="program-card opacity-0">
            <GlassCard className="p-6 text-center h-full">
              <Users className="w-10 h-10 text-gold mx-auto mb-4" />
              <h3 className="text-lg font-bold text-[rgb(var(--text-primary))] mb-2">تمكين اقتصادي</h3>
              <p className="text-sm text-[rgb(var(--text-secondary))]">تدريب وتأهيل للسوق العمل، دعم المشاريع الصغيرة</p>
            </GlassCard>
          </div>
          <div className="program-card opacity-0">
            <GlassCard className="p-6 text-center h-full">
              <BookOpen className="w-10 h-10 text-gold mx-auto mb-4" />
              <h3 className="text-lg font-bold text-[rgb(var(--text-primary))] mb-2">دعم تعليمي</h3>
              <p className="text-sm text-[rgb(var(--text-secondary))]">منح دراسية، دورات تطويرية، محو الأمية</p>
            </GlassCard>
          </div>
          <div className="program-card opacity-0">
            <GlassCard className="p-6 text-center h-full">
              <Shield className="w-10 h-10 text-gold mx-auto mb-4" />
              <h3 className="text-lg font-bold text-[rgb(var(--text-primary))] mb-2">حماية وتمكين</h3>
              <p className="text-sm text-[rgb(var(--text-secondary))]">خدمات إرشادية، دعم نفسي، حماية من العنف</p>
            </GlassCard>
          </div>
        </div>
      </div>
    </div>
  );
}