// src/components/common/Toast.jsx
import React, { useEffect, useState } from 'react';
import { CheckCircle, XCircle, AlertCircle, X } from 'lucide-react';

const Toast = ({ message, type = 'success', duration = 3000, onClose }) => {
  const [isVisible, setIsVisible] = useState(true);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsExiting(true);
      setTimeout(() => {
        setIsVisible(false);
        if (onClose) onClose();
      }, 300);
    }, duration);

    return () => clearTimeout(timer);
  }, [duration, onClose]);

  if (!isVisible) return null;

  const icons = {
    success: <CheckCircle className="w-5 h-5 text-green-500" />,
    error: <XCircle className="w-5 h-5 text-red-500" />,
    warning: <AlertCircle className="w-5 h-5 text-amber-500" />,
    info: <AlertCircle className="w-5 h-5 text-blue-500" />
  };

  const bgColors = {
    success: 'bg-gradient-to-r from-green-500/10 to-emerald-500/10 border-green-500/30',
    error: 'bg-gradient-to-r from-red-500/10 to-rose-500/10 border-red-500/30',
    warning: 'bg-gradient-to-r from-amber-500/10 to-orange-500/10 border-amber-500/30',
    info: 'bg-gradient-to-r from-blue-500/10 to-cyan-500/10 border-blue-500/30'
  };

  const titleColors = {
    success: 'text-green-500',
    error: 'text-red-500',
    warning: 'text-amber-500',
    info: 'text-blue-500'
  };

  const titles = {
    success: 'تم بنجاح!',
    error: 'حدث خطأ',
    warning: 'تنبيه',
    info: 'معلومة'
  };

  return (
    <div className={`fixed z-[10000] transition-all duration-300 ${isExiting ? 'opacity-0 translate-y-10' : 'opacity-100 translate-y-0'}
      bottom-4 sm:bottom-6 md:bottom-8 left-1/2 -translate-x-1/2
      w-[calc(100%-2rem)] sm:w-auto sm:min-w-[320px] sm:max-w-[420px] md:min-w-[360px] md:max-w-[500px]
      px-3 sm:px-0`}>
      <div className={`flex items-center gap-3 sm:gap-4 p-3 sm:p-4 rounded-xl sm:rounded-2xl backdrop-blur-xl border shadow-2xl ${bgColors[type]}`}>
        {/* أيقونة */}
        <div className="flex-shrink-0">
          {icons[type]}
        </div>
        
        {/* المحتوى */}
        <div className="flex-1 min-w-0">
          <h4 className={`font-bold text-xs sm:text-sm ${titleColors[type]}`}>{titles[type]}</h4>
          <p className="text-[rgb(var(--text-primary))] text-xs sm:text-sm mt-0.5 break-words">
            {message}
          </p>
        </div>
        
        {/* زر الإغلاق */}
        <button
          onClick={() => {
            setIsExiting(true);
            setTimeout(() => {
              setIsVisible(false);
              if (onClose) onClose();
            }, 300);
          }}
          className="flex-shrink-0 p-1.5 sm:p-2 rounded-lg hover:bg-white/10 transition-colors"
          aria-label="إغلاق"
        >
          <X className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[rgb(var(--text-secondary))]" />
        </button>
      </div>
    </div>
  );
};

export default Toast;