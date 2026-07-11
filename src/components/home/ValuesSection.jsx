// src/components/home/ValuesSection.jsx
import React, { useEffect, useRef, useState } from 'react';
import { Shield, Heart, Users, Leaf, Sparkles } from 'lucide-react';
import GlassCard from '../common/GlassCard';

const ValuesSection = () => {
  const sectionRef = useRef(null);
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const values = [
    { 
      icon: Heart, 
      title: 'التعاون', 
      description: 'نعمل معاً لتحقيق الأهداف المشتركة وخدمة المجتمع',
      gradient: 'from-rose-500/20 to-gold/10',
    },
    { 
      icon: Users, 
      title: 'التكافل', 
      description: 'يداً بيد لدعم الأسر المحتاجة وتعزيز التضامن المجتمعي',
      gradient: 'from-blue-500/20 to-gold/10',
    },
    { 
      icon: Shield, 
      title: 'الشفافية', 
      description: 'نعمل بنزاهة ووضوح تام في جميع إجراءاتنا ومعاملاتنا',
      gradient: 'from-emerald-500/20 to-gold/10',
    },
    { 
      icon: Leaf, 
      title: 'الاستدامة', 
      description: 'الحفاظ على البيئة والموارد لبناء مستقبل أفضل', // تم تصحيح الجملة لتكون سطر واحد
      gradient: 'from-amber-500/20 to-gold/10',
    },
  ];

  useEffect(() => {
    const animateValues = async () => {
      const { gsap } = await import('gsap');
      
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const cards = document.querySelectorAll('.value-card');
              gsap.fromTo(cards,
                { 
                  scale: 0.8,
                  opacity: 0,
                  y: 50
                },
                { 
                  scale: 1,
                  opacity: 1,
                  y: 0,
                  duration: 0.6,
                  stagger: 0.15,
                  ease: "back.out(0.8)"
                }
              );
              observer.disconnect();
            }
          });
        },
        { threshold: 0.2 }
      );

      if (sectionRef.current) observer.observe(sectionRef.current);
      return () => observer.disconnect();
    };
    
    animateValues();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gold/5 rounded-full blur-[100px] animate-pulse-slow"></div>
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gold/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gold/10 rounded-full blur-3xl animate-float animation-delay-2000"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        
        <div className="text-center mb-16">
          <span className="section-badge inline-flex items-center gap-2">
            <Sparkles className="w-3 h-3" />
            قيمنا الجوهرية
          </span>
          <h2 className="section-title">
            القيم التي <span>نؤمن بها</span>
          </h2>
          <p className="section-subtitle">
            مبادئ راسخة تقود مسيرتنا نحو التميز والعطاء المستدام
          </p>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mt-6"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => (
            <div
              key={value.title}
              className="value-card opacity-0"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <GlassCard 
                className={`p-8 text-center relative overflow-hidden transition-all duration-500 cursor-pointer h-full flex flex-col items-center
                  ${hoveredIndex === index ? 'scale-105 shadow-2xl shadow-gold/20 border-gold/40' : 'hover:scale-105 hover:shadow-2xl hover:shadow-gold/20'}
                `}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${value.gradient} transition-opacity duration-500 ${
                  hoveredIndex === index ? 'opacity-100' : 'opacity-0'
                }`}></div>
                
                <div className="relative z-10 flex flex-col items-center">
                  <div className="w-20 h-20 mx-auto mb-5 relative">
                    <div className={`absolute inset-0 bg-gold/20 rounded-full transition-all duration-500 ${
                      hoveredIndex === index ? 'animate-ping opacity-100' : 'opacity-0'
                    }`}></div>
                    <div className={`relative w-full h-full rounded-full bg-gradient-to-br from-gold/10 to-transparent flex items-center justify-center transition-all duration-500 ${
                      hoveredIndex === index ? 'scale-110' : ''
                    }`}>
                      <value.icon className={`w-8 h-8 text-gold transition-transform duration-300 ${
                        hoveredIndex === index ? 'scale-110' : ''
                      }`} />
                    </div>
                  </div>
                  
                  <h3 className={`text-xl font-bold text-[rgb(var(--text-primary))] mb-3 transition-colors duration-300 ${
                    hoveredIndex === index ? 'text-gold' : ''
                  }`}>
                    {value.title}
                  </h3>
                  
                  <div className={`w-12 h-0.5 bg-gold/50 mx-auto mb-3 transition-all duration-500 ${
                    hoveredIndex === index ? 'w-24' : ''
                  }`}></div>
                  
                  <p className={`text-[rgb(var(--text-secondary))] text-sm leading-relaxed transition-colors duration-300 text-center ${
                    hoveredIndex === index ? 'text-[rgb(var(--text-primary))]' : ''
                  }`}>
                    {value.description}
                  </p>
                </div>
                
                <div className={`absolute -top-2 -right-2 w-8 h-8 border-t-2 border-r-2 border-gold/30 rounded-tr-2xl transition-all duration-300 ${
                  hoveredIndex === index ? 'opacity-100' : 'opacity-0'
                }`}></div>
                <div className={`absolute -bottom-2 -left-2 w-8 h-8 border-b-2 border-l-2 border-gold/30 rounded-bl-2xl transition-all duration-300 ${
                  hoveredIndex === index ? 'opacity-100' : 'opacity-0'
                }`}></div>
              </GlassCard>
            </div>
          ))}
        </div>

        <div className="flex justify-center gap-2 mt-12">
          {[...Array(5)].map((_, i) => (
            <div 
              key={i} 
              className="w-1.5 h-1.5 rounded-full bg-gold/30 animate-pulse"
              style={{ animationDelay: `${i * 0.2}s` }}
            ></div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ValuesSection;