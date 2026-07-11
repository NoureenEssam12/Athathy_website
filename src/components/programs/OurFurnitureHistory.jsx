// src/components/programs/OurFurnitureHistory.jsx
import React, { useEffect, useRef } from 'react';
import { History, Clock, Sparkles, Award, BookOpen, Heart } from 'lucide-react';
import GlassCard from '../common/GlassCard';

export default function OurFurnitureHistory() {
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

  const milestones = [
    { year: '2020', title: 'تأسيس الجمعية', desc: 'انطلاق رحلة العطاء' },
    { year: '2021', title: 'أول 100 منزل', desc: 'تجهيز أول 100 منزل مستفيد' },
    { year: '2022', title: 'الشراكات', desc: 'توقيع اتفاقيات مع وزارة الإسكان' },
    { year: '2023', title: 'التوسع', desc: 'تغطية جميع أحياء الرياض' },
    { year: '2024', title: '+500 منزل', desc: 'تجاوز حاجز الـ 500 منزل مجهز' },
  ];

  return (
    <div ref={sectionRef} className="pt-32 pb-20 px-4 min-h-screen relative overflow-hidden">
      <div className="container mx-auto max-w-6xl relative z-10">
        
        <div className="text-center mb-12">
          <span className="section-badge inline-flex items-center gap-2">
            <Sparkles className="w-3 h-3" />
            برامجنا
          </span>
          <h1 className="section-title">
            أثاثنا <span>تاريخنا</span>
          </h1>
          <p className="section-subtitle">
            رحلة جمعية أثاثي منذ التأسيس وحتى اليوم
          </p>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mt-6"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="program-card opacity-0">
            <GlassCard className="p-8 h-full">
              <History className="w-12 h-12 text-gold mb-4" />
              <h2 className="text-2xl font-bold text-[rgb(var(--text-primary))] mb-4">قصتنا</h2>
              <p className="text-[rgb(var(--text-secondary))] leading-relaxed">
                بدأت قصة جمعية أثاثي من رؤية نحو مجتمع متكافل، حيث تتحول الأشياء المستعملة إلى
                أدوات تمنح الأمل والحياة الكريمة للأسر المحتاجة. منذ عام 2020 ونحن نعمل بكل تفانٍ
                لتحقيق هذه الرؤية.
              </p>
            </GlassCard>
          </div>

          <div className="program-card opacity-0">
            <GlassCard className="p-8 h-full">
              <Award className="w-12 h-12 text-gold mb-4" />
              <h2 className="text-2xl font-bold text-[rgb(var(--text-primary))] mb-4">إنجازاتنا</h2>
              <ul className="space-y-3">
                <li className="flex items-center gap-3 text-[rgb(var(--text-secondary))]">
                  <Heart className="w-4 h-4 text-gold" />
                  <span>+15,000 مستفيد حتى الآن</span>
                </li>
                <li className="flex items-center gap-3 text-[rgb(var(--text-secondary))]">
                  <Heart className="w-4 h-4 text-gold" />
                  <span>أكثر من 50 متطوع ومتخصص</span>
                </li>
                <li className="flex items-center gap-3 text-[rgb(var(--text-secondary))]">
                  <Heart className="w-4 h-4 text-gold" />
                  <span>10+ شراكات استراتيجية</span>
                </li>
              </ul>
            </GlassCard>
          </div>
        </div>

        <div className="program-card opacity-0">
          <GlassCard className="p-8">
            <h3 className="text-xl font-bold text-gold mb-8 text-center">محطات في مسيرتنا</h3>
            <div className="relative">
              <div className="absolute right-1/2 transform translate-x-1/2 w-0.5 h-full bg-gold/30 hidden md:block"></div>
              {milestones.map((milestone, idx) => (
                <div key={idx} className={`relative flex flex-col md:flex-row items-center mb-8 ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  <div className="md:w-1/2 p-4">
                    <GlassCard className="p-4 text-center hover:border-gold/30 transition-all">
                      <Clock className="w-6 h-6 text-gold mx-auto mb-2" />
                      <p className="text-gold font-bold text-lg">{milestone.year}</p>
                      <h4 className="font-bold text-[rgb(var(--text-primary))]">{milestone.title}</h4>
                      <p className="text-sm text-[rgb(var(--text-secondary))]">{milestone.desc}</p>
                    </GlassCard>
                  </div>
                  <div className="absolute right-1/2 transform translate-x-1/2 w-4 h-4 rounded-full bg-gold border-2 border-gold/30 hidden md:block"></div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}