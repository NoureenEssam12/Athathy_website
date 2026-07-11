// src/components/common/GlassCard.jsx
import React from 'react';

const GlassCard = ({ children, className = '' }) => {
  return (
    <div className={`bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl shadow-lg ${className}`}>
      {children}
    </div>
  );
};

export default GlassCard;