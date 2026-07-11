// src/components/about/AboutPage.jsx
import React, { useEffect, useRef } from 'react';
import { Eye, MailOpen, Layers, Target, Shield, Users, Leaf, Award } from 'lucide-react';
import GlassCard from '../common/GlassCard';

export default function AboutPage() {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const animateAbout = async () => {
      const { gsap } = await import('gsap');
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              gsap.fromTo(cardsRef.current,
                { y: 40, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.6, stagger: 0.15, ease: 'power3.out' }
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
    animateAbout();
  }, []);

  const visionMission = [
    { icon: Eye, title: 'رؤيتنــــا', text: 'الالتزام بدعم الأسر الضمانية وتعزيز التنمية المستدامة والحفاظ على الموارد من خلال الشراكات المجتمعية', color: 'from-blue-500/20' },
    { icon: MailOpen, title: 'رسالتنـــا', text: 'إعادة استخدام الأثاث والأجهزة والملابس والاستفادة منها للحفاظ على البيئة خدمة لمجتمع متكافل بمقاييس عالمية', color: 'from-emerald-500/20' },
    { icon: Layers, title: 'أهدافنـا', text: 'تقديم المساعدات العينية، ابتكار طرق إبداعية لإعادة الاستخدام، توعية المجتمع، تأهيل المختصين، واستقبال فائض الأثاث.', color: 'from-amber-500/20' },
  ];

  const stats = [
    { icon: Shield, title: '+15K', desc: 'منزل تم تجهيزه' },
    { icon: Users, title: '50+', desc: 'متطوع ومختص' },
    { icon: Leaf, title: '100%', desc: 'استدامة' },
    { icon: Award, title: '10+', desc: 'شراكات استراتيجية' },
  ];

  return (
    <section ref={sectionRef} className="min-h-screen pt-32 pb-20 px-4 md:px-12 relative overflow-hidden">
      <div className="container mx-auto max-w-6xl relative z-10">
        
        {/* الهيدر */}
        <div className="text-center mb-16">
          <span className="section-badge">من نحن</span>
          <h2 className="section-title">
            عن <span>جمعية أثاثي</span>
          </h2>
          <p className="section-subtitle max-w-2xl">
            جمعية أهلية رائدة تعمل على دعم جهود الوزارة في الحد من الهدر، وتدريب وتطوير الكفاءات السعودية.
          </p>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mt-6"></div>
        </div>

        {/* النص التعريفي */}
        <div ref={el => cardsRef.current[0] = el} className="mb-16">
          <GlassCard className="p-8 md:p-10 text-center">
            <p className="text-[rgb(var(--text-secondary))] text-lg leading-relaxed">
              جمعية أثاثي هي جمعية أهلية تعمل يداً بيد لدعم جهود وزارة البلدية والإسكان في المملكة، بهدف الحد من الهدر في المواد المستعملة كالأثاث، الأجهزة الكهربائية، والملابس. نعمل بشراكة وثيقة مع كافة القطاعات لتقليص التلوث البصري والبيئي، وتدريب وتأهيل الكفاءات السعودية الشابة في مجال صناعة الأثاث المتطور وإعادة تدويره باحترافية عالمية.
            </p>
          </GlassCard>
        </div>

        {/* الرؤية والرسالة والأهداف */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {visionMission.map((item, idx) => (
            <div key={item.title} ref={el => cardsRef.current[idx + 1] = el}>
              <GlassCard className="p-6 text-right group hover:border-gold/30 transition-all duration-500 h-full flex flex-col items-start">
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${item.color} to-gold/10 flex items-center justify-center mb-5 group-hover:scale-110 transition-all duration-300`}>
                  <item.icon className="w-6 h-6 text-gold" />
                </div>
                <h3 className="text-xl font-bold text-[rgb(var(--text-primary))] mb-3 group-hover:text-gold transition-colors">
                  {item.title}
                </h3>
                <p className="text-[rgb(var(--text-secondary))] text-sm leading-relaxed">
                  {item.text}
                </p>
              </GlassCard>
            </div>
          ))}
        </div>

        {/* إحصائيات سريعة */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, idx) => (
            <div key={stat.title} ref={el => cardsRef.current[idx + 4] = el}>
              <GlassCard className="p-6 text-center hover:border-gold/30 transition-all duration-300">
                <stat.icon className="w-8 h-8 text-gold mx-auto mb-3" />
                <h4 className="text-2xl font-black text-gold">{stat.title}</h4>
                <p className="text-xs text-[rgb(var(--text-secondary))] font-bold">{stat.desc}</p>
              </GlassCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}