// src/components/about/Policies.jsx
import React, { useEffect, useRef, useState } from 'react';
import { Shield, FileText, CheckCircle, Download, ExternalLink, Sparkles } from 'lucide-react';
import GlassCard from '../common/GlassCard';

export default function Policies() {
  const sectionRef = useRef(null);
  const [expandedPolicy, setExpandedPolicy] = useState(null);

  useEffect(() => {
    const animatePage = async () => {
      const { gsap } = await import('gsap');
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              gsap.fromTo('.policy-card',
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

  const policies = [
    { 
      title: 'سياسة المالية والمحاسبية',
      description: 'تنظم هذه السياسة الإجراءات المالية والمحاسبية للجمعية بما يضمن الشفافية والامتثال للمعايير.',
      details: ['إعداد الميزانية السنوية', 'إجراءات الصرف والتحصيل', 'التقارير المالية الدورية', 'مراجعة الحسابات الخارجية'],
      pdfLink: '#'
    },
    { 
      title: 'سياسة الإبلاغ عن المخالفات',
      description: 'توفر آلية آمنة للإبلاغ عن المخالفات مع حماية مقدمي البلاغات.',
      details: ['قنوات الإبلاغ المتاحة', 'إجراءات التحقيق', 'حماية المبلغين', 'سرية المعلومات'],
      pdfLink: '#'
    },
    { 
      title: 'سياسة الاحتفاظ بالوثائق',
      description: 'تحدد مدة الاحتفاظ بالوثائق وآليات التخلص الآمن منها.',
      details: ['تصنيف الوثائق', 'فترات الاحتفاظ', 'آليات الأرشفة', 'إجراءات الإتلاف'],
      pdfLink: '#'
    },
    { 
      title: 'سياسة مكافحة غسل الأموال',
      description: 'تلتزم الجمعية بمكافحة عمليات غسل الأموال وتمويل الإرهاب.',
      details: ['إجراءات العناية الواجبة', 'الإبلاغ عن الأنشطة المشبوهة', 'تدريب الموظفين', 'الامتثال للأنظمة'],
      pdfLink: '#'
    },
    { 
      title: 'سياسة التعامل مع الشركاء',
      description: 'تنظم العلاقة مع الشركاء والأطراف الثالثة لضمان النزاهة والشفافية.',
      details: ['معايير اختيار الشركاء', 'الاتفاقيات والتعاقدات', 'تقييم الأداء', 'آليات حل النزاعات'],
      pdfLink: '#'
    },
    { 
      title: 'سياسة الخصوصية وحماية البيانات',
      description: 'تحدد كيفية جمع واستخدام وحماية البيانات الشخصية للمستفيدين والمتطوعين.',
      details: ['نوعية البيانات المجمعة', 'آليات الحماية', 'حقوق أصحاب البيانات', 'مدة الاحتفاظ'],
      pdfLink: '#'
    },
  ];

  return (
    <div ref={sectionRef} className="pt-32 pb-20 px-4 min-h-screen relative overflow-hidden">
      <div className="container mx-auto max-w-6xl relative z-10">
        
        <div className="text-center mb-12">
          <span className="section-badge inline-flex items-center gap-2">
            <Shield className="w-3 h-3" />
            الحوكمة والشفافية
          </span>
          <h1 className="section-title">
            سياسات <span>أثاثي</span>
          </h1>
          <p className="section-subtitle">
            نلتزم بأعلى معايير الشفافية والحوكمة لضمان تقديم خدماتنا بنزاهة ومسؤولية
          </p>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mt-6"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {policies.map((policy, idx) => (
            <div key={idx} className="policy-card opacity-0">
              <GlassCard className="p-6 hover:border-gold/30 transition-all duration-500 h-full flex flex-col">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center">
                    <FileText className="w-5 h-5 text-gold" />
                  </div>
                  <h3 className="text-lg font-bold text-[rgb(var(--text-primary))]">{policy.title}</h3>
                </div>
                <p className="text-[rgb(var(--text-secondary))] text-sm leading-relaxed mb-4 flex-1">
                  {policy.description}
                </p>
                <button 
                  onClick={() => setExpandedPolicy(expandedPolicy === idx ? null : idx)}
                  className="text-gold text-sm font-semibold flex items-center gap-1 hover:opacity-80 transition self-start mb-3"
                >
                  {expandedPolicy === idx ? 'إخفاء التفاصيل' : 'عرض التفاصيل'}
                </button>
                {expandedPolicy === idx && (
                  <div className="mt-2 pt-3 border-t border-[rgb(var(--border-color))] animate-fadeInUp">
                    <ul className="space-y-2 mb-4">
                      {policy.details.map((detail, i) => (
                        <li key={i} className="text-xs text-[rgb(var(--text-secondary))] flex items-center gap-2">
                          <CheckCircle className="w-3 h-3 text-gold" />
                          {detail}
                        </li>
                      ))}
                    </ul>
                    <a 
                      href={policy.pdfLink}
                      className="inline-flex items-center gap-2 text-gold text-sm hover:opacity-80 transition"
                    >
                      <Download className="w-4 h-4" />
                      تحميل السياسة
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                )}
              </GlassCard>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <p className="text-xs text-[rgb(var(--text-secondary))]">
            يتم تحديث السياسات بشكل دوري بما يتوافق مع الأنظمة والتشريعات الصادرة من الجهات المختصة
          </p>
        </div>
      </div>
    </div>
  );
}