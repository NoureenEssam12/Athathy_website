// src/components/programs/OthersNeedIt.jsx
import React, { useEffect, useRef, useState } from 'react';
import { Gift, Users, CheckCircle, Sparkles, Truck, Heart, Clock, MapPin } from 'lucide-react';
import GlassCard from '../common/GlassCard';
import { Link } from 'react-router-dom';

export default function OthersNeedIt() {
  const sectionRef = useRef(null);
  const [showDonateForm, setShowDonateForm] = useState(false);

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

  const features = [
    { icon: Truck, title: 'استلام التبرعات', desc: 'خدمة توصيل مجانية لاستلام التبرعات من منزلك' },
    { icon: Heart, title: 'توزيع عادل', desc: 'نضمن وصول المساعدات لمستحقيها بشفافية' },
    { icon: Clock, title: 'سرعة الإنجاز', desc: 'ننهي إجراءات التبرع والتوزيع خلال 48 ساعة' },
    { icon: MapPin, title: 'تغطية شاملة', desc: 'خدماتنا تشمل جميع أحياء الرياض' },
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
            غيرك <span>يحتاجه</span>
          </h1>
          <p className="section-subtitle">
            ما لا تحتاجه قد يكون حلم شخص آخر. شارك في إسعاد الآخرين بتبرعك
          </p>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mt-6"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="program-card opacity-0">
            <GlassCard className="p-8 h-full">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-gold/10 to-transparent flex items-center justify-center mb-6">
                <Gift className="w-8 h-8 text-gold" />
              </div>
              <h2 className="text-2xl font-bold text-[rgb(var(--text-primary))] mb-4">عن المبادرة</h2>
              <p className="text-[rgb(var(--text-secondary))] leading-relaxed">
                "غيرك يحتاجه" هي مبادرة خيرية تهدف إلى جمع وتوزيع الملابس والأثاث المستعمل بحالة جيدة،
                لإعادة استخدامها وتوفيرها للعائلات والأفراد المحتاجين. نحن نؤمن بأن كل قطعة لا تحتاجها
                قد تكون حلاً لمشكلة شخص آخر.
              </p>
            </GlassCard>
          </div>

          <div className="program-card opacity-0">
            <GlassCard className="p-8 h-full">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-gold/10 to-transparent flex items-center justify-center mb-6">
                <Users className="w-8 h-8 text-gold" />
              </div>
              <h2 className="text-2xl font-bold text-[rgb(var(--text-primary))] mb-4">الأثر المتوقع</h2>
              <ul className="space-y-3">
                <li className="flex items-center gap-3 text-[rgb(var(--text-secondary))]">
                  <CheckCircle className="w-5 h-5 text-gold" />
                  <span>توزيع +10,000 قطعة سنوياً</span>
                </li>
                <li className="flex items-center gap-3 text-[rgb(var(--text-secondary))]">
                  <CheckCircle className="w-5 h-5 text-gold" />
                  <span>استفادة +2,500 أسرة محتاجة</span>
                </li>
                <li className="flex items-center gap-3 text-[rgb(var(--text-secondary))]">
                  <CheckCircle className="w-5 h-5 text-gold" />
                  <span>تقليل الهدر البيئي بنسبة 40%</span>
                </li>
              </ul>
            </GlassCard>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {features.map((feature, idx) => (
            <div key={idx} className="program-card opacity-0">
              <GlassCard className="p-6 text-center h-full">
                <feature.icon className="w-8 h-8 text-gold mx-auto mb-3" />
                <h3 className="font-bold text-[rgb(var(--text-primary))] mb-2">{feature.title}</h3>
                <p className="text-sm text-[rgb(var(--text-secondary))]">{feature.desc}</p>
              </GlassCard>
            </div>
          ))}
        </div>

       
      </div>
    </div>
  );
}