// src/components/about/AnnualReports.jsx
import React, { useEffect, useRef } from 'react';
import { FileText, Download, Calendar, TrendingUp, Award, Users, Home, Sparkles } from 'lucide-react';
import GlassCard from '../common/GlassCard';

export default function AnnualReports() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const animatePage = async () => {
      const { gsap } = await import('gsap');
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              gsap.fromTo('.report-card',
                { x: -40, opacity: 0 },
                { x: 0, opacity: 1, duration: 0.6, stagger: 0.15, ease: 'power3.out' }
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

  const reports = [
    { year: '2024', title: 'التقرير السنوي 2024', status: 'جديد', stats: { beneficiaries: 5200, homes: 2800, volunteers: 120, recycling: 92 } },
    { year: '2023', title: 'التقرير السنوي 2023', status: 'متاح', stats: { beneficiaries: 4800, homes: 2500, volunteers: 105, recycling: 90 } },
    { year: '2022', title: 'التقرير السنوي 2022', status: 'متاح', stats: { beneficiaries: 4200, homes: 2200, volunteers: 95, recycling: 88 } },
    { year: '2021', title: 'التقرير السنوي 2021', status: 'متاح', stats: { beneficiaries: 3500, homes: 1800, volunteers: 80, recycling: 85 } },
  ];

  return (
    <div ref={sectionRef} className="pt-32 pb-20 px-4 min-h-screen relative overflow-hidden">
      <div className="container mx-auto max-w-6xl relative z-10">
        
        <div className="text-center mb-12">
          <span className="section-badge inline-flex items-center gap-2">
            <FileText className="w-3 h-3" />
            الشفافية
          </span>
          <h1 className="section-title">
            التقارير <span>السنوية</span>
          </h1>
          <p className="section-subtitle">
            نؤمن بأهمية الشفافية، لذلك نقدم تقاريرنا السنوية بشفافية كاملة لإطلاعكم على إنجازاتنا
          </p>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mt-6"></div>
        </div>

        <div className="space-y-6">
          {reports.map((report, idx) => (
            <div key={report.year} className="report-card opacity-0">
              <GlassCard className="p-6 hover:border-gold/30 transition-all duration-500">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-xl bg-gold/10 flex items-center justify-center">
                      <Calendar className="w-8 h-8 text-gold" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-[rgb(var(--text-primary))]">{report.title}</h3>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs text-gold bg-gold/10 px-2 py-0.5 rounded-full">{report.status}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-6">
                    <div className="text-center">
                      <Users className="w-5 h-5 text-gold mx-auto mb-1" />
                      <p className="text-xs text-[rgb(var(--text-secondary))]">مستفيد</p>
                      <p className="text-lg font-bold text-gold">{report.stats.beneficiaries.toLocaleString()}</p>
                    </div>
                    <div className="text-center">
                      <Home className="w-5 h-5 text-gold mx-auto mb-1" />
                      <p className="text-xs text-[rgb(var(--text-secondary))]">منزل</p>
                      <p className="text-lg font-bold text-gold">{report.stats.homes.toLocaleString()}</p>
                    </div>
                    <div className="text-center">
                      <Award className="w-5 h-5 text-gold mx-auto mb-1" />
                      <p className="text-xs text-[rgb(var(--text-secondary))]">تدوير</p>
                      <p className="text-lg font-bold text-gold">{report.stats.recycling}%</p>
                    </div>
                  </div>
                  <a 
                    href="#" 
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gold/10 text-gold hover:bg-gold hover:text-[#1E1611] transition-all duration-300"
                  >
                    <Download className="w-4 h-4" />
                    تحميل PDF
                  </a>
                </div>
              </GlassCard>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <p className="text-xs text-[rgb(var(--text-secondary))]">
            لطلب تقارير سابقة، يرجى التواصل معنا عبر البريد الإلكتروني: <span className="text-gold">info@athathy.sa</span>
          </p>
        </div>
      </div>
    </div>
  );
}