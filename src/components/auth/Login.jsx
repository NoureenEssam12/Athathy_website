// src/components/auth/Login.jsx
import React, { useState, useEffect, useRef } from 'react';
import { Mail, Lock, LogIn, UserPlus, Eye, EyeOff, Sparkles, Shield, User, CheckCircle, XCircle } from 'lucide-react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import GlassCard from '../common/GlassCard';

export default function Login() {
  const [isLoginMode, setIsLoginMode] = useState(true);
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    name: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  
  const sectionRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/my-requests';

  useEffect(() => {
    const animatePage = async () => {
      const { gsap } = await import('gsap');
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              gsap.fromTo('.login-card',
                { y: 50, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' }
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

  // التحقق من وجود مستخدم مسجل في localStorage
  const getUsers = () => {
    const users = localStorage.getItem('athathy_users');
    return users ? JSON.parse(users) : [];
  };

  const saveUser = (user) => {
    const users = getUsers();
    users.push(user);
    localStorage.setItem('athathy_users', JSON.stringify(users));
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    setTimeout(() => {
      const users = getUsers();
      const user = users.find(u => 
        (u.email === formData.username || u.username === formData.username) && 
        u.password === formData.password
      );
      
      if (user) {
        localStorage.setItem('athathy_current_user', JSON.stringify({ 
          name: user.name || user.username,
          email: user.email,
          username: user.username,
          isLoggedIn: true 
        }));
        setIsLoading(false);
        navigate(from, { replace: true });
      } else {
        setError('اسم المستخدم أو كلمة المرور غير صحيحة');
        setIsLoading(false);
      }
    }, 800);
  };

  const handleRegister = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    setSuccessMessage('');

    if (formData.password !== formData.confirmPassword) {
      setError('كلمة المرور غير متطابقة');
      setIsLoading(false);
      return;
    }

    if (formData.password.length < 6) {
      setError('كلمة المرور يجب أن تكون 6 أحرف على الأقل');
      setIsLoading(false);
      return;
    }

    if (!formData.email.includes('@')) {
      setError('البريد الإلكتروني غير صحيح');
      setIsLoading(false);
      return;
    }

    setTimeout(() => {
      const users = getUsers();
      const userExists = users.some(u => u.email === formData.email || u.username === formData.username);
      
      if (userExists) {
        setError('البريد الإلكتروني أو اسم المستخدم مسجل بالفعل');
        setIsLoading(false);
        return;
      }

      const newUser = { 
        name: formData.name,
        username: formData.username,
        email: formData.email, 
        password: formData.password,
        createdAt: new Date().toISOString()
      };
      saveUser(newUser);
      
      localStorage.setItem('athathy_current_user', JSON.stringify({ 
        name: newUser.name,
        username: newUser.username,
        email: newUser.email,
        isLoggedIn: true 
      }));
      
      setSuccessMessage('تم إنشاء الحساب بنجاح! جاري التحويل...');
      setTimeout(() => {
        setIsLoading(false);
        navigate(from, { replace: true });
      }, 500);
    }, 800);
  };

  const toggleMode = () => {
    setIsLoginMode(!isLoginMode);
    setError('');
    setSuccessMessage('');
    setFormData({
      username: '',
      email: '',
      password: '',
      confirmPassword: '',
      name: ''
    });
  };

  return (
    <div ref={sectionRef} className="min-h-screen pt-32 pb-20 px-4 flex items-center justify-center relative overflow-hidden">
      <div className="container mx-auto max-w-md relative z-10">
        
        <div className="text-center mb-8 login-card opacity-0">
          <span className="section-badge inline-flex items-center gap-2">
            <Shield className="w-3 h-3" />
            {isLoginMode ? 'مرحباً بعودتك' : 'انضم إلينا'}
          </span>
          <h1 className="section-title">
            {isLoginMode ? 'تسجيل' : 'إنشاء'} <span>{isLoginMode ? 'الدخول' : 'حساب'}</span>
          </h1>
          <p className="section-subtitle">
            {isLoginMode 
              ? 'سجل دخولك للوصول إلى طلباتك وخدماتك الشخصية' 
              : 'أنشئ حسابك للتمكن من تقديم طلبات الخدمة ومتابعتها'}
          </p>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mt-6"></div>
        </div>

        <GlassCard className="p-6 md:p-8 login-card opacity-0">
          {/* رسالة الخطأ */}
          {error && (
            <div className="mb-4 p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-500 text-sm flex items-center gap-2">
              <XCircle className="w-4 h-4 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* رسالة النجاح */}
          {successMessage && (
            <div className="mb-4 p-3 rounded-xl bg-green-500/10 border border-green-500/30 text-green-500 text-sm flex items-center gap-2">
              <CheckCircle className="w-4 h-4 flex-shrink-0" />
              <span>{successMessage}</span>
            </div>
          )}

          {isLoginMode ? (
            // نموذج تسجيل الدخول
            <form onSubmit={handleLogin} className="space-y-5">
              <div>
                <label className="block text-xs font-bold text-[rgb(var(--text-secondary))] mb-2">
                  اسم المستخدم أو البريد الإلكتروني
                </label>
                <div className="relative">
                  <User className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[rgb(var(--text-secondary))]" />
                  <input
                    type="text"
                    name="username"
                    value={formData.username}
                    onChange={handleChange}
                    required
                    className="w-full pr-10 pl-4 py-3 bg-[rgb(var(--card-bg))] border border-[rgb(var(--border-color))] rounded-xl text-[rgb(var(--text-primary))] focus:outline-none focus:border-gold transition-all"
                    placeholder="اسم المستخدم أو البريد الإلكتروني"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[rgb(var(--text-secondary))] mb-2">
                  كلمة المرور
                </label>
                <div className="relative">
                  <Lock className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[rgb(var(--text-secondary))]" />
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    className="w-full pr-10 pl-10 py-3 bg-[rgb(var(--card-bg))] border border-[rgb(var(--border-color))] rounded-xl text-[rgb(var(--text-primary))] focus:outline-none focus:border-gold transition-all"
                    placeholder="********"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-[rgb(var(--text-secondary))] hover:text-gold transition"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="w-4 h-4 rounded border-gold/30 text-gold focus:ring-gold/20" />
                  <span className="text-xs text-[rgb(var(--text-secondary))]">تذكرني</span>
                </label>
                <a href="#" className="text-xs text-gold hover:opacity-80 transition">
                  نسيت كلمة المرور؟
                </a>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-gold to-[#AA841F] text-[#1E1611] font-black py-3 px-6 rounded-xl flex items-center justify-center gap-2 hover:opacity-90 hover:scale-[1.02] transition-all shadow-xl shadow-gold/20 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-[#1E1611] border-t-transparent rounded-full animate-spin" />
                    جاري تسجيل الدخول...
                  </>
                ) : (
                  <>
                    <LogIn className="w-5 h-5" />
                    دخول
                  </>
                )}
              </button>
            </form>
          ) : (
            // نموذج إنشاء حساب
            <form onSubmit={handleRegister} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[rgb(var(--text-secondary))] mb-2">
                  الاسم الكامل
                </label>
                <div className="relative">
                  <User className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[rgb(var(--text-secondary))]" />
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full pr-10 pl-4 py-3 bg-[rgb(var(--card-bg))] border border-[rgb(var(--border-color))] rounded-xl text-[rgb(var(--text-primary))] focus:outline-none focus:border-gold transition-all"
                    placeholder="أدخل اسمك الكامل"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[rgb(var(--text-secondary))] mb-2">
                  اسم المستخدم
                </label>
                <div className="relative">
                  <User className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[rgb(var(--text-secondary))]" />
                  <input
                    type="text"
                    name="username"
                    value={formData.username}
                    onChange={handleChange}
                    required
                    className="w-full pr-10 pl-4 py-3 bg-[rgb(var(--card-bg))] border border-[rgb(var(--border-color))] rounded-xl text-[rgb(var(--text-primary))] focus:outline-none focus:border-gold transition-all"
                    placeholder="اختر اسم مستخدم"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[rgb(var(--text-secondary))] mb-2">
                  البريد الإلكتروني
                </label>
                <div className="relative">
                  <Mail className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[rgb(var(--text-secondary))]" />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full pr-10 pl-4 py-3 bg-[rgb(var(--card-bg))] border border-[rgb(var(--border-color))] rounded-xl text-[rgb(var(--text-primary))] focus:outline-none focus:border-gold transition-all"
                    placeholder="example@domain.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[rgb(var(--text-secondary))] mb-2">
                  كلمة المرور
                </label>
                <div className="relative">
                  <Lock className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[rgb(var(--text-secondary))]" />
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    className="w-full pr-10 pl-10 py-3 bg-[rgb(var(--card-bg))] border border-[rgb(var(--border-color))] rounded-xl text-[rgb(var(--text-primary))] focus:outline-none focus:border-gold transition-all"
                    placeholder="******** (6 أحرف على الأقل)"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-[rgb(var(--text-secondary))] hover:text-gold transition"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[rgb(var(--text-secondary))] mb-2">
                  تأكيد كلمة المرور
                </label>
                <div className="relative">
                  <Lock className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[rgb(var(--text-secondary))]" />
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required
                    className="w-full pr-10 pl-10 py-3 bg-[rgb(var(--card-bg))] border border-[rgb(var(--border-color))] rounded-xl text-[rgb(var(--text-primary))] focus:outline-none focus:border-gold transition-all"
                    placeholder="أعد كتابة كلمة المرور"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-[rgb(var(--text-secondary))] hover:text-gold transition"
                  >
                    {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-gold to-[#AA841F] text-[#1E1611] font-black py-3 px-6 rounded-xl flex items-center justify-center gap-2 hover:opacity-90 hover:scale-[1.02] transition-all shadow-xl shadow-gold/20 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-[#1E1611] border-t-transparent rounded-full animate-spin" />
                    جاري إنشاء الحساب...
                  </>
                ) : (
                  <>
                    <UserPlus className="w-5 h-5" />
                    إنشاء حساب
                  </>
                )}
              </button>
            </form>
          )}

          {/* زر التبديل بين تسجيل الدخول وإنشاء حساب */}
          <div className="mt-6 text-center">
            <button
              onClick={toggleMode}
              className="text-sm text-[rgb(var(--text-secondary))] hover:text-gold transition"
            >
              {isLoginMode ? (
                <>ليس لديك حساب؟ <span className="text-gold font-bold">إنشاء حساب جديد</span></>
              ) : (
                <>لديك حساب بالفعل؟ <span className="text-gold font-bold">تسجيل الدخول</span></>
              )}
            </button>
          </div>
        </GlassCard>

        {/* العودة إلى الرئيسية */}
        <div className="text-center mt-6">
          <Link to="/" className="text-xs text-[rgb(var(--text-secondary))] hover:text-gold transition">
            ← العودة إلى الصفحة الرئيسية
          </Link>
        </div>
      </div>
    </div>
  );
}