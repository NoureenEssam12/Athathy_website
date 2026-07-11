// src/components/about/Founders.jsx
import React, { useEffect, useRef } from 'react';
import { Users, Sparkles } from 'lucide-react';
import GlassCard from '../common/GlassCard';

export default function Founders() {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const animatePage = async () => {
      const { gsap } = await import('gsap');
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              gsap.fromTo(cardsRef.current,
                { y: 40, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.6, stagger: 0.08, ease: 'power3.out' }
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

  const founders = [
    { name: 'امل عبدالعزيز ابراهيم العيسى', role: 'رئيس مجلس الإدارة' },
    { name: 'ابتسام عبدالرحمن ابراهيم الباحوث', role: 'نائب رئيس مجلس الإدارة' },
    { name: 'دلال فهد عبدالعزيز النويصر', role: 'عضو مؤسس' },
    { name: 'شادن عبدالرحمن ابراهيم الجماز', role: 'عضو مؤسس' },
    { name: 'شيخه منصور بن منيع الخليوي', role: 'عضو مؤسس' },
    { name: 'لطيفه حمد محمد بن سعيدان', role: 'عضو مؤسس' },
    { name: 'ليلى بنت عامر هاشم القحطاني', role: 'عضو مؤسس' },
    { name: 'مريم احمد عبدالله العيسى', role: 'عضو مؤسس' },
    { name: 'منال أبراهيم محمد سعيدان', role: 'عضو مؤسس' },
    { name: 'منيره عبدالرحمن محمد الربيعه', role: 'عضو مؤسس' },
    { name: 'مها عبدالرحمن صالح الوابل', role: 'عضو مؤسس' },
    { name: 'ندى بنت عبدالله بن عبدالكريم البواردي', role: 'عضو مؤسس' },
    { name: 'وداد محمد احمد الغامدي', role: 'عضو مؤسس' },
    { name: 'الجوهره عبدالعزيز حمد الجميح', role: 'عضو مؤسس' },
    { name: 'العنود عبدالله مهنا المهنا', role: 'عضو مؤسس' },
    { name: 'تركيه فارس محمد الفارس', role: 'عضو مؤسس' },
    { name: 'جميله عبدالله عبدالعزيز الحسيني', role: 'عضو مؤسس' },
    { name: 'ريم عبدالرحمن محمد الجعيثن', role: 'عضو مؤسس' },
    { name: 'ساره سعود عبدالعزيز المقبل', role: 'عضو مؤسس' },
    { name: 'ساره محمد صالح سلطان', role: 'عضو مؤسس' },
  ];

  return (
    <div ref={sectionRef} className="pt-32 pb-20 px-4 min-h-screen relative overflow-hidden">
      <div className="container mx-auto max-w-7xl relative z-10">
        
        <div className="text-center mb-12">
          <span className="section-badge inline-flex items-center gap-2">
            <Sparkles className="w-3 h-3" />
            من نحن
          </span>
          <h1 className="section-title">
            <span>المؤسسون</span>
          </h1>
          <p className="section-subtitle">
            نخبة من القيادات الوطنية التي أسست جمعية أثاثي لخدمة المجتمع
          </p>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mt-6"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {founders.map((founder, index) => (
            <div key={founder.name} ref={el => cardsRef.current[index] = el}>
              <GlassCard className="p-6 text-center hover:border-gold/40 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-gold/20 cursor-pointer h-full flex flex-col items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-gold/20 to-transparent flex items-center justify-center mb-4">
                  <Users className="w-8 h-8 text-gold" />
                </div>
                <h3 className="font-bold text-[rgb(var(--text-primary))] text-base mb-2">
                  {founder.name}
                </h3>
                <p className="text-gold text-sm font-semibold">{founder.role}</p>
                <div className="w-12 h-0.5 bg-gold/30 mx-auto mt-3"></div>
              </GlassCard>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}