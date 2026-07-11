// src/components/dashboard/TeamBoard.jsx
import React, { useEffect, useRef, useState } from 'react';
import { Users, FileText, CheckCircle, Clock, AlertCircle, UserCheck, Sparkles, ClipboardList, ChevronDown, ChevronUp } from 'lucide-react';
import GlassCard from '../common/GlassCard';
import { Link } from 'react-router-dom';

export default function TeamBoard() {
  const sectionRef = useRef(null);
  const [currentUser, setCurrentUser] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [myRequests, setMyRequests] = useState([]);
  const [expandedRequest, setExpandedRequest] = useState(null);

  useEffect(() => {
    // التحقق من حالة تسجيل الدخول
    const user = localStorage.getItem('athathy_current_user');
    if (user) {
      const parsedUser = JSON.parse(user);
      setCurrentUser(parsedUser);
      setIsLoggedIn(true);

      // جلب طلبات المستخدم
      const requests = JSON.parse(localStorage.getItem('athathy_requests') || '[]');
      const userRequests = requests.filter(r => r.userEmail === parsedUser.email);
      setMyRequests(userRequests.reverse());
    }

    // أنيميشن ظهور الصفحة
    const animatePage = async () => {
      const { gsap } = await import('gsap');
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              gsap.fromTo('.team-card',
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

  // إذا لم يكن المستخدم مسجل الدخول
  if (!isLoggedIn) {
    return (
      <div ref={sectionRef} className="pt-32 pb-20 px-4 min-h-screen flex items-center justify-center">
        <div className="container mx-auto max-w-2xl text-center">
          <GlassCard className="p-12">
            <div className="w-20 h-20 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-6">
              <Users className="w-10 h-10 text-gold" />
            </div>
            <h2 className="text-2xl font-bold text-[rgb(var(--text-primary))] mb-4">الرجاء تسجيل الدخول</h2>
            <p className="text-[rgb(var(--text-secondary))] mb-8 leading-relaxed">
              لتتمكن من عرض مهامك وطلباتك، يرجى تسجيل الدخول إلى حسابك أولاً.
            </p>
            <Link to="/login" state={{ from: '/team-board' }} className="inline-block btn-gold">
              تسجيل الدخول
            </Link>
          </GlassCard>
        </div>
      </div>
    );
  }

  const getStatusBadge = (status) => {
    switch (status) {
      case 'pending':
        return <span className="px-2 py-1 text-xs rounded-full bg-orange-500/20 text-orange-500 flex items-center gap-1"><Clock className="w-3 h-3" /> قيد الانتظار</span>;
      case 'completed':
        return <span className="px-2 py-1 text-xs rounded-full bg-green-500/20 text-green-500 flex items-center gap-1"><CheckCircle className="w-3 h-3" /> مكتمل</span>;
      default:
        return <span className="px-2 py-1 text-xs rounded-full bg-gray-500/20 text-gray-500">{status}</span>;
    }
  };

  return (
    <div ref={sectionRef} className="pt-32 pb-20 px-4 min-h-screen relative overflow-hidden">
      <div className="container mx-auto max-w-5xl relative z-10">
        
        <div className="text-center mb-8">
          <span className="section-badge inline-flex items-center gap-2">
            <Users className="w-3 h-3" />
            لوحة الفريق
          </span>
          <h1 className="section-title">
            لوحة <span>فريق العمل</span>
          </h1>
          <p className="section-subtitle">
            مرحباً، {currentUser?.name || currentUser?.username}
          </p>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mt-6"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          
          {/* معلومات المستخدم */}
          <div className="team-card opacity-0">
            <GlassCard className="p-6 text-center">
              <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-4">
                <UserCheck className="w-8 h-8 text-gold" />
              </div>
              <h3 className="font-bold text-[rgb(var(--text-primary))] text-lg">{currentUser?.name || currentUser?.username}</h3>
              <p className="text-sm text-[rgb(var(--text-secondary))] mt-1">{currentUser?.email}</p>
              <div className="mt-4 pt-4 border-t border-[rgb(var(--border-color))]">
                <p className="text-xs text-[rgb(var(--text-secondary))]">عضو في فريق العمل</p>
              </div>
            </GlassCard>
          </div>

          {/* إحصائيات سريعة */}
          <div className="team-card opacity-0">
            <GlassCard className="p-6 text-center">
              <ClipboardList className="w-8 h-8 text-gold mx-auto mb-3" />
              <h3 className="text-2xl font-black text-gold">{myRequests.length}</h3>
              <p className="text-sm text-[rgb(var(--text-secondary))]">إجمالي طلباتي</p>
            </GlassCard>
          </div>

          {/* حالة الطلبات */}
          <div className="team-card opacity-0">
            <GlassCard className="p-6 text-center">
              <div className="flex justify-center gap-4">
                <div>
                  <p className="text-lg font-bold text-orange-500">{myRequests.filter(r => r.status === 'pending').length}</p>
                  <p className="text-xs text-[rgb(var(--text-secondary))]">قيد الانتظار</p>
                </div>
                <div>
                  <p className="text-lg font-bold text-green-500">{myRequests.filter(r => r.status === 'completed').length}</p>
                  <p className="text-xs text-[rgb(var(--text-secondary))]">مكتمل</p>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>

        {/* قائمة الطلبات */}
        <div className="mt-8 team-card opacity-0">
          <GlassCard className="p-6">
            <div className="flex items-center gap-3 mb-6">
              <FileText className="w-5 h-5 text-gold" />
              <h3 className="text-lg font-bold text-[rgb(var(--text-primary))]">طلباتي</h3>
            </div>

            {myRequests.length === 0 ? (
              <div className="text-center py-12">
                <AlertCircle className="w-12 h-12 text-gold/50 mx-auto mb-4" />
                <p className="text-[rgb(var(--text-secondary))]">لا توجد طلبات حتى الآن</p>
                <Link to="/my-requests" className="inline-block mt-4 text-gold text-sm hover:opacity-80 transition">
                  تقديم طلب جديد
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {myRequests.map((request) => (
                  <div key={request.id} className="border border-[rgb(var(--border-color))] rounded-xl overflow-hidden">
                    <div 
                      className="p-4 flex justify-between items-center cursor-pointer hover:bg-gold/5 transition-all"
                      onClick={() => setExpandedRequest(expandedRequest === request.id ? null : request.id)}
                    >
                      <div>
                        <p className="font-bold text-[rgb(var(--text-primary))]">طلب رقم #{request.id}</p>
                        <p className="text-sm text-[rgb(var(--text-secondary))] mt-1">تاريخ الطلب: {new Date(request.createdAt).toLocaleDateString('ar-SA')}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        {getStatusBadge(request.status)}
                        {expandedRequest === request.id ? <ChevronUp className="w-4 h-4 text-gold" /> : <ChevronDown className="w-4 h-4 text-gold" />}
                      </div>
                    </div>
                    {expandedRequest === request.id && (
                      <div className="p-4 pt-0 border-t border-[rgb(var(--border-color))] mt-2 animate-fadeInUp">
                        <p className="text-sm text-[rgb(var(--text-secondary))] mb-2">
                          <span className="font-bold text-gold">الخدمات المطلوبة:</span> {request.services.join('، ')}
                        </p>
                        {request.message && (
                          <p className="text-sm text-[rgb(var(--text-secondary))]">
                            <span className="font-bold text-gold">تفاصيل إضافية:</span> {request.message}
                          </p>
                        )}
                        <div className="mt-3 pt-3 border-t border-[rgb(var(--border-color))] text-right">
                          <p className="text-xs text-[rgb(var(--text-secondary))]">
                            تم إرسال الطلب عبر البريد الإلكتروني: {request.userEmail}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </GlassCard>
        </div>
      </div>
    </div>
  );
}