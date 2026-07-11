// src/components/contact/ContactPage.jsx
import React, { useEffect, useRef, useState } from 'react';
import { Phone, Mail, MapPin, Clock, Sparkles, Send, CheckCircle } from 'lucide-react';
import GlassCard from '../common/GlassCard';

export default function ContactPage() {
  const sectionRef = useRef(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    const animatePage = async () => {
      const { gsap } = await import('gsap');
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              gsap.fromTo('.contact-card',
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

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      alert('شكراً لتواصلك معنا. سيقوم فريق جمعية أثاثي بالرد عليك خلال 24 ساعة.');
      setFormData({ name: '', email: '', phone: '', message: '' });
      setIsSubmitted(false);
    }, 500);
  };

  const contacts = [
    { label: 'الإدارة التنفيذية', number: '0555412766', icon: Phone, delay: 0 },
    { label: 'الإدارة المالية', number: '0555198266', icon: Phone, delay: 0.1 },
    { label: 'العلاقات العامة والتطوع', number: '0555486866', icon: Phone, delay: 0.2 },
  ];

  const info = [
    { label: 'البريد الإلكتروني', value: 'Athathy2024@gmail.com', icon: Mail },
    { label: 'ساعات العمل', value: 'الأحد - الخميس: 9ص - 6م', icon: Clock },
    { label: 'المقر الرئيسي', value: 'الرياض، المملكة العربية السعودية', icon: MapPin },
  ];

  return (
    <div ref={sectionRef} className="pt-32 pb-20 px-4 min-h-screen relative overflow-hidden">
      <div className="container mx-auto max-w-6xl relative z-10">
        
        <div className="text-center mb-12">
          <span className="section-badge inline-flex items-center gap-2">
            <Sparkles className="w-3 h-3" />
            تواصل معنا
          </span>
          <h1 className="section-title">
            يسعدنا <span>سماع صوتك</span>
          </h1>
          <p className="section-subtitle">
            فريقنا جاهز للرد على استفساراتكم على مدار الساعة
          </p>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mt-6"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          
          {/* أرقام الاتصال والمعلومات */}
          <div>
            <h3 className="text-gold text-xl font-bold mb-6 text-center lg:text-right">أرقام التواصل المباشر</h3>
            <div className="space-y-4 mb-8">
              {contacts.map((contact, idx) => (
                <div key={idx} className="contact-card opacity-0">
                  <GlassCard className="p-5 flex items-center justify-between group hover:border-gold/30 transition-all duration-500">
                    <a href={`tel:${contact.number}`} className="flex items-center gap-4 flex-1">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gold/10 to-transparent flex items-center justify-center group-hover:scale-110 transition-all">
                        <contact.icon className="w-5 h-5 text-gold" />
                      </div>
                      <div className="flex-1">
                        <p className="text-xs text-[rgb(var(--text-secondary))]">{contact.label}</p>
                        <p className="text-lg font-bold text-[rgb(var(--text-primary))] group-hover:text-gold transition-colors">{contact.number}</p>
                      </div>
                    </a>
                  </GlassCard>
                </div>
              ))}
            </div>

            <h3 className="text-gold text-xl font-bold mb-6 text-center lg:text-right">معلومات التواصل</h3>
            <div className="space-y-4">
              {info.map((item, idx) => (
                <div key={idx} className="contact-card opacity-0">
                  <GlassCard className="p-5 flex items-center gap-4 group hover:border-gold/30 transition-all duration-500">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gold/10 to-transparent flex items-center justify-center group-hover:scale-110 transition-all">
                      <item.icon className="w-5 h-5 text-gold" />
                    </div>
                    <div>
                      <p className="text-xs text-[rgb(var(--text-secondary))]">{item.label}</p>
                      <p className="text-sm font-bold text-[rgb(var(--text-primary))]">{item.value}</p>
                    </div>
                  </GlassCard>
                </div>
              ))}
            </div>
          </div>

          {/* نموذج الاتصال */}
          <div className="contact-card opacity-0">
            <GlassCard className="p-6 md:p-8">
              <h3 className="text-gold text-xl font-bold mb-6 text-center">أرسل لنا رسالة</h3>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-xs font-bold text-[rgb(var(--text-secondary))] mb-2">الاسم الكريم</label>
                  <input 
                    type="text" 
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-[rgb(var(--card-bg))] border border-[rgb(var(--border-color))] rounded-xl text-[rgb(var(--text-primary))] focus:outline-none focus:border-gold transition-all"
                    placeholder="أدخل اسمك الكامل"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[rgb(var(--text-secondary))] mb-2">البريد الإلكتروني</label>
                  <input 
                    type="email" 
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-[rgb(var(--card-bg))] border border-[rgb(var(--border-color))] rounded-xl text-[rgb(var(--text-primary))] focus:outline-none focus:border-gold transition-all"
                    placeholder="example@domain.com"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[rgb(var(--text-secondary))] mb-2">رقم الجوال</label>
                  <input 
                    type="tel" 
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-[rgb(var(--card-bg))] border border-[rgb(var(--border-color))] rounded-xl text-[rgb(var(--text-primary))] focus:outline-none focus:border-gold transition-all"
                    placeholder="05XXXXXXXX"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[rgb(var(--text-secondary))] mb-2">نص الرسالة</label>
                  <textarea 
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="4"
                    className="w-full px-4 py-3 bg-[rgb(var(--card-bg))] border border-[rgb(var(--border-color))] rounded-xl text-[rgb(var(--text-primary))] focus:outline-none focus:border-gold transition-all resize-none"
                    placeholder="اكتب رسالتك هنا..."
                  />
                </div>
                <button 
                  type="submit" 
                  disabled={isSubmitted}
                  className="w-full bg-gradient-to-r from-gold to-[#AA841F] text-[#1E1611] font-black py-4 px-6 rounded-xl flex items-center justify-center gap-2 hover:opacity-90 hover:scale-[1.02] transition-all shadow-xl shadow-gold/20 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitted ? (
                    <>
                      <CheckCircle className="w-5 h-5 animate-pulse" />
                      جاري الإرسال...
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      إرسال الرسالة
                    </>
                  )}
                </button>
              </form>
            </GlassCard>
          </div>
        </div>
      </div>
    </div>
  );
}