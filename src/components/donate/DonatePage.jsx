// src/components/donate/DonatePage.jsx
import React, { useState, useEffect, useRef } from 'react';
import { Copy, Check, Building2, Landmark, Sparkles, CreditCard, Shield } from 'lucide-react';
import GlassCard from '../common/GlassCard';

export default function DonatePage() {
  const [copiedBank, setCopiedBank] = useState(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    const animatePage = async () => {
      const { gsap } = await import('gsap');
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              gsap.fromTo('.donate-card',
                { y: 50, opacity: 0 },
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
    animatePage();
  }, []);

  const copyToClipboard = (text, bankName) => {
    navigator.clipboard.writeText(text);
    setCopiedBank(bankName);
    setTimeout(() => setCopiedBank(null), 2000);
  };

  const bankAccounts = [
    {
      name: 'البنك السعودي الفرنسي',
      logo: 'https://athathy.sa/wp-content/uploads/2025/08/شعار-الفرنسي-300x150.png',
      iban: 'SA82550000000R0944800211',
      icon: Building2,
    },
    {
      name: 'مصرف الراجحي',
      logo: 'https://athathy.sa/wp-content/uploads/2025/08/شعار-مصرف-الراجحي-2-300x300.png',
      iban: 'SA8180000501608011177122',
      icon: Landmark,
    },
  ];

  return (
    <div ref={sectionRef} className="pt-32 pb-20 px-4 min-h-screen relative overflow-hidden">
      <div className="container mx-auto max-w-5xl relative z-10">
        
        <div className="text-center mb-12">
          <span className="section-badge inline-flex items-center gap-2">
            <Sparkles className="w-3 h-3" />
            دعم مستمر
          </span>
          <h1 className="section-title">
            الحسابات <span>البنكية للتبرع</span>
          </h1>
          <p className="section-subtitle">
            يمكنكم دعم مسيرتنا في خدمة المجتمع من خلال التحويل البنكي المباشر إلى حساباتنا المعتمدة
          </p>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mt-6"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {bankAccounts.map((account, idx) => (
            <div key={idx} className="donate-card opacity-0">
              <GlassCard className="p-8 text-center hover:border-gold/40 transition-all duration-500 group h-full flex flex-col items-center justify-between">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-gold/10 to-transparent flex items-center justify-center mb-6 group-hover:scale-110 transition-all duration-300">
                  <img src={account.logo} alt={account.name} className="h-16 object-contain" />
                </div>
                <h3 className="text-xl font-bold text-[rgb(var(--text-primary))] mb-2">{account.name}</h3>
                <div className="w-16 h-0.5 bg-gold/50 mx-auto mb-6"></div>
                <div className="bg-[rgb(var(--bg-primary))] rounded-xl p-4 w-full mb-6 border border-[rgb(var(--border-color))] group-hover:border-gold/40 transition-all">
                  <p className="text-[rgb(var(--text-secondary))] text-xs mb-2">(IBAN)</p>
                  <p className="text-gold font-mono text-sm md:text-base break-all font-bold">{account.iban}</p>
                </div>
                <button
                  onClick={() => copyToClipboard(account.iban, account.name)}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-gold/10 to-transparent border border-gold/30 text-gold font-bold hover:bg-gold hover:text-[#1E1611] transition-all duration-300 flex items-center justify-center gap-2 group-hover:shadow-lg group-hover:shadow-gold/20"
                >
                  {copiedBank === account.name ? (
                    <>
                      <Check className="w-4 h-4" /> تم النسخ 
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" /> نسخ 
                    </>
                  )}
                </button>
              </GlassCard>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <GlassCard className="p-4 inline-block">
            <div className="flex items-center gap-3 text-[rgb(var(--text-secondary))] text-sm">
              <Shield className="w-4 h-4 text-gold" />
              <span>جميع الحسابات البنكية معتمدة من الجهات المختصة</span>
            </div>
          </GlassCard>
        </div>

        <div className="text-center mt-8">
          <p className="text-xs text-[rgb(var(--text-secondary))]">
            بعد التحويل، يرجى إرسال إشعار على الواتساب: <span className="text-gold font-bold">+966 55 548 6866</span>
          </p>
        </div>
      </div>
    </div>
  );
}