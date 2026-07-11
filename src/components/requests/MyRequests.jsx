// src/components/requests/MyRequests.jsx
import React, { useState, useEffect, useRef } from 'react';
import { Lock, Sparkles, ClipboardList, LogOut, UserCircle } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import GlassCard from '../common/GlassCard';
import Toast from '../common/Toast';

export default function MyRequests() {
  const sectionRef = useRef(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    services: [],
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [toast, setToast] = useState(null);
  
  const navigate = useNavigate();

  useEffect(() => {
    // التحقق من حالة تسجيل الدخول
    const user = localStorage.getItem('athathy_current_user');
    if (user) {
      const parsedUser = JSON.parse(user);
      setCurrentUser(parsedUser);
      setIsLoggedIn(true);
      setFormData(prev => ({
        ...prev,
        name: parsedUser.name || parsedUser.username || '',
        email: parsedUser.email || ''
      }));
    }

    const animatePage = async () => {
      const { gsap } = await import('gsap');
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              gsap.fromTo('.request-card',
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

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 3000);
  };

  const handleLogout = () => {
    localStorage.removeItem('athathy_current_user');
    setIsLoggedIn(false);
    setCurrentUser(null);
    setFormData({ name: '', email: '', phone: '', services: [], message: '' });
    showToast('تم تسجيل الخروج بنجاح', 'success');
    setTimeout(() => {
      navigate('/');
    }, 1000);
  };

  const serviceOptions = [
    'سرير أطفال', 'سرير مفرد', 'سرير كبير', 'خزانة',
    'مكيف شباك', 'مكيف سبيليت', 'ثلاجة', 'فرن'
  ];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleServiceChange = (service) => {
    setFormData(prev => ({
      ...prev,
      services: prev.services.includes(service)
        ? prev.services.filter(s => s !== service)
        : [...prev.services, service]
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    
    // حفظ الطلب في localStorage
    const requests = JSON.parse(localStorage.getItem('athathy_requests') || '[]');
    const newRequest = {
      id: Date.now(),
      userId: currentUser?.email,
      userName: formData.name,
      userEmail: formData.email,
      phone: formData.phone,
      services: formData.services,
      message: formData.message,
      status: 'pending',
      createdAt: new Date().toISOString()
    };
    requests.push(newRequest);
    localStorage.setItem('athathy_requests', JSON.stringify(requests));
    
    setTimeout(() => {
      showToast('تم استلام طلبك بنجاح! سنقوم بالتواصل معك قريباً.', 'success');
      setFormData({ name: currentUser?.name || '', email: currentUser?.email || '', phone: '', services: [], message: '' });
      setIsSubmitted(false);
    }, 500);
  };

  // إذا لم يكن المستخدم مسجل الدخول
  if (!isLoggedIn) {
    return (
      <div ref={sectionRef} className="pt-32 pb-20 px-4 min-h-screen flex items-center justify-center">
        <div className="container mx-auto max-w-2xl text-center">
          <GlassCard className="p-12">
            <div className="w-20 h-20 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-6">
              <Lock className="w-10 h-10 text-gold" />
            </div>
            <h2 className="text-2xl font-bold text-[rgb(var(--text-primary))] mb-4">الرجاء تسجيل الدخول</h2>
            <p className="text-[rgb(var(--text-secondary))] mb-8 leading-relaxed">
              لتتمكن من تقديم طلباتك ومتابعتها، يرجى تسجيل الدخول إلى حسابك أولاً.
            </p>
            <Link to="/login" state={{ from: '/my-requests' }} className="inline-block btn-gold">
              تسجيل الدخول
            </Link>
          </GlassCard>
        </div>
      </div>
    );
  }

  return (
    <div ref={sectionRef} className="pt-32 pb-20 px-4 min-h-screen relative overflow-hidden">
      {/* Toast Notification */}
      {toast && (
        <Toast 
          message={toast.message} 
          type={toast.type} 
          onClose={() => setToast(null)}
        />
      )}

      <div className="container mx-auto max-w-4xl relative z-10">
        
        <div className="text-center mb-12">
          <span className="section-badge inline-flex items-center gap-2">
            <Sparkles className="w-3 h-3" />
            خدمة المستفيدين
          </span>
          <h1 className="section-title">
            مرحباً، <span>{currentUser?.name || currentUser?.username}</span>
          </h1>
          <p className="section-subtitle">
            قم بتقديم طلب للحصول على الدعم المناسب، وسنقوم بالتواصل معك في أقرب وقت
          </p>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mt-6"></div>
        </div>

        {/* معلومات المستخدم */}
        <div className="flex justify-between items-center mb-6 request-card opacity-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center">
              <UserCircle className="w-5 h-5 text-gold" />
            </div>
            <div>
              <p className="text-sm text-[rgb(var(--text-secondary))]">مسجل الدخول كـ</p>
              <p className="text-md font-bold text-[rgb(var(--text-primary))]">{currentUser?.email}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white transition-all duration-300"
          >
            <LogOut className="w-4 h-4" />
            تسجيل خروج
          </button>
        </div>

        <GlassCard className="p-6 md:p-8 request-card opacity-0">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-4">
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
              <label className="block text-xs font-bold text-[rgb(var(--text-secondary))] mb-3">الخدمات المطلوبة</label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {serviceOptions.map(service => (
                  <label key={service} className="flex items-center gap-2 cursor-pointer group">
                    <input 
                      type="checkbox" 
                      checked={formData.services.includes(service)} 
                      onChange={() => handleServiceChange(service)} 
                      className="w-4 h-4 rounded border-gold/30 text-gold focus:ring-gold/20 bg-[rgb(var(--card-bg))]"
                    />
                    <span className="text-sm text-[rgb(var(--text-secondary))] group-hover:text-gold transition-colors">{service}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[rgb(var(--text-secondary))] mb-2">تفاصيل إضافية</label>
              <textarea 
                name="message" 
                value={formData.message} 
                onChange={handleChange} 
                rows="4" 
                className="w-full px-4 py-3 bg-[rgb(var(--card-bg))] border border-[rgb(var(--border-color))] rounded-xl text-[rgb(var(--text-primary))] focus:outline-none focus:border-gold transition-all resize-none"
                placeholder="اكتب أي تفاصيل إضافية تود إخبارنا بها..."
              />
            </div>

            <button 
              type="submit" 
              disabled={isSubmitted} 
              className="w-full bg-gradient-to-r from-gold to-[#AA841F] text-[#1E1611] font-black py-4 px-6 rounded-xl flex items-center justify-center gap-2 hover:opacity-90 hover:scale-[1.02] transition-all shadow-xl shadow-gold/20 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitted ? (
                <>
                  <div className="w-5 h-5 border-2 border-[#1E1611] border-t-transparent rounded-full animate-spin" />
                  جاري الإرسال...
                </>
              ) : (
                <>
                  <ClipboardList className="w-5 h-5" />
                  تقديم الطلب
                </>
              )}
            </button>
          </form>
        </GlassCard>
      </div>
    </div>
  );
}