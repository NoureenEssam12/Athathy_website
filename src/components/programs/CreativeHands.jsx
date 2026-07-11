// src/components/programs/CreativeHands.jsx
import React, { useEffect, useRef } from 'react';
import { Sparkles, Users, Award, TrendingUp, Heart, BookOpen, Briefcase, GraduationCap, HandHeart, Target, Leaf } from 'lucide-react';
import GlassCard from '../common/GlassCard';

export default function CreativeHands() {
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
              gsap.fromTo('.program-card-inner',
                { scale: 0.95, opacity: 0 },
                { scale: 1, opacity: 1, duration: 0.5, stagger: 0.15, delay: 0.3, ease: 'back.out(1)' }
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

  // بيانات البرامج والخدمات التفصيلية
  const programs = [
    { 
      icon: BookOpen, 
      title: 'ورش عمل تدريبية', 
      desc: 'ورش عمل متخصصة في الحرف اليدوية، إعادة تدوير الأثاث، وتقنيات التصنيع الحديثة.',
      color: 'from-blue-500/20',
      bgHover: 'hover:border-blue-500/50',
      skills: ['صناعة الأثاث', 'إعادة التدوير', 'فنون الخشب']
    },
    { 
      icon: Briefcase, 
      title: 'تأهيل لسوق العمل', 
      desc: 'برنامج متكامل لتأهيل الكفاءات الوطنية وربطها بفرص عمل مناسبة في قطاع الأثاث والتجزئة.',
      color: 'from-green-500/20',
      bgHover: 'hover:border-green-500/50',
      skills: ['مقابلات وهمية', 'كتابة السيرة', 'تطوير المهارات']
    },
    { 
      icon: Award, 
      title: 'شهادات معتمدة', 
      desc: 'شهادات مهنية معتمدة من المؤسسة العامة للتدريب التقني والمهني تزيد من فرصك الوظيفية.',
      color: 'from-amber-500/20',
      bgHover: 'hover:border-amber-500/50',
      skills: ['معتمدة محلياً', 'معترف بها دولياً', 'رفع الكفاءة المهنية']
    },
    { 
      icon: Heart, 
      title: 'دعم المشاريع الصغيرة', 
      desc: 'مساعدة في تأسيس وتطوير المشاريع الصغيرة والمتوسطة عبر استشارات متخصصة ودعم لوجستي.',
      color: 'from-purple-500/20',
      bgHover: 'hover:border-purple-500/50',
      skills: ['استشارات مجانية', 'تمويل أولي', 'تسويق إلكتروني']
    },
  ];

  // إحصائيات البرنامج
  const statistics = [
    { value: '+250', label: 'متدرب', icon: Users, color: 'text-blue-500' },
    { value: '+85%', label: 'نسبة التوظيف', icon: TrendingUp, color: 'text-green-500' },
    { value: '12+', label: 'ورشة تدريبية', icon: GraduationCap, color: 'text-amber-500' },
    { value: '15+', label: 'شريك تدريب', icon: HandHeart, color: 'text-purple-500' },
  ];

  // قصة النجاح
  const successStories = [
    { name: 'أمل الحربي', role: 'مصممة أثاث', image: 'https://randomuser.me/api/portraits/women/1.jpg' },
    { name: 'فهد العنزي', role: 'ريادي أعمال', image: 'https://randomuser.me/api/portraits/men/2.jpg' },
  ];

  return (
    <div ref={sectionRef} className="pt-32 pb-20 px-4 min-h-screen relative overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-30">
        <div className="absolute top-20 -left-10 w-72 h-72 bg-gold/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 -right-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-gradient-to-b from-transparent via-gold/5 to-transparent blur-2xl"></div>
      </div>

      <div className="container mx-auto max-w-6xl relative z-10">
        
        {/* الهيدر */}
        <div className="text-center mb-12">
          <span className="section-badge inline-flex items-center gap-2 bg-gold/10 backdrop-blur-sm px-4 py-2 rounded-full">
            <Sparkles className="w-4 h-4 text-gold" />
            برامج التمكين والتدريب
          </span>
          <h1 className="section-title mt-6">
            الأيادي <span className="text-gold relative inline-block">المبدعة
              <span className="absolute -bottom-2 left-0 w-full h-0.5 bg-gold/30 rounded-full"></span>
            </span>
          </h1>
          <p className="section-subtitle text-[rgb(var(--text-secondary))] max-w-2xl mx-auto">
            نؤمن بأن خير استثمار هو استثمار في الإنسان.. نصنع معاً جيلاً مبدعاً قادراً على بناء مستقبل صناعة الأثاث في المملكة.
          </p>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mt-6"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-20">
          {programs.map((program, idx) => (
            <div key={idx} className="program-card opacity-0">
              <GlassCard className={`p-8 h-full transition-all duration-500 border border-transparent ${program.bgHover} group`}>
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${program.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <program.icon className="w-8 h-8 text-gold" />
                </div>
                <h2 className="text-2xl font-bold text-[rgb(var(--text-primary))] mb-4">{program.title}</h2>
                <p className="text-[rgb(var(--text-secondary))] leading-relaxed mb-6">
                  {program.desc}
                </p>
                <div className="flex flex-wrap gap-2 mt-auto">
                  {program.skills.map((skill, i) => (
                    <span key={i} className="text-xs px-3 py-1 rounded-full bg-gold/10 text-gold border border-gold/20">
                      {skill}
                    </span>
                  ))}
                </div>
              </GlassCard>
            </div>
          ))}
        </div>

        {/* قسم الإحصائيات */}
        <div className="program-card opacity-0 mb-20">
          <GlassCard className="p-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {statistics.map((stat, idx) => (
                <div key={idx} className="text-center group">
                  <div className="w-16 h-16 mx-auto rounded-full bg-gold/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-all duration-300 group-hover:bg-gold/20">
                    <stat.icon className={`w-8 h-8 ${stat.color} group-hover:text-gold transition-colors`} />
                  </div>
                  <p className="text-3xl font-black text-gold">{stat.value}</p>
                  <p className="text-sm text-[rgb(var(--text-secondary))]">{stat.label}</p>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>

        {/* قسم قصص النجاح والرؤية */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* الرؤية */}
          <div className="program-card opacity-0">
            <GlassCard className="p-8 h-full text-right">
              <Target className="w-12 h-12 text-gold mb-4" />
              <h2 className="text-2xl font-bold text-[rgb(var(--text-primary))] mb-4">رؤيتنا المستقبلية</h2>
              <p className="text-[rgb(var(--text-secondary))] leading-relaxed mb-6">
                نطمح لأن نكون بيت الخبرة الأول في مجال تدريب وتأهيل الكفاءات الوطنية في صناعة الأثاث، 
                والمساهمة في توطين هذه الصناعة ورفع نسبة المحتوى المحلي، تماشياً مع رؤية المملكة 2030.
              </p>
              <div className="flex items-center gap-4 mt-4 pt-4 border-t border-gold/20">
                <Leaf className="w-6 h-6 text-green-500" />
                <span className="text-sm text-[rgb(var(--text-secondary))]">الاستدامة والابتكار</span>
              </div>
            </GlassCard>
          </div>

          <div className="program-card opacity-0">
            <GlassCard className="p-8 h-full">
              <Users className="w-12 h-12 text-gold mb-4" />
              <h2 className="text-2xl font-bold text-[rgb(var(--text-primary))] mb-4">قصص نجاح ملهمة</h2>
              <div className="space-y-4">
                {successStories.map((story, idx) => (
                  <div key={idx} className="flex items-center gap-4 p-3 rounded-xl bg-white/5 hover:bg-gold/10 transition-all duration-300">
                    <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center text-gold font-bold text-xl">
                      {story.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-bold text-[rgb(var(--text-primary))]">{story.name}</p>
                      <p className="text-sm text-gold">{story.role}</p>
                      <p className="text-xs text-[rgb(var(--text-secondary))]">استطاع تغيير مساره المهني بفضل برامجنا</p>
                    </div>
                  </div>
                ))}
                <button className="w-full mt-4 py-2 text-gold border border-gold/30 rounded-lg hover:bg-gold hover:text-black transition-all duration-300 text-sm font-bold">
                  + المزيد من النجاحات
                </button>
              </div>
            </GlassCard>
          </div>
        </div>

     
       

      </div>
    </div>
  );
}