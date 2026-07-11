// src/components/programs/AwarenessProgram.jsx
import React, { useEffect, useRef } from 'react';
import { Eye, Users, BookOpen, Award, Sparkles, Target, Heart, Shield } from 'lucide-react';
import GlassCard from '../common/GlassCard';

export default function AwarenessProgram() {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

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

  const programHighlights = [
    { icon: Target, title: 'الهدف', desc: 'نشر الوعي حول أهمية إعادة التدوير والحد من الهدر', color: 'from-blue-500/20' },
    { icon: Users, title: 'الفئة المستهدفة', desc: 'أفراد المجتمع، طلاب المدارس، ربات البيوت', color: 'from-green-500/20' },
    { icon: BookOpen, title: 'المحاور', desc: 'ورش توعوية، حملات إعلامية، منشورات تثقيفية', color: 'from-amber-500/20' },
    { icon: Award, title: 'الإنجازات', desc: '+50,000 مستفيد، 30 ورشة تدريبية', color: 'from-purple-500/20' },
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
            خلك <span>واعي</span>
          </h1>
          <p className="section-subtitle">
            برنامج توعوي يهدف إلى نشر ثقافة الاستدامة والحفاظ على النعمة في المجتمع
          </p>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mt-6"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="program-card opacity-0">
            <GlassCard className="p-8 h-full">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-gold/10 to-transparent flex items-center justify-center mb-6">
                <Eye className="w-8 h-8 text-gold" />
              </div>
              <h2 className="text-2xl font-bold text-[rgb(var(--text-primary))] mb-4">عن البرنامج</h2>
              <p className="text-[rgb(var(--text-secondary))] leading-relaxed">
                برنامج "خلك واعي" هو مبادرة توعوية تهدف إلى نشر الوعي بين أفراد المجتمع حول أهمية إعادة التدوير، 
                الحفاظ على النعمة، والحد من الهدر. من خلال ورش عمل تفاعلية، حملات إعلامية، ومنشورات تثقيفية، 
                نسعى لبناء جيل واعٍ بأهمية الاستدامة البيئية.
              </p>
            </GlassCard>
          </div>

          <div className="program-card opacity-0">
            <GlassCard className="p-8 h-full">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-gold/10 to-transparent flex items-center justify-center mb-6">
                <Heart className="w-8 h-8 text-gold" />
              </div>
              <h2 className="text-2xl font-bold text-[rgb(var(--text-primary))] mb-4">رؤيتنا</h2>
              <p className="text-[rgb(var(--text-secondary))] leading-relaxed">
                أن نكون رائدين في نشر ثقافة الاستدامة والوعي البيئي في المملكة، وأن نساهم في تحقيق 
                مستهدفات رؤية المملكة 2030 في بناء مجتمع حيوي وبيئة مستدامة.
              </p>
            </GlassCard>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {programHighlights.map((item, idx) => (
            <div key={idx} className="program-card opacity-0">
              <GlassCard className="p-6 text-center h-full">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} to-gold/10 flex items-center justify-center mx-auto mb-4`}>
                  <item.icon className="w-6 h-6 text-gold" />
                </div>
                <h3 className="text-lg font-bold text-[rgb(var(--text-primary))] mb-2">{item.title}</h3>
                <p className="text-sm text-[rgb(var(--text-secondary))]">{item.desc}</p>
              </GlassCard>
            </div>
          ))}
        </div>

        <div className="program-card opacity-0">
          <GlassCard className="p-8 text-center">
            <h3 className="text-xl font-bold text-gold mb-4">كيف يمكنك المشاركة؟</h3>
            <div className="grid md:grid-cols-3 gap-6 mt-6">
              <div>
                <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center mx-auto mb-3">
                  <span className="text-gold font-bold">1</span>
                </div>
                <p className="text-sm text-[rgb(var(--text-secondary))]">حضور ورش العمل</p>
              </div>
              <div>
                <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center mx-auto mb-3">
                  <span className="text-gold font-bold">2</span>
                </div>
                <p className="text-sm text-[rgb(var(--text-secondary))]">نشر المحتوى التوعوي</p>
              </div>
              <div>
                <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center mx-auto mb-3">
                  <span className="text-gold font-bold">3</span>
                </div>
                <p className="text-sm text-[rgb(var(--text-secondary))]">التطوع كسفير للمبادرة</p>
              </div>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}