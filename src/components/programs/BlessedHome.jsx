// src/components/programs/BlessedHome.jsx
import React, { useEffect, useRef } from 'react';
import { Home, Heart, Shield, Sparkles, Users, Award, Clock, CheckCircle } from 'lucide-react';
import GlassCard from '../common/GlassCard';

export default function BlessedHome() {
  const sectionRef = useRef(null);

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

  const services = [
    'تجهيز غرف النوم بجميع مستلزماتها',
    'تأثيث غرف المعيشة والصالات',
    'تجهيز المطابخ بالأدوات اللازمة',
    'توفير قطع الأثاث الأساسية والإكسسوارات',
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
            منزل <span>مبارك</span>
          </h1>
          <p className="section-subtitle">
            تأثيث منازل الأسر المستفيدة بالكامل لتوفير بيئة سكنية كريمة ومستقرة
          </p>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mt-6"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="program-card opacity-0">
            <GlassCard className="p-8 h-full">
              <Home className="w-12 h-12 text-gold mb-4" />
              <h2 className="text-2xl font-bold text-[rgb(var(--text-primary))] mb-4">نبذة عن المشروع</h2>
              <p className="text-[rgb(var(--text-secondary))] leading-relaxed">
                مشروع "منزل مبارك" هو مبادرة نوعية تهدف إلى توفير بيئة سكنية متكاملة وآمنة للأسر المستفيدة
                من برامج وزارة الإسكان. يقوم المشروع على تأثيث المنازل بالكامل بالأثاث والمستلزمات الأساسية،
                بما يضمن للأسرة الانتقال إلى مسكن جاهز للسكن الفوري.
              </p>
            </GlassCard>
          </div>

          <div className="program-card opacity-0">
            <GlassCard className="p-8 h-full">
              <Heart className="w-12 h-12 text-gold mb-4" />
              <h2 className="text-2xl font-bold text-[rgb(var(--text-primary))] mb-4">أهداف المشروع</h2>
              <ul className="space-y-3">
                <li className="flex items-center gap-3 text-[rgb(var(--text-secondary))]">
                  <CheckCircle className="w-5 h-5 text-gold" />
                  <span>تحقيق الاستقرار الأسري</span>
                </li>
                <li className="flex items-center gap-3 text-[rgb(var(--text-secondary))]">
                  <CheckCircle className="w-5 h-5 text-gold" />
                  <span>دعم الأسر المستفيدة من وزارة الإسكان</span>
                </li>
                <li className="flex items-center gap-3 text-[rgb(var(--text-secondary))]">
                  <CheckCircle className="w-5 h-5 text-gold" />
                  <span>تعزيز التكافل الاجتماعي</span>
                </li>
                <li className="flex items-center gap-3 text-[rgb(var(--text-secondary))]">
                  <CheckCircle className="w-5 h-5 text-gold" />
                  <span>رفع جودة الحياة للأسر</span>
                </li>
              </ul>
            </GlassCard>
          </div>
        </div>

        <div className="program-card opacity-0 mb-12">
          <GlassCard className="p-8">
            <h3 className="text-xl font-bold text-gold mb-6 text-center">الخدمات المقدمة</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {services.map((service, idx) => (
                <div key={idx} className="flex items-center gap-3 p-3 rounded-lg bg-gold/5">
                  <Shield className="w-4 h-4 text-gold" />
                  <span className="text-sm text-[rgb(var(--text-primary))]">{service}</span>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="program-card opacity-0">
            <GlassCard className="p-6 text-center">
              <Users className="w-8 h-8 text-gold mx-auto mb-3" />
              <p className="text-2xl font-bold text-gold">+500</p>
              <p className="text-sm text-[rgb(var(--text-secondary))]">أسرة تم تأثيثها</p>
            </GlassCard>
          </div>
          <div className="program-card opacity-0">
            <GlassCard className="p-6 text-center">
              <Award className="w-8 h-8 text-gold mx-auto mb-3" />
              <p className="text-2xl font-bold text-gold">100%</p>
              <p className="text-sm text-[rgb(var(--text-secondary))]">رضا المستفيدين</p>
            </GlassCard>
          </div>
          <div className="program-card opacity-0">
            <GlassCard className="p-6 text-center">
              <Clock className="w-8 h-8 text-gold mx-auto mb-3" />
              <p className="text-2xl font-bold text-gold">48 ساعة</p>
              <p className="text-sm text-[rgb(var(--text-secondary))]">وقت تجهيز المنزل</p>
            </GlassCard>
          </div>
        </div>
      </div>
    </div>
  );
}