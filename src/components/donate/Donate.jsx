// src/components/donate/Donate.jsx
import React, { useState } from 'react';
import { Heart, Copy, Check, CreditCard, Landmark, Sparkles } from 'lucide-react';
import GlassCard from '../common/GlassCard';
import Toast from '../common/Toast';

const Donate = () => {
  const [amount, setAmount] = useState('');
  const [selectedAmount, setSelectedAmount] = useState(null);
  const [copiedBank, setCopiedBank] = useState(null);
  const [activeTab, setActiveTab] = useState('card');
  const [toast, setToast] = useState(null);

  const quickAmounts = [100, 500, 1000, 5000];

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 3000);
  };

  const handleDonate = (e) => {
    e.preventDefault();
    const donateAmount = selectedAmount || amount;
    if (donateAmount && donateAmount > 0) {
      showToast(`شكراً لتبرعك بمبلغ ${donateAmount} ريال! جاري تحويلك لبوابة الدفع...`, 'success');
      setAmount('');
      setSelectedAmount(null);
    } else {
      showToast('الرجاء إدخال أو اختيار مبلغ التبرع', 'error');
    }
  };

  const copyToClipboard = (text, bankName) => {
    navigator.clipboard.writeText(text);
    setCopiedBank(bankName);
    showToast(`تم نسخ رقم حساب ${bankName} بنجاح`, 'success');
    setTimeout(() => setCopiedBank(null), 2000);
  };

  return (
    <div className="pt-32 pb-20 px-4 md:px-6 min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Toast Notification */}
      {toast && (
        <Toast 
          message={toast.message} 
          type={toast.type} 
          onClose={() => setToast(null)}
        />
      )}

      <div className="container mx-auto max-w-2xl relative z-10">
        
        {/* Header */}
        <div className="text-center mb-10">
          <span className="section-badge inline-flex items-center gap-2">
            <Sparkles className="w-3 h-3" />
            بوابة العطاء الآمنة
          </span>
          <h1 className="section-title">
            تبرع <span>الآن</span>
          </h1>
          <p className="section-subtitle">
            ساهم في دعم المحتاجين وتحويل الأثاث المستعمل إلى حياة جديدة تملؤها الكرامة.
          </p>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mt-6"></div>
        </div>

        {/* Main Card */}
        <GlassCard className="p-6 md:p-10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gold/5 rounded-full blur-3xl pointer-events-none"></div>
          
          {/* Tabs Switcher */}
          <div className="flex bg-[rgb(var(--card-bg))] p-1 rounded-xl mb-8 border border-[rgb(var(--border-color))]">
            <button
              onClick={() => setActiveTab('card')}
              className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg font-bold text-sm transition-all duration-300 ${
                activeTab === 'card' 
                  ? 'bg-gradient-to-r from-gold to-[#AA841F] text-[#1E1611] shadow-lg scale-[1.02]' 
                  : 'text-[rgb(var(--text-secondary))] hover:text-[rgb(var(--text-primary))]'
              }`}
            >
              <CreditCard className="w-4 h-4" />
              دفع إلكتروني سريع
            </button>
            <button
              onClick={() => setActiveTab('bank')}
              className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg font-bold text-sm transition-all duration-300 ${
                activeTab === 'bank' 
                  ? 'bg-gradient-to-r from-gold to-[#AA841F] text-[#1E1611] shadow-lg scale-[1.02]' 
                  : 'text-[rgb(var(--text-secondary))] hover:text-[rgb(var(--text-primary))]'
              }`}
            >
              <Landmark className="w-4 h-4" />
              تحويل بنكي مباشر
            </button>
          </div>

          {activeTab === 'card' ? (
            <form onSubmit={handleDonate} className="space-y-6">
              <div>
                <label className="block text-xs font-bold text-[rgb(var(--text-secondary))] uppercase tracking-wider mb-3 text-right">
                  اختر أحد المبالغ السريعة
                </label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {quickAmounts.map((amt) => (
                    <button
                      type="button"
                      key={amt}
                      onClick={() => {
                        setSelectedAmount(amt);
                        setAmount('');
                      }}
                      className={`py-3.5 rounded-xl font-bold transition-all duration-300 border text-center ${
                        selectedAmount === amt
                          ? 'bg-gold border-gold text-[#1E1611] shadow-lg shadow-gold/20 scale-[1.03]'
                          : 'bg-[rgb(var(--card-bg))] border-[rgb(var(--border-color))] text-[rgb(var(--text-primary))] hover:bg-gold/10 hover:border-gold/30'
                      }`}
                    >
                      {amt} ر.س
                    </button>
                  ))}
                </div>
              </div>

              <div className="relative">
                <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                  <span className="text-[rgb(var(--text-secondary))] text-sm font-bold">ر.س</span>
                </div>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => {
                    setAmount(e.target.value);
                    setSelectedAmount(null);
                  }}
                  placeholder="أو أدخل مبلغاً مخصصاً..."
                  className="w-full pl-4 pr-14 py-4 bg-[rgb(var(--card-bg))] border border-[rgb(var(--border-color))] rounded-xl text-[rgb(var(--text-primary))] font-bold placeholder-[rgb(var(--text-secondary))]/50 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-all"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-gold via-[#D4AF37] to-[#AA841F] text-[#1E1611] font-black py-4 px-6 rounded-xl flex items-center justify-center gap-2 hover:opacity-90 transform hover:-translate-y-0.5 transition-all shadow-xl shadow-gold/20"
              >
                <Heart className="w-5 h-5 fill-current" />
                تأكيد التبرع الآن
              </button>
            </form>
          ) : (
            <div className="space-y-4 animate-fadeIn">
              <p className="text-[rgb(var(--text-secondary))] text-xs text-center mb-4">
                اضغط على زر النسخ لنسخ الآيبان مباشرة
              </p>
              
              {[
                { name: 'البنك الأهلي السعودي', iban: 'SA8180000501608011177122' },
                { name: 'مصرف الراجحي', iban: 'SA82550000000R0944800211' }
              ].map((bank) => (
                <div key={bank.name} className="bg-[rgb(var(--card-bg))] border border-[rgb(var(--border-color))] p-4 rounded-xl flex items-center justify-between gap-4 hover:border-gold/20 transition-all group">
                  <div className="flex-1 min-w-0">
                    <p className="text-gold font-bold text-xs mb-1">{bank.name}</p>
                    <p className="text-[rgb(var(--text-primary))] text-sm font-mono break-all tracking-wider selection:bg-gold/30">{bank.iban}</p>
                  </div>
                  <button
                    onClick={() => copyToClipboard(bank.iban, bank.name)}
                    className={`p-3 rounded-lg border transition-all duration-300 flex-shrink-0 ${
                      copiedBank === bank.name
                        ? 'bg-green-500/10 border-green-500/30 text-green-400'
                        : 'bg-[rgb(var(--card-bg))] border-[rgb(var(--border-color))] text-gold hover:bg-gold hover:text-[#1E1611]'
                    }`}
                  >
                    {copiedBank === bank.name ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              ))}
            </div>
          )}
        </GlassCard>

        {/* نص توضيحي سفلي */}
        <div className="text-center mt-6">
          <p className="text-xs text-[rgb(var(--text-secondary))]">
            جميع عمليات التبرع مشفرة وآمنة 100%
          </p>
        </div>
      </div>
    </div>
  );
};

export default Donate;