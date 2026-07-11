// src/components/about/StrategicPlan.jsx
import React, { useEffect, useRef } from 'react';
import { Target, Eye, TrendingUp, Users, Heart, Leaf, Award, Sparkles, CheckCircle } from 'lucide-react';
import GlassCard from '../common/GlassCard';

export default function StrategicPlan() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const animatePage = async () => {
      const { gsap } = await import('gsap');
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              gsap.fromTo('.strategy-card',
                { scale: 0.9, opacity: 0 },
                { scale: 1, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'back.out(0.8)' }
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

  const visionMission = {
    vision: 'الريادة في تمكين المجتمع وتعزيز الاستدامة البيئية من خلال إعادة التدوير الخيري',
    mission: 'تقديم خدمات متكاملة لإعادة تدوير الأثاث والملابس لدعم الأسر المحتاجة مع الحفاظ على البيئة',
    values: ['الشفافية', 'الاستدامة', 'التميز', 'العمل الجماعي', 'المسؤولية المجتمعية']
  };

  const strategicGoals = [
    { icon: Users, title: 'التوسع في الخدمات', desc: 'زيادة عدد المستفيدين بنسبة 30% سنوياً', target: '2026' },
    { icon: Leaf, title: 'الاستدامة البيئية', desc: 'رفع نسبة إعادة التدوير إلى 95%', target: '2025' },
    { icon: Award, title: 'التميز المؤسسي', desc: 'الحصول على شهادات الجودة الدولية', target: '2026' },
    { icon: TrendingUp, title: 'الشراكات', desc: 'إقامة 20 شراكة استراتيجية جديدة', target: '2027' },
  ];

  return (
    <div ref={sectionRef} className="pt-32 pb-20 px-4 min-h-screen relative overflow-hidden">
      <div className="container mx-auto max-w-6xl relative z-10">
        
        <div className="text-center mb-12">
          <span className="section-badge inline-flex items-center gap-2">
            <Target className="w-3 h-3" />
            رؤية المستقبل
          </span>
          <h1 className="section-title">
            الخطة <span>الاستراتيجية</span>
          </h1>
          <p className="section-subtitle">
            خريطة طريق واضحة نحو تحقيق رؤيتنا ورسالتنا في خدمة المجتمع والبيئة
          </p>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mt-6"></div>
        </div>

        {/* الرؤية والرسالة */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <GlassCard className="p-8 text-center strategy-card opacity-0">
            <Eye className="w-12 h-12 text-gold mx-auto mb-4" />
            <h3 className="text-xl font-bold text-[rgb(var(--text-primary))] mb-3">رؤيتنا</h3>
            <p className="text-[rgb(var(--text-secondary))] leading-relaxed">{visionMission.vision}</p>
          </GlassCard>
          <GlassCard className="p-8 text-center strategy-card opacity-0">
            <Target className="w-12 h-12 text-gold mx-auto mb-4" />
            <h3 className="text-xl font-bold text-[rgb(var(--text-primary))] mb-3">رسالتنا</h3>
            <p className="text-[rgb(var(--text-secondary))] leading-relaxed">{visionMission.mission}</p>
          </GlassCard>
        </div>

        {/* القيم */}
        <div className="mb-12">
          <h3 className="text-center text-2xl font-bold text-gold mb-6">قيمنا الاستراتيجية</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {visionMission.values.map((value, idx) => (
              <span key={idx} className="px-4 py-2 rounded-full bg-gold/10 text-gold text-sm font-semibold">
                {value}
              </span>
            ))}
          </div>
        </div>

        {/* الأهداف الاستراتيجية */}
        <h3 className="text-center text-2xl font-bold text-[rgb(var(--text-primary))] mb-6">الأهداف الاستراتيجية</h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {strategicGoals.map((goal, idx) => (
            <div key={idx} className="strategy-card opacity-0">
              <GlassCard className="p-6 text-center hover:scale-105 transition-all duration-500 h-full">
                <div className="w-14 h-14 rounded-xl bg-gold/10 flex items-center justify-center mx-auto mb-4">
                  <goal.icon className="w-7 h-7 text-gold" />
                </div>
                <h4 className="font-bold text-[rgb(var(--text-primary))] mb-2">{goal.title}</h4>
                <p className="text-sm text-[rgb(var(--text-secondary))] mb-3">{goal.desc}</p>
                <div className="inline-block px-3 py-1 rounded-full bg-gold/20 text-gold text-xs font-bold">
                  مستهدف {goal.target}
                </div>
              </GlassCard>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <p className="text-xs text-[rgb(var(--text-secondary))]">
            تم اعتماد هذه الخطة من قبل مجلس الإدارة وتحديثها دورياً بما يتوافق مع رؤية المملكة 2030
          </p>
        </div>
      </div>
    </div>
  );
}