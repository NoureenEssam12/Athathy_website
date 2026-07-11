// src/components/about/Committees.jsx
import React, { useEffect, useRef, useState } from 'react';
import { Users, Sparkles, Shield, TrendingUp, Heart, BookOpen, CheckCircle } from 'lucide-react';
import GlassCard from '../common/GlassCard';

export default function Committees() {
  const sectionRef = useRef(null);
  const contentRef = useRef(null);
  const [expandedCommittee, setExpandedCommittee] = useState(null);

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

  const committees = [
    { 
      icon: Shield, 
      title: 'اللجنة التنفيذية', 
      description: 'تتولى الإشراف على تنفيذ الخطط الاستراتيجية والمشاريع المختلفة للجمعية.',
      members: ['د. سارة الأحمد', 'أ. نورة القحطاني', 'م. خالد العتيبي']
    },
    { 
      icon: TrendingUp, 
      title: 'اللجنة المالية', 
      description: 'تختص بإدارة الموارد المالية للجمعية والإشراف على الميزانية والتقارير المالية.',
      members: ['أ. فهد الزهراني', 'أ. منى الدوسري', 'أ. عبدالله الشهراني']
    },
    { 
      icon: Heart, 
      title: 'اللجنة الاجتماعية', 
      description: 'تعنى بالتواصل مع المستفيدين وتقديم الدعم الاجتماعي والنفسي للأسر المحتاجة.',
      members: ['أ. حصة المطيري', 'أ. ريم العتيبي', 'أ. وفاء الحربي']
    },
    { 
      icon: BookOpen, 
      title: 'اللجنة الإعلامية', 
      description: 'تتولى إدارة المنصات الإعلامية والتواصل مع الجمهور ونشر الوعي المجتمعي.',
      members: ['أ. نايف القحطاني', 'أ. لجين السالم', 'أ. عبدالعزيز العنزي']
    },
  ];

  return (
    <div ref={sectionRef} className="pt-32 pb-20 px-4 min-h-screen relative overflow-hidden">
      <div className="container mx-auto max-w-6xl relative z-10">
        
        <div className="text-center mb-12">
          <span className="section-badge inline-flex items-center gap-2">
            <Users className="w-3 h-3" />
            من نحن
          </span>
          <h1 className="section-title">
            <span>اللجان</span>
          </h1>
          <p className="section-subtitle">
            مجموعة من اللجان المتخصصة تعمل بتناغم لتحقيق أهداف الجمعية
          </p>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mt-6"></div>
        </div>

        <div ref={contentRef} className="grid md:grid-cols-2 gap-6">
          {committees.map((committee, idx) => (
            <GlassCard key={idx} className="p-6 hover:border-gold/30 transition-all duration-500">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gold/20 to-transparent flex items-center justify-center">
                  <committee.icon className="w-6 h-6 text-gold" />
                </div>
                <h3 className="text-xl font-bold text-[rgb(var(--text-primary))]">{committee.title}</h3>
              </div>
              <p className="text-[rgb(var(--text-secondary))] text-sm leading-relaxed mb-4">
                {committee.description}
              </p>
              <button 
                onClick={() => setExpandedCommittee(expandedCommittee === idx ? null : idx)}
                className="text-gold text-sm font-semibold flex items-center gap-1 hover:opacity-80 transition"
              >
                {expandedCommittee === idx ? 'إخفاء الأعضاء' : 'عرض الأعضاء'}
              </button>
              {expandedCommittee === idx && (
                <div className="mt-4 pt-4 border-t border-[rgb(var(--border-color))]">
                  <p className="text-xs text-[rgb(var(--text-secondary))] mb-2">أعضاء اللجنة:</p>
                  <div className="flex flex-wrap gap-2">
                    {committee.members.map((member, i) => (
                      <span key={i} className="text-xs bg-gold/10 text-gold px-3 py-1 rounded-full">
                        {member}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </GlassCard>
          ))}
        </div>
      </div>
    </div>
  );
}