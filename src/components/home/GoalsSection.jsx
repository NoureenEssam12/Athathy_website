// src/components/home/GoalsSection.jsx
import React, { useEffect, useRef } from 'react';
import { Gift, Zap, Heart, TrendingUp, Shield, Globe, Leaf, Users, Sparkles } from 'lucide-react';
import GlassCard from '../common/GlassCard';

const GoalsSection = () => {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const animateGoals = async () => {
      const { gsap } = await import('gsap');
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              gsap.fromTo(cardsRef.current,
                { y: 40, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.6, stagger: 0.06, ease: 'power3.out' }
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
    animateGoals();
  }, []);

  const goals = [
    { icon: Gift, title: 'تقديم المساعدات العينية', description: 'لكافة الفئات المحتاجة من أثاث وأجهزة وملابس بأعلى جودة.' },
    { icon: Zap, title: 'ابتكار طرق إبداعية', description: 'في حفظ النعمة من خلال تقنيات تدوير حديثة ومميزة.' },
    { icon: Heart, title: 'توعية أفراد المجتمع', description: 'ترسيخ ثقافة شكر النعم والحد من الممارسات البيئية الخاطئة.' },
    { icon: TrendingUp, title: 'تأهيل المختصين', description: 'بناء مسارات تدريبية لتجهيز وصيانة الملابس والأثاث.' },
    { icon: Shield, title: 'استقبال فائض الأثاث', description: 'منظومة لوجستية ذكية لاستلام الأثاث وفرزه بكفاءة.' },
    { icon: Globe, title: 'دعم الأسر الضمانية', description: 'تمكين الأسر وتعزيز مفهوم التنمية المستدامة.' },
    { icon: Leaf, title: 'الحفاظ على البيئة', description: 'تقليل التلوث البصري والبيئي في مدننا بشكل ملموس.' },
    { icon: Users, title: 'تمكين الكفاءات', description: 'توفير بيئة احترافية للشباب والشابات في سوق العمل.' },
  ];

  return (
    <section ref={sectionRef} className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 text-right">
        
        <div className="text-center mb-16">
          <span className="section-badge">
            <Sparkles className="w-3 h-3 inline ml-1" />
            أهدافنا الاستراتيجية
          </span>
          <h2 className="section-title">
            أهدافنا <span>الاستراتيجية</span>
          </h2>
          <p className="section-subtitle">
            رؤية واضحة المعالم نسير وفقها لتطوير قطاع التدوير الخيري بالمملكة.
          </p>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mt-6"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {goals.map((goal, index) => (
            <div key={goal.title} ref={el => cardsRef.current[index] = el}>
              <GlassCard className="p-6 text-center group cursor-pointer hover:border-gold/30 h-full flex flex-col justify-between transition-all duration-300">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gold/10 to-transparent flex items-center justify-center mx-auto mb-4 group-hover:bg-gold/20 transition-all group-hover:scale-110">
                    <goal.icon className="w-5 h-5 text-gold" />
                  </div>
                  <h3 className="font-bold text-[rgb(var(--text-primary))] text-lg mb-2 group-hover:text-gold transition-colors">{goal.title}</h3>
                  <p className="text-[rgb(var(--text-secondary))] text-xs leading-relaxed font-medium">{goal.description}</p>
                </div>
              </GlassCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GoalsSection; 