// src/components/layout/Navbar.jsx
import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { FaHandHoldingHeart, FaMoon, FaSun } from 'react-icons/fa';
import { Menu, X, ChevronDown, LogIn, LogOut } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

export default function Navbar() {
  const headerRef = useRef(null);
  const [isOpen, setIsOpen] = useState(false);
  const [isProgramsDropdownOpen, setIsProgramsDropdownOpen] = useState(false);
  const [isAboutDropdownOpen, setIsAboutDropdownOpen] = useState(false);
  const [isMediaDropdownOpen, setIsMediaDropdownOpen] = useState(false);
  const [isMoreDropdownOpen, setIsMoreDropdownOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const { isDark, toggleTheme } = useTheme();
  
  const programsDropdownRef = useRef(null);
  const aboutDropdownRef = useRef(null);
  const mediaDropdownRef = useRef(null);
  const moreDropdownRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    gsap.fromTo(headerRef.current,
      { y: -100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.2, ease: 'power4.out' }
    );
  }, []);

  useEffect(() => {
    const user = localStorage.getItem('athathy_current_user');
    if (user) {
      const parsedUser = JSON.parse(user);
      setCurrentUser(parsedUser);
      setIsLoggedIn(true);
      if (parsedUser.email === 'admin@athathy.sa' || parsedUser.isAdmin) {
        setIsAdmin(true);
      }
    }
  }, []);

  // الروابط الرئيسية
  const mainLinks = [
    { path: '/', label: 'الرئيسية' },
  ];

  // قائمة البرامج والمشاريع
  const programsDropdownLinks = [
    { path: '/awareness-program', label: 'خلك واعي' },
    { path: '/others-need-it', label: 'غيرك يحتاجه' },
    { path: '/blessed-home', label: 'منزل مبارك' },
    { path: '/we-are-for-her', label: 'حنا لها' },
    { path: '/our-furniture-history', label: 'أثاثنا تاريخنا' },
    { path: '/creative-hands', label: 'الأيادي المبدعة' },
  ];

  // قائمة من نحن
  const aboutDropdownLinks = [
    { path: '/about', label: 'عن الجمعية' },
    { path: '/board-of-directors', label: 'مجلس الإدارة' },
    { path: '/founders', label: 'المؤسسون' },
    { path: '/general-assembly', label: 'الجمعية العمومية' },
    { path: '/committees', label: 'اللجان' },
    { path: '/policies', label: 'سياسات أثاثي' },
    { path: '/annual-reports', label: 'التقارير السنوية' },
    { path: '/strategic-plan', label: 'الخطة الاستراتيجية' },
    { path: '/operational-plan', label: 'الخطة التشغيلية' },
    { path: '/awards', label: 'الجوائز وشهادات الشكر' },
  ];

  // قائمة المركز الإعلامي
  const mediaLinks = [
    { path: '/news', label: 'الأخبار' },
    { path: '/photos', label: 'الصور' },
    { path: '/publications', label: 'المطبوعات' },
  ];

  // قائمة المزيد (الروابط الثانوية)
  const moreLinks = [
    { path: '/governance', label: 'أدلة الحوكمة' },
    { path: '/donate', label: 'الحسابات البنكية للتبرع' },
    { path: '/contact', label: 'اتصل بنا' },
    { path: '/my-requests', label: 'طلباتي' },
  ];

  const dashboardLinks = [];
  if (isLoggedIn) dashboardLinks.push({ path: '/team-board', label: 'لوحة فريق العمل' });
  if (isAdmin) dashboardLinks.push({ path: '/admin-dashboard', label: 'لوحة تحكم الإدارة' });

  const closeAllDropdowns = () => {
    setIsProgramsDropdownOpen(false);
    setIsAboutDropdownOpen(false);
    setIsMediaDropdownOpen(false);
    setIsMoreDropdownOpen(false);
  };

  const toggleDropdown = (dropdownName) => {
    closeAllDropdowns();
    
    if (dropdownName === 'programs') setIsProgramsDropdownOpen(true);
    if (dropdownName === 'about') setIsAboutDropdownOpen(true);
    if (dropdownName === 'media') setIsMediaDropdownOpen(true);
    if (dropdownName === 'more') setIsMoreDropdownOpen(true);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      const isClickInsidePrograms = programsDropdownRef.current?.contains(event.target);
      const isClickInsideAbout = aboutDropdownRef.current?.contains(event.target);
      const isClickInsideMedia = mediaDropdownRef.current?.contains(event.target);
      const isClickInsideMore = moreDropdownRef.current?.contains(event.target);
      
      if (!isClickInsidePrograms && !isClickInsideAbout && !isClickInsideMedia && !isClickInsideMore) {
        closeAllDropdowns();
      }
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('athathy_current_user');
    setIsLoggedIn(false);
    setCurrentUser(null);
    setIsAdmin(false);
    navigate('/');
  };

  // تجميع كل الروابط للموبايل
  const mobileMenuItems = [
    ...mainLinks,
    { label: 'البرامج والمشاريع', isDropdown: true, items: programsDropdownLinks },
    { label: 'من نحن', isDropdown: true, items: aboutDropdownLinks },
    { label: 'المركز الإعلامي', isDropdown: true, items: mediaLinks },
    ...moreLinks.map(link => ({ path: link.path, label: link.label, isDropdown: false })),
    ...(dashboardLinks.length > 0 ? [{ label: 'لوحات التحكم', isDropdown: true, items: dashboardLinks }] : []),
  ];

  return (
    <>
      <nav 
        ref={headerRef}
        className="fixed top-4 left-[5%] right-[5%] w-[90%] py-3 px-5 md:px-8 
                   bg-[rgb(var(--card-bg))] border border-[rgb(var(--border-color))] rounded-2xl 
                   flex justify-between items-center z-[1000] shadow-2xl backdrop-blur-xl transition-all duration-300"
      >
        {/* Logo */}
        <Link to="/" className="flex-shrink-0 flex items-center">
          <img 
            src="https://athathy.sa/wp-content/uploads/2025/08/شعار-جمعية-أثاي-شفاف-300x150.png" 
            alt="جمعية أثاثي" 
            className="h-10 md:h-12 object-contain transition-all duration-300"
            style={{ filter: isDark ? 'brightness(0) invert(1)' : 'none' }}
          />
        </Link>
        
        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-5 xl:gap-6">
          {/* الرئيسية */}
          <NavLink 
            to="/" 
            className={({ isActive }) => 
              `text-[rgb(var(--text-secondary))] no-underline text-sm font-bold transition-all duration-300 pb-1 hover:text-gold ${
                isActive ? 'text-gold border-b-2 border-gold font-black' : ''
              }`
            }
          >
            الرئيسية
          </NavLink>

          {/* Dropdown البرامج والمشاريع */}
          <div className="relative" ref={programsDropdownRef}>
            <button
              onClick={(e) => {
                e.stopPropagation();
                if (isProgramsDropdownOpen) {
                  setIsProgramsDropdownOpen(false);
                } else {
                  toggleDropdown('programs');
                }
              }}
              className={`text-sm font-bold transition-all duration-300 pb-1 hover:text-gold flex items-center gap-1 whitespace-nowrap
                ${isProgramsDropdownOpen ? 'text-gold' : 'text-[rgb(var(--text-secondary))]'}`}
            >
              البرامج والمشاريع
              <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isProgramsDropdownOpen ? 'rotate-180' : ''}`} />
            </button>
            
            {isProgramsDropdownOpen && (
              <div className="absolute top-full right-0 mt-2 w-64 bg-[rgb(var(--bg-secondary))] border border-gold/20 rounded-xl shadow-2xl py-2 z-50 animate-fadeInUp">
                {programsDropdownLinks.map((link) => (
                  <NavLink
                    key={link.path}
                    to={link.path}
                    onClick={() => setIsProgramsDropdownOpen(false)}
                    className={({ isActive }) =>
                      `block px-4 py-2.5 text-sm transition-all duration-300 hover:bg-gold/15 hover:text-gold ${
                        isActive ? 'text-gold bg-gold/10 border-r-2 border-gold' : 'text-[rgb(var(--text-secondary))]'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                ))}
              </div>
            )}
          </div>

          {/* Dropdown من نحن */}
          <div className="relative" ref={aboutDropdownRef}>
            <button
              onClick={(e) => {
                e.stopPropagation();
                if (isAboutDropdownOpen) {
                  setIsAboutDropdownOpen(false);
                } else {
                  toggleDropdown('about');
                }
              }}
              className={`text-sm font-bold transition-all duration-300 pb-1 hover:text-gold flex items-center gap-1 whitespace-nowrap
                ${isAboutDropdownOpen ? 'text-gold' : 'text-[rgb(var(--text-secondary))]'}`}
            >
              من نحن
              <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isAboutDropdownOpen ? 'rotate-180' : ''}`} />
            </button>
            
            {isAboutDropdownOpen && (
              <div className="absolute top-full right-0 mt-2 w-72 bg-[rgb(var(--bg-secondary))] border border-gold/20 rounded-xl shadow-2xl py-2 z-50 animate-fadeInUp">
                <div className="max-h-96 overflow-y-auto custom-scroll">
                  {aboutDropdownLinks.map((link) => (
                    <NavLink
                      key={link.path}
                      to={link.path}
                      onClick={() => setIsAboutDropdownOpen(false)}
                      className={({ isActive }) =>
                        `block px-4 py-2.5 text-sm transition-all duration-300 hover:bg-gold/15 hover:text-gold ${
                          isActive ? 'text-gold bg-gold/10 border-r-2 border-gold' : 'text-[rgb(var(--text-secondary))]'
                        }`
                      }
                    >
                      {link.label}
                    </NavLink>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Dropdown المركز الإعلامي */}
          <div className="relative" ref={mediaDropdownRef}>
            <button
              onClick={(e) => {
                e.stopPropagation();
                if (isMediaDropdownOpen) {
                  setIsMediaDropdownOpen(false);
                } else {
                  toggleDropdown('media');
                }
              }}
              className={`text-sm font-bold transition-all duration-300 pb-1 hover:text-gold flex items-center gap-1 whitespace-nowrap
                ${isMediaDropdownOpen ? 'text-gold' : 'text-[rgb(var(--text-secondary))]'}`}
            >
              المركز الإعلامي
              <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isMediaDropdownOpen ? 'rotate-180' : ''}`} />
            </button>
            
            {isMediaDropdownOpen && (
              <div className="absolute top-full right-0 mt-2 w-56 bg-[rgb(var(--bg-secondary))] border border-gold/20 rounded-xl shadow-2xl py-2 z-50 animate-fadeInUp">
                {mediaLinks.map((link) => (
                  <NavLink
                    key={link.path}
                    to={link.path}
                    onClick={() => setIsMediaDropdownOpen(false)}
                    className={({ isActive }) =>
                      `block px-4 py-2.5 text-sm transition-all duration-300 hover:bg-gold/15 hover:text-gold ${
                        isActive ? 'text-gold bg-gold/10 border-r-2 border-gold' : 'text-[rgb(var(--text-secondary))]'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                ))}
              </div>
            )}
          </div>

          <div className="relative" ref={moreDropdownRef}>
            <button
              onClick={(e) => {
                e.stopPropagation();
                if (isMoreDropdownOpen) {
                  setIsMoreDropdownOpen(false);
                } else {
                  toggleDropdown('more');
                }
              }}
              className={`text-sm font-bold transition-all duration-300 pb-1 hover:text-gold flex items-center gap-1 whitespace-nowrap
                ${isMoreDropdownOpen ? 'text-gold' : 'text-[rgb(var(--text-secondary))]'}`}
            >
              المزيد
              <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isMoreDropdownOpen ? 'rotate-180' : ''}`} />
            </button>
            
            {isMoreDropdownOpen && (
              <div className="absolute top-full right-0 mt-2 w-64 bg-[rgb(var(--bg-secondary))] border border-gold/20 rounded-xl shadow-2xl py-2 z-50 animate-fadeInUp">
                {moreLinks.map((link) => (
                  <NavLink
                    key={link.path}
                    to={link.path}
                    onClick={() => setIsMoreDropdownOpen(false)}
                    className={({ isActive }) =>
                      `block px-4 py-2.5 text-sm transition-all duration-300 hover:bg-gold/15 hover:text-gold ${
                        isActive ? 'text-gold bg-gold/10 border-r-2 border-gold' : 'text-[rgb(var(--text-secondary))]'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                ))}
                {dashboardLinks.length > 0 && (
                  <>
                    <div className="border-t border-gold/20 my-1"></div>
                    {dashboardLinks.map((link) => (
                      <NavLink
                        key={link.path}
                        to={link.path}
                        onClick={() => setIsMoreDropdownOpen(false)}
                        className={({ isActive }) =>
                          `block px-4 py-2.5 text-sm transition-all duration-300 hover:bg-gold/15 hover:text-gold ${
                            isActive ? 'text-gold bg-gold/10 border-r-2 border-gold' : 'text-[rgb(var(--text-secondary))]'
                          }`
                        }
                      >
                        {link.label}
                      </NavLink>
                    ))}
                  </>
                )}
              </div>
            )}
          </div>
        </div>
        
        {/* Right side buttons */}
        <div className="hidden lg:flex items-center gap-2 xl:gap-3">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-xl bg-white/5 hover:bg-gold/20 transition-all duration-300 text-gold"
          >
            {isDark ? <FaSun className="w-4 h-4" /> : <FaMoon className="w-4 h-4" />}
          </button>
          
          {isLoggedIn ? (
            <button
              onClick={handleLogout}
              className="px-3 py-1.5 rounded-xl bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white transition-all duration-300 text-sm font-bold flex items-center gap-1 xl:gap-2"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden xl:inline">تسجيل خروج</span>
            </button>
          ) : (
            <Link to="/login">
              <button className="px-3 py-1.5 rounded-xl border border-gold/30 text-gold hover:bg-gold hover:text-[#1E1611] transition-all duration-300 text-sm font-bold flex items-center gap-1 xl:gap-2">
                <LogIn className="w-4 h-4" />
                <span className="hidden xl:inline">تسجيل دخول</span>
              </button>
            </Link>
          )}
          
          <Link to="/donate-payment">
            <button className="bg-gradient-to-r from-gold to-[#AA841F] text-[#1E1611] font-black py-1.5 px-3 xl:py-2 xl:px-5 rounded-xl 
                               flex items-center gap-1 xl:gap-2 hover:scale-105 active:scale-95 transition-all text-sm shadow-lg shadow-gold/20">
              <FaHandHoldingHeart className="w-3 h-3 xl:w-4 xl:h-4" />
              <span className="text-xs xl:text-sm">تبرع الآن</span>
            </button>
          </Link>
        </div>

        {/* Mobile menu button */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden p-2 text-[rgb(var(--text-primary))] hover:text-gold transition-colors focus:outline-none"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      <div className={`fixed top-0 left-0 bottom-0 w-full max-w-sm bg-[rgb(var(--bg-primary))] backdrop-blur-xl z-[1000] shadow-2xl transition-all duration-500 transform ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      } lg:hidden overflow-y-auto`}>
        <div className="p-5 pt-20">
          <button onClick={() => setIsOpen(false)} className="absolute top-5 left-5 text-[rgb(var(--text-primary))] hover:text-gold">
            <X className="w-6 h-6" />
          </button>

          <div className="flex flex-col gap-2">
            {mobileMenuItems.map((item, idx) => (
              item.isDropdown ? (
                <MobileDropdown 
                  key={idx}
                  label={item.label}
                  items={item.items}
                  onClose={() => setIsOpen(false)}
                />
              ) : (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) => 
                    `text-lg font-bold py-2 px-3 rounded-xl transition-all ${isActive ? 'text-gold bg-gold/10' : 'text-[rgb(var(--text-primary))] hover:bg-gold/10 hover:text-gold'}`
                  }
                >
                  {item.label}
                </NavLink>
              )
            ))}

            <div className="border-t border-gold/20 my-3 pt-3">
              <button
                onClick={() => { toggleTheme(); }}
                className="w-full text-right text-lg font-bold py-2 px-3 rounded-xl transition-all text-[rgb(var(--text-primary))] hover:bg-gold/10 hover:text-gold flex items-center gap-3"
              >
                {isDark ? <FaSun className="w-5 h-5" /> : <FaMoon className="w-5 h-5" />}
                {isDark ? 'الوضع النهاري' : 'الوضع الليلي'}
              </button>
            </div>

            <div className="flex flex-col gap-3 mt-2">
              {isLoggedIn ? (
                <button
                  onClick={() => { handleLogout(); setIsOpen(false); }}
                  className="w-full px-4 py-3 rounded-xl bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white transition-all duration-300 text-sm font-bold flex items-center justify-center gap-2"
                >
                  <LogOut className="w-4 h-4" />
                  تسجيل خروج
                </button>
              ) : (
                <Link to="/login" onClick={() => setIsOpen(false)} className="w-full">
                  <button className="w-full px-4 py-3 rounded-xl border border-gold/30 text-gold hover:bg-gold hover:text-[#1E1611] transition-all duration-300 text-sm font-bold flex items-center justify-center gap-2">
                    <LogIn className="w-4 h-4" />
                    تسجيل دخول
                  </button>
                </Link>
              )}
              
              <Link to="/donate-payment" onClick={() => setIsOpen(false)} className="w-full">
                <button className="w-full bg-gradient-to-r from-gold to-[#AA841F] text-[#1E1611] font-black py-3 px-4 rounded-xl flex items-center justify-center gap-2 shadow-xl shadow-gold/20">
                  <FaHandHoldingHeart />
                  تبرع الآن
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-[999] lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
}

// Component for mobile dropdowns
function MobileDropdown({ label, items, onClose }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full text-right text-lg font-bold py-2 px-3 rounded-xl transition-all text-[rgb(var(--text-primary))] hover:bg-gold/10 hover:text-gold flex items-center justify-between"
      >
        {label}
        <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      {isOpen && (
        <div className="mr-4 pr-2 border-r-2 border-gold/30 space-y-1 mt-1">
          {items.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={() => { onClose(); setIsOpen(false); }}
              className={({ isActive }) => 
                `block py-2 px-3 text-base rounded-lg transition-all ${isActive ? 'text-gold bg-gold/10' : 'text-[rgb(var(--text-secondary))] hover:bg-gold/10 hover:text-gold'}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>
      )}
    </div>
  );
}