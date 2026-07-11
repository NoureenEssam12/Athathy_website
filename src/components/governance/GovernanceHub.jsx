// src/components/governance/GovernanceHub.jsx
import React, { useEffect, useRef, useState } from 'react';
import { 
  Shield, FileText, BookOpen, ClipboardList, 
  Sparkles, Search, Filter, Calendar, Hash, Layers 
} from 'lucide-react';
import GlassCard from '../common/GlassCard';
import PoliciesList from './PoliciesList';
import RegulationsList from './RegulationsList';
import ProceduresList from './ProceduresList';

export default function GovernanceHub() {
  const sectionRef = useRef(null);
  const [activeTab, setActiveTab] = useState('policies');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const animatePage = async () => {
      const { gsap } = await import('gsap');
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              gsap.fromTo('.gov-card',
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

  const tabs = [
    { id: 'policies', label: 'السياسات', icon: FileText, count: 14 },
    { id: 'regulations', label: 'اللوائح', icon: BookOpen, count: 3 },
    { id: 'procedures', label: 'الأدلة والإجراءات', icon: ClipboardList, count: 6 },
  ];

  return (
    <div ref={sectionRef} className="pt-32 pb-20 px-4 min-h-screen relative overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-30">
        <div className="absolute top-20 -right-10 w-72 h-72 bg-gold/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 -left-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-700"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-gradient-to-b from-transparent via-gold/5 to-transparent blur-2xl"></div>
      </div>

      <div className="container mx-auto max-w-6xl relative z-10">
        
        <div className="text-center mb-12">
          <span className="section-badge inline-flex items-center gap-2 bg-gold/10 backdrop-blur-sm px-4 py-2 rounded-full">
            <Shield className="w-4 h-4 text-gold" />
            الشفافية والحوكمة
          </span>
          <h1 className="section-title mt-6">
            أدلة <span className="text-gold relative inline-block">الحوكمة
              <span className="absolute -bottom-2 left-0 w-full h-0.5 bg-gold/30 rounded-full"></span>
            </span>
          </h1>
          <p className="section-subtitle text-[rgb(var(--text-secondary))] max-w-2xl mx-auto">
            نؤمن بأهمية الشفافية والمساءلة، ولذا نضع بين يديك جميع سياساتنا ولوائحنا وإجراءاتنا
            لتكون دليلاً على التزامنا بأعلى معايير الحوكمة.
          </p>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mt-6"></div>
        </div>

        <div className="gov-card opacity-0 mb-8">
          <GlassCard className="p-4">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
              <div className="relative flex-1 w-full">
                <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gold" />
                <input
                  type="text"
                  placeholder="ابحث في السياسات واللوائح..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pr-10 pl-4 py-2 rounded-xl bg-white/5 border border-gold/20 focus:border-gold focus:outline-none transition-all text-[rgb(var(--text-primary))]"
                />
              </div>
              <div className="flex gap-2 flex-wrap justify-center">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-4 py-2 rounded-xl flex items-center gap-2 transition-all duration-300 ${
                      activeTab === tab.id
                        ? 'bg-gold text-black font-bold shadow-lg shadow-gold/20'
                        : 'bg-white/5 text-[rgb(var(--text-secondary))] hover:bg-gold/20 hover:text-gold'
                    }`}
                  >
                    <tab.icon className="w-4 h-4" />
                    <span>{tab.label}</span>
                    <span className={`text-xs px-1.5 py-0.5 rounded-full ${
                      activeTab === tab.id ? 'bg-black/20 text-black' : 'bg-gold/20 text-gold'
                    }`}>
                      {tab.count}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </GlassCard>
        </div>

        <div className="gov-card opacity-0">
          {activeTab === 'policies' && <PoliciesList searchTerm={searchTerm} />}
          {activeTab === 'regulations' && <RegulationsList searchTerm={searchTerm} />}
          {activeTab === 'procedures' && <ProceduresList searchTerm={searchTerm} />}
        </div>

        <div className="text-center mt-12 text-sm text-[rgb(var(--text-secondary))]">
          <div className="flex items-center justify-center gap-4 flex-wrap">
            <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> آخر تحديث: أكتوبر 2025</span>
            <span className="flex items-center gap-1"><Hash className="w-3 h-3" /> جميع المستندات بصيغة PDF</span>
            <span className="flex items-center gap-1"><Layers className="w-3 h-3" /> إجمالي المستندات: 23</span>
          </div>
        </div>
      </div>
    </div>
  );
}