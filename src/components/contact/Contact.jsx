// src/components/contact/Contact.jsx
import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Clock, CheckCircle, MessageCircle } from 'lucide-react';
import GlassCard from '../common/GlassCard';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      alert('شكراً لتواصلك معنا. سيقوم فريق جمعية أثاثي بالرد عليك خلال 24 ساعة.');
      setFormData({ name: '', phone: '', subject: '', message: '' });
      setIsSubmitted(false);
    }, 500);
  };

  const contactInfo = [
    { icon: Phone, label: 'رقم الهاتف المباشر', value: '+966 12 345 6789', action: 'tel:+966123456789', color: 'from-blue-500/20 to-gold/10' },
    { icon: Mail, label: 'البريد الإلكتروني الرسمي', value: 'info@athathy.sa', action: 'mailto:info@athathy.sa', color: 'from-red-500/20 to-gold/10' },
    { icon: MapPin, label: 'المقر الرئيسي للجمعية', value: 'الرياض، المملكة العربية السعودية', color: 'from-green-500/20 to-gold/10' },
    { icon: Clock, label: 'ساعات العمل', value: 'الأحد - الخميس: 9ص - 6م', color: 'from-purple-500/20 to-gold/10' },
  ];

  return (
    <section className="min-h-screen pt-32 pb-20 px-4 md:px-12 relative flex items-center justify-center">
      <div className="container mx-auto max-w-6xl relative z-10">
        
        {/* العنوان الموحد */}
        <div className="text-center mb-12">
          <span className="section-badge">تواصل معنا مباشرة</span>
          <h2 className="section-title">
            يسعدنا <span>سماع صوتك</span>
          </h2>
          <p className="section-subtitle">
            شراكتك أو استفسارك يمثل لنا خطوة للأمام نحو مجتمع مستدام وعامر بالخير.
          </p>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mt-6"></div>
        </div>

        <div className="grid md:grid-cols-12 gap-8 items-stretch">
          
          {/* معلومات الاتصال */}
          <div className="md:col-span-5 space-y-4">
            {contactInfo.map((item, idx) => (
              <a 
                key={idx} 
                href={item.action || '#'}
                className="block transition-transform hover:scale-[1.02]"
              >
                <GlassCard className="p-5 flex items-center gap-4 text-right group">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gold/10 to-transparent flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <item.icon className="w-5 h-5 text-gold" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs text-[rgb(var(--text-secondary))] mb-0.5">{item.label}</p>
                    <p className="text-sm font-bold text-[rgb(var(--text-primary))]">{item.value}</p>
                  </div>
                </GlassCard>
              </a>
            ))}

            {/* خرائط مصغرة */}
            <GlassCard className="p-4">
              <div className="rounded-xl overflow-hidden h-32 bg-gradient-to-br from-gold/10 to-transparent flex items-center justify-center">
                <MapPin className="w-8 h-8 text-gold opacity-50" />
                <p className="text-xs text-[rgb(var(--text-secondary))] mr-2">📍 موقع الجمعية على الخريطة</p>
              </div>
            </GlassCard>
          </div>

          {/* نموذج الاتصال */}
          <div className="md:col-span-7">
            <GlassCard className="p-6 md:p-8">
              <form onSubmit={handleSubmit} className="space-y-5 text-right">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[rgb(var(--text-secondary))] mb-2">الاسم الكريم</label>
                    <input 
                      required 
                      type="text" 
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-[rgb(var(--card-bg))] border border-[rgb(var(--border-color))] rounded-xl text-[rgb(var(--text-primary))] text-sm focus:outline-none focus:border-gold transition-all"
                      placeholder="أدخل اسمك الكامل"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[rgb(var(--text-secondary))] mb-2">رقم الجوال</label>
                    <input 
                      required 
                      type="tel" 
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-[rgb(var(--card-bg))] border border-[rgb(var(--border-color))] rounded-xl text-[rgb(var(--text-primary))] text-sm focus:outline-none focus:border-gold transition-all"
                      placeholder="05XXXXXXXX"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-xs font-bold text-[rgb(var(--text-secondary))] mb-2">عنوان الرسالة</label>
                  <input 
                    required 
                    type="text" 
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-[rgb(var(--card-bg))] border border-[rgb(var(--border-color))] rounded-xl text-[rgb(var(--text-primary))] text-sm focus:outline-none focus:border-gold transition-all"
                    placeholder="مثال: استفسار عن التبرع"
                  />
                </div>
                
                <div>
                  <label className="block text-xs font-bold text-[rgb(var(--text-secondary))] mb-2">تفاصيل الاستفسار أو المبادرة</label>
                  <textarea 
                    required 
                    rows="5" 
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-[rgb(var(--card-bg))] border border-[rgb(var(--border-color))] rounded-xl text-[rgb(var(--text-primary))] text-sm focus:outline-none focus:border-gold transition-all resize-none"
                    placeholder="اكتب تفاصيل رسالتك هنا..."
                  ></textarea>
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
                      <Send className="w-5 h-5 transform rotate-180" />
                      إرسال الرسالة الآن
                    </>
                  )}
                </button>
                
                <p className="text-center text-xs text-[rgb(var(--text-secondary))] mt-4">
                  <MessageCircle className="w-3 h-3 inline ml-1" />
                  نلتزم بالرد على جميع الاستفسارات خلال 24 ساعة عمل
                </p>
              </form>
            </GlassCard>
          </div>
        </div>
      </div>
    </section>
  );
}