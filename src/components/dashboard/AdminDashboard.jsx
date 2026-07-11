// src/components/dashboard/AdminDashboard.jsx
import React, { useEffect, useRef, useState } from 'react';
import { Shield, Users, Home, Package, FileText, CheckCircle, Clock, AlertCircle, Eye, TrendingUp, Sparkles } from 'lucide-react';
import GlassCard from '../common/GlassCard';
import { useTheme } from '../../context/ThemeContext';
import { Link } from 'react-router-dom';

export default function AdminDashboard() {
  const sectionRef = useRef(null);
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalRequests: 0,
    pendingRequests: 0,
    completedRequests: 0,
  });
  const [recentRequests, setRecentRequests] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const { isDark } = useTheme();

  useEffect(() => {
    // التحقق من صلاحيات المدير
    const user = localStorage.getItem('athathy_current_user');
    if (user) {
      const parsedUser = JSON.parse(user);
      setCurrentUser(parsedUser);
      // التحقق إذا كان المستخدم مدير (يمكن تخصيص بريد إداري محدد)
      if (parsedUser.email === 'admin@athathy.sa' || parsedUser.isAdmin) {
        setIsAdmin(true);
      }
    }

    // جلب الإحصائيات من localStorage
    const users = JSON.parse(localStorage.getItem('athathy_users') || '[]');
    const requests = JSON.parse(localStorage.getItem('athathy_requests') || '[]');

    setStats({
      totalUsers: users.length,
      totalRequests: requests.length,
      pendingRequests: requests.filter(r => r.status === 'pending').length,
      completedRequests: requests.filter(r => r.status === 'completed').length,
    });

    // جلب آخر 5 طلبات
    setRecentRequests(requests.slice(-5).reverse());

    // أنيميشن ظهور الصفحة
    const animatePage = async () => {
      const { gsap } = await import('gsap');
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              gsap.fromTo('.dashboard-card',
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

  // إذا لم يكن مديراً
  if (!isAdmin) {
    return (
      <div ref={sectionRef} className="pt-32 pb-20 px-4 min-h-screen flex items-center justify-center">
        <div className="container mx-auto max-w-2xl text-center">
          <GlassCard className="p-12">
            <div className="w-20 h-20 rounded-full bg-red-500/10 flex items-center justify-center mx-auto mb-6">
              <Shield className="w-10 h-10 text-red-500" />
            </div>
            <h2 className="text-2xl font-bold text-[rgb(var(--text-primary))] mb-4">صلاحيات غير كافية</h2>
            <p className="text-[rgb(var(--text-secondary))] mb-8 leading-relaxed">
              عذراً، لا تمتلك الصلاحيات الكافية لعرض لوحة تحكم الإدارة. هذه الصفحة مخصصة للمديرين فقط.
            </p>
            <Link to="/" className="inline-block btn-gold">العودة إلى الرئيسية</Link>
          </GlassCard>
        </div>
      </div>
    );
  }

  const statCards = [
    { icon: Users, title: 'إجمالي المستخدمين', value: stats.totalUsers, color: 'from-blue-500/20', delay: 0 },
    { icon: FileText, title: 'إجمالي الطلبات', value: stats.totalRequests, color: 'from-amber-500/20', delay: 0.1 },
    { icon: Clock, title: 'طلبات قيد الانتظار', value: stats.pendingRequests, color: 'from-orange-500/20', delay: 0.2 },
    { icon: CheckCircle, title: 'طلبات مكتملة', value: stats.completedRequests, color: 'from-green-500/20', delay: 0.3 },
  ];

  const getStatusBadge = (status) => {
    switch (status) {
      case 'pending':
        return <span className="px-2 py-1 text-xs rounded-full bg-orange-500/20 text-orange-500">قيد الانتظار</span>;
      case 'completed':
        return <span className="px-2 py-1 text-xs rounded-full bg-green-500/20 text-green-500">مكتمل</span>;
      default:
        return <span className="px-2 py-1 text-xs rounded-full bg-gray-500/20 text-gray-500">{status}</span>;
    }
  };

  return (
    <div ref={sectionRef} className="pt-32 pb-20 px-4 min-h-screen relative overflow-hidden">
      <div className="container mx-auto max-w-7xl relative z-10">
        
        <div className="text-center mb-8">
          <span className="section-badge inline-flex items-center gap-2">
            <Shield className="w-3 h-3" />
            لوحة التحكم
          </span>
          <h1 className="section-title">
            لوحة تحكم <span>الإدارة</span>
          </h1>
          <p className="section-subtitle">
            مرحباً بعودتك، {currentUser?.name || currentUser?.username || 'مدير'}
          </p>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mt-6"></div>
        </div>

        {/* البطاقات الإحصائية */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {statCards.map((stat, idx) => (
            <div key={stat.title} className="dashboard-card opacity-0">
              <GlassCard className="p-6 text-center hover:border-gold/30 transition-all duration-500">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} to-gold/10 flex items-center justify-center mx-auto mb-3`}>
                  <stat.icon className="w-6 h-6 text-gold" />
                </div>
                <h3 className="text-2xl font-black text-gold">{stat.value}</h3>
                <p className="text-sm text-[rgb(var(--text-secondary))] mt-1">{stat.title}</p>
              </GlassCard>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          
          {/* آخر الطلبات */}
          <div className="lg:col-span-2 dashboard-card opacity-0">
            <GlassCard className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-bold text-[rgb(var(--text-primary))]">آخر الطلبات</h3>
                <FileText className="w-5 h-5 text-gold" />
              </div>
              {recentRequests.length === 0 ? (
                <p className="text-center text-[rgb(var(--text-secondary))] py-8">لا توجد طلبات حتى الآن</p>
              ) : (
                <div className="space-y-3">
                  {recentRequests.map((request) => (
                    <div key={request.id} className="p-4 rounded-xl bg-[rgb(var(--card-bg))] border border-[rgb(var(--border-color))] hover:border-gold/30 transition-all">
                      <div className="flex justify-between items-start mb-2">
                        <p className="font-bold text-[rgb(var(--text-primary))]">{request.userName}</p>
                        {getStatusBadge(request.status)}
                      </div>
                      <p className="text-sm text-[rgb(var(--text-secondary))] mb-2">الخدمات: {request.services.join('، ')}</p>
                      <p className="text-xs text-[rgb(var(--text-secondary))]">تاريخ الطلب: {new Date(request.createdAt).toLocaleDateString('ar-SA')}</p>
                    </div>
                  ))}
                </div>
              )}
            </GlassCard>
          </div>

          {/* معلومات إضافية */}
          <div className="dashboard-card opacity-0 space-y-6">
            <GlassCard className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <TrendingUp className="w-5 h-5 text-gold" />
                <h3 className="font-bold text-[rgb(var(--text-primary))]">إحصائيات سريعة</h3>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-[rgb(var(--text-secondary))">نسبة إتمام الطلبات</span>
                  <span className="text-sm font-bold text-gold">
                    {stats.totalRequests === 0 ? '0%' : `${Math.round((stats.completedRequests / stats.totalRequests) * 100)}%`}
                  </span>
                </div>
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-gold to-[#AA841F] rounded-full" style={{ width: `${stats.totalRequests === 0 ? 0 : (stats.completedRequests / stats.totalRequests) * 100}%` }}></div>
                </div>
              </div>
            </GlassCard>

            <GlassCard className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <Eye className="w-5 h-5 text-gold" />
                <h3 className="font-bold text-[rgb(var(--text-primary))]">ملاحظة</h3>
              </div>
              <p className="text-sm text-[rgb(var(--text-secondary))] leading-relaxed">
                هذه لوحة تحكم تجريبية. يمكن تطويرها لاحقاً لتشمل المزيد من الميزات مثل إدارة المستخدمين، تعديل الطلبات، وتصدير التقارير.
              </p>
            </GlassCard>
          </div>
        </div>
      </div>
    </div>
  );
}