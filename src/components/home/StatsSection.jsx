// src/components/home/StatsSection.jsx
import React, { useEffect, useRef } from 'react';
import { Users, Home, Heart, Recycle } from 'lucide-react';
import GlassCard from '../common/GlassCard';

const StatsSection = () => {
  const sectionRef = useRef(null);
  const statsRef = useRef([]);
  const numbersRef = useRef([]);

  useEffect(() => {
    const animateStats = async () => {
      const { gsap } = await import('gsap');
      
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              // ظهور الكروت
              gsap.fromTo(statsRef.current,
                { y: 60, opacity: 0, scale: 0.95 },
                { y: 0, opacity: 1, scale: 1, duration: 0.8, stagger: 0.15, ease: 'power4.out' }
              );

              // عداد الأرقام
              numbersRef.current.forEach((numEl) => {
                if (!numEl) return;
                const targetValue = parseInt(numEl.getAttribute('data-target'), 10);
                
                gsap.fromTo(numEl, 
                  { textContent: 0 },
                  {
                    textContent: targetValue,
                    duration: 2,
                    ease: 'power2.out',
                    snap: { textContent: 1 },
                    modifiers: {
                      textContent: (value) => Math.floor(value).toLocaleString(),
                    }
                  }
                );
              });

              observer.disconnect();
            }
          });
        },
        { threshold: 0.2 }
      );

      if (sectionRef.current) observer.observe(sectionRef.current);
      return () => observer.disconnect();
    };
    
    animateStats();
  }, []);

  const stats = [
    { icon: Users, target: 15000, suffix: '+', label: 'مستفيد تم دعمه', color: 'from-amber-500/20 to-gold/10' },
    { icon: Home, target: 8500, suffix: '+', label: 'منزل تم تجهيزه بالكامل', color: 'from-amber-500/20 to-gold/10' },
    { icon: Heart, target: 3400, suffix: '+', label: 'متبرع ومساهم دائم', color: 'from-amber-500/20 to-gold/10' },
    { icon: Recycle, target: 95, suffix: '%', label: 'نسبة إعادة تدوير الأثاث', color: 'from-amber-500/20 to-gold/10' },
  ];

  return (
    <section ref={sectionRef} className="py-24 relative overflow-hidden border-t border-b border-[rgb(var(--border-color))]">
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-gold/5 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-96 h-96 bg-amber-600/[0.03] rounded-full blur-[120px] pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        
        <div className="text-center mb-16">
          <span className="section-badge">حصاد العطاء</span>
          <h2 className="section-title">
            أثاثي في <span>أرقام</span>
          </h2>
          <p className="section-subtitle">
            أرقام حقيقية تترجم ثقتكم ودعمكم المستمر لمسيرتنا البيئية والمجتمعية.
          </p>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mt-6"></div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              ref={el => statsRef.current[index] = el}
              className="h-full"
            >
              <GlassCard 
                className="p-8 flex flex-col items-center justify-center text-center hover:border-gold/30 transition-all duration-500 group relative overflow-hidden h-full rounded-2xl shadow-xl"
              >
                <div className="absolute -inset-px bg-gradient-to-b from-gold/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"></div>

                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-gold/10 to-amber-500/5 flex items-center justify-center mb-5 transition-all duration-500 group-hover:scale-110 group-hover:rotate-3 relative z-10">
                  <stat.icon className="w-6 h-6 text-gold" />
                </div>
                
                <div className="flex items-baseline justify-center font-black text-4xl md:text-5xl mb-2 relative z-10">
                  <span
                    ref={el => numbersRef.current[index] = el}
                    data-target={stat.target}
                    className="bg-gradient-to-r from-gold to-amber-300 bg-clip-text text-transparent font-mono"
                  >
                    0
                  </span>
                  <span className="text-gold mr-0.5">{stat.suffix}</span>
                </div>
                
                <p className="text-[rgb(var(--text-secondary))] text-sm font-bold opacity-90 relative z-10 group-hover:text-[rgb(var(--text-primary))] transition-colors duration-300">
                  {stat.label}
                </p>
              </GlassCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;