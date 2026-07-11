// src/components/layout/Footer.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaFacebook, FaTwitter, FaInstagram, FaYoutube, FaEnvelope, FaWhatsapp } from 'react-icons/fa';
import { useTheme } from '../../context/ThemeContext';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const { isDark } = useTheme();
  const [email, setEmail] = useState('');
  const [copiedIban, setCopiedIban] = useState(null);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      alert('شكراً لاشتراكك! ستصلك آخر الأخبار والعروض على بريدك الإلكتروني.');
      setEmail('');
    }
  };

  const workingHours = [
    { day: 'الأحد - الخميس', hours: '9 ص - 6 م' },
    { day: 'الجمعة', hours: 'مغلق' },
    { day: 'السبت', hours: '10 ص - 2 م' },
  ];

  const bankAccounts = [
    { 
      bank: 'مصرف الراجحي', 
      iban: 'SA8180000501608011177122',
      logo: 'https://athathy.sa/wp-content/uploads/2025/08/شعار-مصرف-الراجحي-2-300x300.png'
    },
    { 
      bank: 'البنك الفرنسي', 
      iban: 'SA82550000000R0944800211',
      logo: 'https://athathy.sa/wp-content/uploads/2025/08/شعار-الفرنسي-300x150.png'
    },
  ];

  const contactNumbers = [
    { label: 'الإدارة التنفيذية', number: '0555412766' },
    { label: 'الإدارة المالية', number: '0555198266' },
    { label: 'العلاقات العامة والتطوع', number: '0555486866' },
  ];

  const copyToClipboard = (iban, bankName) => {
    navigator.clipboard.writeText(iban);
    setCopiedIban(bankName);
    setTimeout(() => setCopiedIban(null), 2000);
  };

  return (
    <footer className="relative z-10 mt-20 border-t border-[rgb(var(--border-color))] bg-[rgb(var(--card-bg))] backdrop-blur-md">
      <div className="container mx-auto px-6 md:px-12 py-12">
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
          
          <div className="text-center sm:text-right">
            <img 
              src="https://athathy.sa/wp-content/uploads/2025/08/شعار-جمعية-أثاي-شفاف-300x150.png" 
              alt="جمعية أثاثي" 
              className="h-14 mb-4 mx-auto sm:mx-0 transition-all duration-300"
              style={{
                filter: isDark ? 'brightness(0) invert(1)' : 'none'
              }}
            />
            <p className="text-[rgb(var(--text-secondary))] text-sm leading-relaxed">
              جمعية أثاثي تعمل على دعم الأسر المستحقة من خلال إعادة تدوير وترميم الأثاث والأجهزة والملابس.
            </p>
            
            <div className="mt-4 inline-flex items-center gap-2 bg-gold/10 rounded-full px-3 py-1.5">
              <span className="w-1.5 h-1.5 bg-gold rounded-full animate-pulse"></span>
              <p className="text-gold text-xs font-bold">جمعية مرخصة رسمياً</p>
            </div>
          </div>
          
          <div className="text-center sm:text-right">
            <h3 className="text-gold text-lg font-bold mb-4 relative inline-block sm:inline-block">
              تواصل معنا
              <div className="absolute -bottom-2 right-0 sm:right-0 w-12 h-0.5 bg-gold rounded-full"></div>
            </h3>
            <ul className="space-y-3 mt-4">
              {contactNumbers.map((contact, idx) => (
                <li key={idx} className="flex items-center justify-center sm:justify-start gap-3 text-[rgb(var(--text-secondary))] text-sm group">
                  <FaWhatsapp className="text-green-500 group-hover:scale-110 transition-transform" />
                  <a 
                    href={`https://wa.me/966${contact.number}`} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="group-hover:text-gold transition-colors"
                  >
                    {contact.number}
                  </a>
                  <span className="text-xs text-[rgb(var(--text-secondary))] opacity-70">({contact.label})</span>
                </li>
              ))}
            </ul>
            
            <div className="mt-4 pt-3">
              <div className="flex items-center justify-center sm:justify-start gap-3 text-[rgb(var(--text-secondary))] text-sm group">
                <FaEnvelope className="text-gold group-hover:scale-110 transition-transform" />
                <span className="group-hover:text-gold transition-colors cursor-pointer">Athathy2024@gmail.com</span>
              </div>
            </div>

            <div className="flex justify-center sm:justify-start gap-4 mt-6">
              <a href="#" className="w-9 h-9 rounded-full bg-[rgb(var(--card-bg))] border border-[rgb(var(--border-color))] flex items-center justify-center text-[rgb(var(--text-secondary))] hover:bg-[#1877f2] hover:text-white transition-all duration-300 hover:scale-110">
                <FaFacebook className="text-sm" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-[rgb(var(--card-bg))] border border-[rgb(var(--border-color))] flex items-center justify-center text-[rgb(var(--text-secondary))] hover:bg-[#1da1f2] hover:text-white transition-all duration-300 hover:scale-110">
                <FaTwitter className="text-sm" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-[rgb(var(--card-bg))] border border-[rgb(var(--border-color))] flex items-center justify-center text-[rgb(var(--text-secondary))] hover:bg-gradient-to-tr from-[#f09433] to-[#bc1888] hover:text-white transition-all duration-300 hover:scale-110">
                <FaInstagram className="text-sm" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-[rgb(var(--card-bg))] border border-[rgb(var(--border-color))] flex items-center justify-center text-[rgb(var(--text-secondary))] hover:bg-[#ff0000] hover:text-white transition-all duration-300 hover:scale-110">
                <FaYoutube className="text-sm" />
              </a>
            </div>
          </div>
          
          <div className="text-center sm:text-right">
            <h3 className="text-gold text-lg font-bold mb-4 relative inline-block sm:inline-block">
              حساباتنا البنكية
              <div className="absolute -bottom-2 right-0 sm:right-0 w-12 h-0.5 bg-gold rounded-full"></div>
            </h3>
            <div className="space-y-4 mt-4">
              {bankAccounts.map((account, idx) => (
                <div key={idx} className="bg-[rgb(var(--bg-primary))] rounded-xl p-3 border border-[rgb(var(--border-color))] hover:border-gold/30 transition-all duration-300">
                  <div className="flex items-center justify-center sm:justify-start gap-3 mb-2">
                    {account.logo && (
                      <img src={account.logo} alt={account.bank} className="h-8 w-8 object-contain" />
                    )}
                    <p className="text-gold font-bold text-xs">{account.bank}</p>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-[rgb(var(--text-primary))] text-xs font-mono break-all flex-1 text-center sm:text-right">
                      {account.iban}
                    </p>
                    <button
                      onClick={() => copyToClipboard(account.iban, account.bank)}
                      className="p-1.5 rounded-lg bg-gold/10 hover:bg-gold/20 transition-all duration-300 flex-shrink-0"
                    >
                      {copiedIban === account.bank ? (
                        <span className="text-green-500 text-xs">✓</span>
                      ) : (
                        <span className="text-gold text-xs">نسخ</span>
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        <div className="border-t border-[rgb(var(--border-color))] pt-6 mt-4">
          <div className="text-center">
            <h3 className="text-gold text-lg font-bold mb-3 inline-block relative">
              ساعات العمل
              <div className="absolute -bottom-2 right-0 left-0 w-12 h-0.5 bg-gold rounded-full mx-auto"></div>
            </h3>
            <div className="flex flex-wrap justify-center gap-6 mt-4">
              {workingHours.map((item, idx) => (
                <div key={idx} className="text-[rgb(var(--text-secondary))] text-sm">
                  <span className="font-bold text-gold">{item.day}:</span> {item.hours}
                </div>
              ))}
            </div>
          </div>
        </div>
        
        <div className="border-t border-[rgb(var(--border-color))] pt-6 text-center mt-6">
          <p className="text-[rgb(var(--text-secondary))] text-sm">
            © {currentYear} جمعية أثاثي. جميع الحقوق محفوظة
          </p>
          <p className="text-[rgb(var(--text-secondary))] text-xs mt-1 opacity-60">
            تصميم وتطوير بواسطة <span className="text-gold">مؤسسة مداد</span>
          </p>
        </div>
      </div>
    </footer>
  );
}