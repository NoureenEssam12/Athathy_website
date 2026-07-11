// src/components/home/ProgramsSection.jsx
import React, { useEffect, useRef, useState } from 'react';
import { Recycle, GraduationCap, Megaphone, ThermometerSnowflake, ChevronDown, Sparkles } from 'lucide-react';
import GlassCard from '../common/GlassCard';

const ProgramsSection = () => {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);
  const [expandedIndex, setExpandedIndex] = useState(null);

  useEffect(() => {
    const animatePrograms = async () => {
      const { gsap } = await import('gsap');
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              gsap.fromTo(cardsRef.current,
                { y: 50, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.7, stagger: 0.12, ease: 'power4.out' }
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
    
    animatePrograms();
  }, []);

  const programs = [
    {
      icon: Recycle,
      title: 'برنامج إعادة التدوير',
      description: 'نقوم بجمع الأثاث المستعمل وإعادة تأهيله وتوزيعه على الأسر المحتاجة بشكل احترافي يحفظ كرامتهم.',
      details: ['فرز الأثاث الوارد من المتبرعين جدولة الاستلام الفوري', 'إعادة صيانة وتأهيل وتنجيد احترافي', 'توزيع مخصص حسب دراسة حالة المستحقين'],
      stats: '+15,000 قطعة تم تدويرها'
    },
    {
      icon: GraduationCap,
      title: 'تدريب وتطوير الكفاءات',
      description: 'تمكين وبناء الكفاءات السعودية الشابة لولوج سوق العمل بقوة في قطاع الحرف اليدوية الحديثة.',
      details: ['ورش عمل ودورات نجارة وتدوير متقدمة', 'شهادات معتمدة بالتعاون مع جهات حكومية', 'ربط الخريجين المتميزين بفرص عمل مباشرة'],
      stats: '+500 متدرب تم تأهيلهم'
    },
    {
      icon: Megaphone,
      title: 'التوعية المجتمعية',
      description: 'نشر الوعي حول الاستهلاك المستدام وأهمية الحد من الهدر البيئي والتلوث البصري.',
      details: ['حملات توعوية رقمية وميدانية مكثفة', 'ندوات تفاعلية في المدارس والجامعات', 'إنتاج محتوى مرئي وتثقيفي دوري'],
      stats: '+50,000 مستفيد من الحملات'
    },
    {
      icon: ThermometerSnowflake,
      title: 'برنامج كسوة الشتاء',
      description: 'حملة موسمية تهدف إلى تجميع وتوزيع الملابس الشتوية والبطانيات للأسر الأشد حاجة في المناطق الباردة.',
      details: ['استقبال الملابس وفرزها بجودة عالية', 'غسيل وتعقيم وتغليف بمستوى المصانع', 'توزيع جغرافي منظم قبل دخول المربعانية'],
      stats: '+10,000 كسوة شتوية'
    }
  ];

  return (
    <section ref={sectionRef} className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        
        {/* العنوان الموحد */}
        <div className="text-center mb-16">
          <span className="section-badge">
            <Sparkles className="w-3 h-3 inline ml-1" />
            محاور عملنا
          </span>
          <h2 className="section-title">
            برامجنا <span>الاستراتيجية</span>
          </h2>
          <p className="section-subtitle">
            مبادرات متكاملة نصنع من خلالها الأثر المستدام للمجتمع والبيئة على حد سواء.
          </p>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mt-6"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {programs.map((program, index) => {
            const isExpanded = expandedIndex === index;
            return (
              <div
                key={program.title}
                ref={el => cardsRef.current[index] = el}
                className="h-full"
              >
                <GlassCard 
                  className={`p-6 flex flex-col h-full justify-between transition-all duration-300 hover:border-gold/20 group text-right ${
                    isExpanded ? 'ring-1 ring-gold bg-gradient-to-br from-gold/5 to-transparent' : ''
                  }`}
                >
                  <div>
                    {/* الأيقونة */}
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-gold/10 to-amber-500/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-all duration-300">
                      <program.icon className="w-6 h-6 text-gold" />
                    </div>
                    
                    <h3 className="text-xl font-bold text-[rgb(var(--text-primary))] mb-3 group-hover:text-gold transition-colors">
                      {program.title}
                    </h3>
                    
                    <p className="text-[rgb(var(--text-secondary))] text-sm leading-relaxed mb-4">
                      {program.description}
                    </p>

                    {/* إحصائية سريعة */}
                    <div className="inline-flex items-center gap-1 bg-gold/10 rounded-full px-3 py-1 mb-4">
                      <Sparkles className="w-3 h-3 text-gold" />
                      <span className="text-gold text-xs font-bold">{program.stats}</span>
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t border-[rgb(var(--border-color))]">
                    <button
                      onClick={() => setExpandedIndex(isExpanded ? null : index)}
                      className="w-full flex items-center justify-between text-xs text-gold font-bold tracking-wider hover:opacity-80 transition-opacity"
                    >
                      <span>{isExpanded ? 'إغلاق التفاصيل' : 'استكشاف المحاور'}</span>
                      <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`} />
                    </button>

                    <div className={`transition-all duration-300 overflow-hidden ${isExpanded ? 'max-h-60 opacity-100 mt-4' : 'max-h-0 opacity-0'}`}>
                      <ul className="space-y-2 text-xs text-[rgb(var(--text-secondary))] list-disc list-inside pr-2">
                        {program.details.map((detail, idx) => (
                          <li key={idx} className="leading-relaxed hover:text-gold transition-colors">{detail}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </GlassCard>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ProgramsSection;