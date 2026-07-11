// src/components/home/Hero.jsx
import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Users, Home as HomeIcon, ArrowLeft, Sparkles } from 'lucide-react';

const Hero = () => {
  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const statsRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    const animateHero = async () => {
      const { gsap } = await import('gsap');
      
      const tl = gsap.timeline({ delay: 0.3 });
      
      tl.fromTo(titleRef.current,
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }
      )
      .fromTo(statsRef.current,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, stagger: 0.15, ease: 'power2.out' },
        '-=0.4'
      )
      .fromTo(imageRef.current,
        { scale: 0.9, opacity: 0, rotationY: 10 },
        { scale: 1, opacity: 1, rotationY: 0, duration: 1, ease: 'power2.out' },
        '-=0.6'
      );
    };
    
    animateHero();
  }, []);

  return (
    <section className="min-h-screen flex items-center pt-32 pb-16 px-6 md:px-12">
      <div className="container mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <div ref={heroRef} className="text-center lg:text-right">
            <div ref={titleRef}>
              <div className="inline-flex items-center gap-2 bg-gold/10 rounded-full px-4 py-1.5 mb-6">
                <Sparkles className="w-4 h-4 text-gold" />
                <span className="text-gold text-xs font-bold tracking-wider">جمعية مرخصة من وزارة الموارد البشرية</span>
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-7xl font-black leading-tight mb-6">
                نعيد صياغة العطاء
                <br />
                <span className="text-gradient">ليصبح حياة جديدة</span>
              </h1>
              
              <p className="text-[rgb(var(--text-secondary))] text-lg leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0">
                في جمعية أثاثي، لا نكتفي بجمع الأثاث القديم، بل نعيد تدويره وترميمه 
                بأعلى معايير الجودة لنهديه للأسر المستحقة بكل كرامة وحب.
              </p>
            </div>

            {/* Stats */}
            <div ref={statsRef} className="flex flex-wrap justify-center lg:justify-start gap-4 mb-10">
              <div className="glass-card p-5 text-center min-w-[140px]">
                <Users className="w-8 h-8 text-gold mx-auto mb-2" />
                <h3 className="text-2xl font-bold text-gold">+15K</h3>
                <p className="text-[rgb(var(--text-secondary))] text-xs">منزل تم تجهيزه</p>
              </div>
              <div className="glass-card p-5 text-center min-w-[140px]">
                <HomeIcon className="w-8 h-8 text-gold mx-auto mb-2" />
                <h3 className="text-2xl font-bold text-gold">100%</h3>
                <p className="text-[rgb(var(--text-secondary))] text-xs">استدامة وتدوير</p>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-4">
              <Link to="/donate-payment">
                <button className="btn-gold text-lg px-8 py-4 flex items-center gap-2 group">
                  <ArrowLeft className="w-5 h-5 transform group-hover:-translate-x-1 transition-transform" />
                  تبرع الآن
                </button>
              </Link>
              <Link to="/about">
                <button className="btn-outline text-lg px-8 py-4">تعرف علينا</button>
              </Link>
            </div>
          </div>

          <div
            ref={imageRef}
            className="relative h-[700px] flex items-center justify-center perspective-1000"
          >
            {/* Glow */}
            <div className="absolute w-[500px] h-[500px] bg-gold/20 rounded-full blur-[120px] animate-glow"></div>

            {/* MAIN IMAGE */}
            <div className="absolute z-20 group">
              <div className="relative overflow-hidden rounded-[32px] glass-card p-3 shadow-2xl rotate-[-4deg] hover:rotate-0 transition-all duration-700 hover:scale-105">
                <img
                  src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1200"
                  alt="أثاث منزلي فاخر"
                  className="w-[420px] h-[520px] object-cover rounded-[24px]"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-gold/10 rounded-[24px]"></div>
                <div className="absolute bottom-5 left-5 glass-card px-4 py-2 rounded-xl backdrop-blur-xl">
                  <p className="text-[rgb(var(--text-primary))] text-sm font-bold">
                    إعادة تدوير باحترافية
                  </p>
                </div>
              </div>
            </div>

            {/* TOP IMAGE */}
            <div className="absolute top-10 right-0 z-10 animate-float">
              <div className="glass-card p-2 rounded-3xl rotate-[8deg] hover:rotate-0 transition-all duration-700 hover:scale-105 shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1200"
                  alt="كنب عصري"
                  className="w-[240px] h-[280px] object-cover rounded-2xl"
                />
              </div>
            </div>

            {/* BOTTOM IMAGE */}
            <div className="absolute bottom-5 left-0 z-10 animate-float animation-delay-2000">
              <div className="glass-card p-2 rounded-3xl rotate-[-8deg] hover:rotate-0 transition-all duration-700 hover:scale-105 shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?q=80&w=800"
                  alt="أثاث منزلي"
                  className="w-[220px] h-[260px] object-cover rounded-2xl"
                />
              </div>
            </div>

            <div className="absolute top-[45%] -left-8 z-30 hidden lg:flex">
              <div className="glass-card px-5 py-4 rounded-2xl shadow-2xl backdrop-blur-xl border border-gold/20">
                <h3 className="text-3xl font-black text-gold mb-1">
                  +15K
                </h3>
                <p className="text-sm text-[rgb(var(--text-secondary))]">
                  قطعة أثاث تم تدويرها
                </p>
              </div>
            </div>

            <div className="absolute bottom-0 right-10 z-30 hidden lg:flex">
              <div className="glass-card px-5 py-4 rounded-2xl shadow-2xl backdrop-blur-xl border border-gold/20 flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
                <div>
                  <p className="text-sm text-[rgb(var(--text-primary))] font-bold">
                    50+ متطوع نشط الآن
                  </p>
                  <span className="text-xs text-[rgb(var(--text-secondary))]">
                    يعملون لخدمة الأسر
                  </span>
                </div>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute top-0 left-10 w-32 h-32 bg-gold/30 blur-3xl rounded-full animate-float"></div>
            <div className="absolute bottom-10 right-0 w-40 h-40 bg-yellow-500/20 blur-3xl rounded-full animate-pulse-slow"></div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;