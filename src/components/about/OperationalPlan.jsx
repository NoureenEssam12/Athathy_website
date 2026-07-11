// src/components/about/OperationalPlan.jsx
import React, { useEffect, useRef } from 'react';
import { Settings, Calendar, TrendingUp, CheckCircle, Clock, Target, Sparkles } from 'lucide-react';
import GlassCard from '../common/GlassCard';

export default function OperationalPlan() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const animatePage = async () => {
      const { gsap } = await import('gsap');
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              gsap.fromTo('.operational-card',
                { y: 40, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.6, stagger: 0.12, ease: 'power3.out' }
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

  const initiatives = [
    { name: 'تطوير المنصة الإلكترونية', progress: 85, deadline: 'Q1 2025', status: 'قيد التنفيذ', team: 'التقنية' },
    { name: 'توسيع شبكة التوزيع', progress: 60, deadline: 'Q2 2025', status: 'قيد التنفيذ', team: 'الخدمات' },
    { name: 'برنامج تدريب المتطوعين', progress: 100, deadline: 'Q4 2024', status: 'مكتمل', team: 'الموارد' },
    { name: 'حملات التوعية المجتمعية', progress: 45, deadline: 'Q3 2025', status: 'قيد التنفيذ', team: 'الإعلام' },
    { name: 'تجهيز مركز التدوير', progress: 30, deadline: 'Q4 2025', status: 'مخطط', team: 'التشغيل' },
    { name: 'الشراكات المؤسسية', progress: 75, deadline: 'Q2 2025', status: 'قيد التنفيذ', team: 'العلاقات' },
  ];

  return (
    <div ref={sectionRef} className="pt-32 pb-20 px-4 min-h-screen relative overflow-hidden">
      <div className="container mx-auto max-w-5xl relative z-10">
        
        <div className="text-center mb-12">
          <span className="section-badge inline-flex items-center gap-2">
            <Settings className="w-3 h-3" />
            خططنا
          </span>
          <h1 className="section-title">
            الخطة <span>التشغيلية</span>
          </h1>
          <p className="section-subtitle">
            خطة تنفيذية واضحة المعالم لتحقيق أهدافنا الاستراتيجية ضمن إطار زمني محدد
          </p>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mt-6"></div>
        </div>

        {/* إحصائيات سريعة */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          <GlassCard className="p-4 text-center operational-card opacity-0">
            <Target className="w-6 h-6 text-gold mx-auto mb-2" />
            <p className="text-2xl font-bold text-gold">12</p>
            <p className="text-xs text-[rgb(var(--text-secondary))]">مبادرة استراتيجية</p>
          </GlassCard>
          <GlassCard className="p-4 text-center operational-card opacity-0">
            <Clock className="w-6 h-6 text-gold mx-auto mb-2" />
            <p className="text-2xl font-bold text-gold">85%</p>
            <p className="text-xs text-[rgb(var(--text-secondary))]">نسبة الإنجاز</p>
          </GlassCard>
          <GlassCard className="p-4 text-center operational-card opacity-0">
            <TrendingUp className="w-6 h-6 text-gold mx-auto mb-2" />
            <p className="text-2xl font-bold text-gold">8</p>
            <p className="text-xs text-[rgb(var(--text-secondary))]">مبادرة مكتملة</p>
          </GlassCard>
          <GlassCard className="p-4 text-center operational-card opacity-0">
            <Calendar className="w-6 h-6 text-gold mx-auto mb-2" />
            <p className="text-2xl font-bold text-gold">2025</p>
            <p className="text-xs text-[rgb(var(--text-secondary))]">عام الإنجاز</p>
          </GlassCard>
        </div>

        {/* المبادرات */}
        <h3 className="text-xl font-bold text-[rgb(var(--text-primary))] mb-6 text-center">المبادرات الجاري تنفيذها</h3>
        <div className="space-y-4">
          {initiatives.map((initiative, idx) => (
            <div key={idx} className="operational-card opacity-0">
              <GlassCard className="p-5 hover:border-gold/30 transition-all duration-500">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h4 className="font-bold text-[rgb(var(--text-primary))]">{initiative.name}</h4>
                      <span className={`text-xs px-2 py-0.5 rounded-full ${
                        initiative.status === 'مكتمل' ? 'bg-green-500/20 text-green-400' :
                        initiative.status === 'قيد التنفيذ' ? 'bg-gold/20 text-gold' : 'bg-blue-500/20 text-blue-400'
                      }`}>{initiative.status}</span>
                    </div>
                    <div className="flex flex-wrap gap-4 text-xs text-[rgb(var(--text-secondary))]">
                      <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {initiative.deadline}</span>
                      <span className="flex items-center gap-1"><Target className="w-3 h-3" /> فريق {initiative.team}</span>
                    </div>
                  </div>
                  <div className="w-full md:w-48">
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-[rgb(var(--text-secondary))]">التقدم</span>
                      <span className="text-gold font-bold">{initiative.progress}%</span>
                    </div>
                    <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-gold to-[#AA841F] rounded-full transition-all duration-1000" style={{ width: `${initiative.progress}%` }}></div>
                    </div>
                  </div>
                </div>
              </GlassCard>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}