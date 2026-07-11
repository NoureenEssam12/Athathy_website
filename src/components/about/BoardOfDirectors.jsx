// src/components/about/BoardOfDirectors.jsx
import React, { useEffect, useRef } from 'react';
import { Users, Award, Sparkles } from 'lucide-react';
import GlassCard from '../common/GlassCard';

export default function BoardOfDirectors() {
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

  const boardMembers = [
    { name: 'امل عبدالعزيز ابراهيم العيسى', position: 'رئيس مجلس الإدارة' },
    { name: 'ابتسام عبدالرحمن ابراهيم الباحوث', position: 'نائب رئيس مجلس الإدارة' },
    { name: 'دلال فهد عبدالعزيز النويصر', position: 'عضو مجلس إدارة' },
    { name: 'شادن عبدالرحمن ابراهيم الجماز', position: 'عضو مجلس إدارة' },
    { name: 'شيخه منصور بن منيع الخليوي', position: 'عضو مجلس إدارة' },
    { name: 'لطيفه حمد محمد بن سعيدان', position: 'عضو مجلس إدارة' },
    { name: 'ليلى بنت عامر هاشم القحطاني', position: 'عضو مجلس إدارة' },
    { name: 'مريم احمد عبدالله العيسى', position: 'عضو مجلس إدارة' },
    { name: 'منال أبراهيم محمد سعيدان', position: 'عضو مجلس إدارة' },
    { name: 'منيره عبدالرحمن محمد الربيعه', position: 'عضو مجلس إدارة' },
    { name: 'مها عبدالرحمن صالح الوابل', position: 'عضو مجلس إدارة' },
    { name: 'ندى بنت عبدالله بن عبدالكريم البواردي', position: 'عضو مجلس إدارة' },
    { name: 'وداد محمد احمد الغامدي', position: 'عضو مجلس إدارة' },
    { name: 'الجوهره عبدالعزيز حمد الجميح', position: 'عضو' },
    { name: 'العنود عبدالله مهنا المهنا', position: 'عضو' },
    { name: 'تركيه فارس محمد الفارس', position: 'عضو' },
    { name: 'جميله عبدالله عبدالعزيز الحسيني', position: 'عضو' },
    { name: 'ريم عبدالرحمن محمد الجعيثن', position: 'عضو' },
    { name: 'ساره سعود عبدالعزيز المقبل', position: 'عضو' },
    { name: 'ساره محمد صالح سلطان', position: 'عضو' },
  ];

  return (
    <div ref={sectionRef} className="pt-32 pb-20 px-4 min-h-screen relative overflow-hidden">
      <div className="container mx-auto max-w-7xl relative z-10">
        
        {/* العنوان */}
        <div className="text-center mb-12">
          <span className="section-badge inline-flex items-center gap-2">
            <Users className="w-3 h-3" />
            من نحن
          </span>
          <h1 className="section-title">
            مجلس <span>الإدارة</span>
          </h1>
          <p className="section-subtitle">
            نخبة من الكفاءات الوطنية المخلصة تقود مسيرة جمعية أثاثي نحو التميز والريادة
          </p>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mt-6"></div>
        </div>

        {/* البطاقات */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {boardMembers.map((member, index) => (
            <div key={member.name} ref={el => cardsRef.current[index] = el}>
              <GlassCard className="p-6 text-center hover:border-gold/40 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-gold/20 cursor-pointer h-full flex flex-col items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-gold/20 to-transparent flex items-center justify-center mb-4">
                  <Users className="w-8 h-8 text-gold" />
                </div>
                <h3 className="font-bold text-[rgb(var(--text-primary))] text-base mb-2 group-hover:text-gold transition-colors">
                  {member.name}
                </h3>
                <p className="text-gold text-sm font-semibold">{member.position}</p>
                <div className="w-12 h-0.5 bg-gold/30 mx-auto mt-3"></div>
              </GlassCard>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}